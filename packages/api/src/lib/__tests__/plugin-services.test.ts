import { describe, expect, it, vi } from "vitest";
import { bindPluginServices, type PluginServiceCall } from "../plugin-services";
import { createNativePluginServicesHost } from "../native-plugin-services";
const request: PluginServiceCall = {
  service: "beancount",
  version: 1,
  operation: "sync",
  input: { project: "ledger", source: "bank" },
};

describe("plugin native service sessions", () => {
  it("binds one lazy host scope and fences retained facades after close", async () => {
    const call = vi.fn(async () => ({ operation: "receipt-1" }));
    const close = vi.fn();
    const open = vi.fn(async () => ({ services: { call }, close }));
    const lease = bindPluginServices({ allows: () => true, open }, "beancount");
    expect(open).not.toHaveBeenCalled();
    await expect(lease.services.call(request)).resolves.toEqual({
      operation: "receipt-1",
    });
    await lease.services.call(request);
    expect(open).toHaveBeenCalledExactlyOnceWith("beancount");
    await lease.close();
    await lease.close();
    await expect(lease.services.call(request)).rejects.toThrow("closed");
    expect(close).toHaveBeenCalledTimes(1);
  });
  it("checks revoked host grants before dispatch and discards late results", async () => {
    let allowed = true;
    const call = vi.fn(async () => {
      allowed = false;
      return { done: true };
    });
    const lease = bindPluginServices(
      {
        allows: () => allowed,
        open: async () => ({ services: { call }, close() {} }),
      },
      "beancount",
    );
    await expect(lease.services.call(request)).rejects.toThrow("closed");
    await expect(lease.services.call(request)).rejects.toThrow("closed");
    expect(call).toHaveBeenCalledTimes(1);
  });
  it("rejects malformed requests, getters, cycles and oversized input before opening", async () => {
    const open = vi.fn();
    const lease = bindPluginServices({ allows: () => true, open }, "beancount");
    const cyclic: Record<string, unknown> = {};
    cyclic.self = cyclic;
    const getter = vi.fn(() => "private");
    for (const input of [
      cyclic,
      { value: Infinity },
      { value: undefined },
      {
        get value() {
          return getter();
        },
      },
      "x".repeat(1024 * 1024 + 1),
    ]) {
      await expect(
        lease.services.call({ ...request, input } as PluginServiceCall),
      ).rejects.toThrow();
    }
    for (const changes of [
      { service: "../other" },
      { operation: "" },
      { version: 0 },
    ]) {
      await expect(
        lease.services.call({ ...request, ...changes }),
      ).rejects.toThrow();
    }
    expect(open).not.toHaveBeenCalled();
    expect(getter).not.toHaveBeenCalled();
  });
  it("snapshots input before host opening and bounds native replies", async () => {
    let opened!: () => void;
    const input = { project: "original" };
    const call = vi.fn(async () => "x".repeat(1024 * 1024 + 1));
    const lease = bindPluginServices(
      {
        allows: () => true,
        open: () =>
          new Promise((resolve) => {
            opened = () => resolve({ services: { call }, close() {} });
          }),
      },
      "beancount",
    );
    const pending = lease.services.call({ ...request, input });
    input.project = "changed";
    opened();
    await expect(pending).rejects.toThrow();
    expect(call.mock.calls[0]?.[0]).toMatchObject({
      input: { project: "original" },
    });
  });
  it("cancels waiting calls and closes a scope that finishes opening after unload", async () => {
    let opened!: () => void;
    const close = vi.fn();
    const call = vi.fn();
    const lease = bindPluginServices(
      {
        allows: () => true,
        open: () =>
          new Promise((resolve) => {
            opened = () => resolve({ services: { call }, close });
          }),
      },
      "beancount",
    );
    const pending = lease.services.call(request);
    const rejected = expect(pending).rejects.toThrow();
    const closing = lease.close();
    opened();
    await rejected;
    await closing;
    expect(call).not.toHaveBeenCalled();
    expect(close).toHaveBeenCalledTimes(1);
  });
  it("ends an in-flight wait on close even when the host ignores cancellation", async () => {
    let finish!: (value: null) => void;
    const call = vi.fn(
      () =>
        new Promise<null>((resolve) => {
          finish = resolve;
        }),
    );
    const lease = bindPluginServices(
      {
        allows: () => true,
        open: async () => ({ services: { call }, close() {} }),
      },
      "beancount",
    );
    const pending = lease.services.call(request);
    const rejected = expect(pending).rejects.toThrow("closed");
    await vi.waitFor(() => expect(call).toHaveBeenCalledTimes(1));
    await lease.close();
    await rejected;
    finish(null);
    await Promise.resolve();
    expect(call).toHaveBeenCalledTimes(1);
  });

  it("does not dispatch pre-cancelled requests or replay accepted failures", async () => {
    const call = vi.fn(async () => {
      throw Error("Uncertain native operation");
    });
    const open = vi.fn(async () => ({ services: { call }, close() {} }));
    const lease = bindPluginServices({ allows: () => true, open }, "beancount");
    await expect(
      lease.services.call(request, { signal: AbortSignal.abort() }),
    ).rejects.toThrow();
    expect(open).not.toHaveBeenCalled();
    await expect(lease.services.call(request)).rejects.toThrow("Uncertain");
    expect(call).toHaveBeenCalledTimes(1);
  });
  it("adapts native leases without giving the caller another plugin identity", async () => {
    const call = vi.fn(async (command) =>
      command.kind === "open"
        ? { kind: "opened", lease: "opaque-lease" }
        : command.kind === "close"
          ? { kind: "done" }
          : { kind: "value", value: { configured: true } },
    );
    const host = createNativePluginServicesHost(["beancount"], call);
    await expect(host.open("other")).rejects.toThrow("unavailable");
    const lease = await host.open("beancount");
    await expect(lease.services.call(request)).resolves.toEqual({
      configured: true,
    });
    expect(call.mock.calls[1]?.[0]).toEqual({
      kind: "call",
      lease: "opaque-lease",
      request,
    });
    await lease.close();
    await expect(lease.services.call(request)).rejects.toThrow("closed");
  });
});
