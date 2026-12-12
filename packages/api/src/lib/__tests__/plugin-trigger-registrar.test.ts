import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  buildLapisContributionIndex,
  type LapisExtensionManifest,
} from "../lapis-extension";
import {
  NativeWorkflowsSession,
  admitNativeWorkflows,
  type NativeWorkflows,
} from "../native-workflows";
import type {
  WorkflowCommand,
  WorkflowValue,
} from "../native-workflows-protocol";
import {
  PluginTriggerRegistrar,
  collectPluginTriggerDeclarations,
} from "../plugin-trigger-registrar";

const trigger = (id: string, extra: Record<string, unknown> = {}) => ({
  id,
  title: id,
  source: { glob: ".lapis/comments/*.json" },
  rule: { kind: "array-item-added", path: "comments[]", key: "id" },
  payload: { commentId: { from: "$item.id", type: "string" } },
  ...extra,
});

function extension(pluginId: string, workflowTriggers: unknown[]) {
  return buildLapisContributionIndex({
    pluginId,
    manifestPath: `/${pluginId}/manifest.json`,
    classification: "lapis-extension",
    source: "official",
    lapis: {
      manifestVersion: 1,
      contributes: { workflowTriggers },
    } as unknown as LapisExtensionManifest,
    grantedCapabilities: [],
  });
}

function fakePort() {
  const calls: WorkflowCommand[] = [];
  const port: NativeWorkflows = {
    async call(command): Promise<WorkflowValue> {
      calls.push(command);
      return { kind: "done" } as WorkflowValue;
    },
  };
  return { port, calls };
}

const ids = (command: WorkflowCommand | undefined) =>
  command?.kind === "register_plugin_triggers"
    ? command.triggers.map((t) => `${t.plugin_id}:${t.id}`)
    : undefined;

describe("collectPluginTriggerDeclarations", () => {
  it("collects valid triggers of enabled plugins only", () => {
    const comments = extension("lapis-comments", [
      trigger("comments.added"),
      trigger("added"),
    ]);
    const other = extension("lapis-other", [
      trigger("other.added", { source: { glob: ".lapis/other/*.json" } }),
    ]);
    const declarations = collectPluginTriggerDeclarations(
      [comments, other],
      (id) => id === "lapis-comments",
    );
    expect(declarations.map((d) => `${d.plugin_id}:${d.id}`)).toEqual([
      "lapis-comments:comments.added",
    ]);
  });

  it("keeps duplicate ids across plugins for the engine to report", () => {
    const a = extension("lapis-comments", [trigger("comments.added")]);
    const b = extension("comments", [trigger("comments.added")]);
    expect(
      collectPluginTriggerDeclarations([a, b], () => true).map(
        (d) => d.plugin_id,
      ),
    ).toEqual(["lapis-comments", "comments"]);
  });
});

describe("PluginTriggerRegistrar", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  function setup() {
    const app = {};
    const state = {
      enabled: new Set<string>(),
      all: [] as ReturnType<typeof extension>[],
    };
    const registrar = new PluginTriggerRegistrar({
      app,
      debounceMs: 10,
      collect: () =>
        collectPluginTriggerDeclarations(state.all, (id) =>
          state.enabled.has(id),
        ),
    });
    return { app, state, registrar };
  }

  it("is a no-op without an admitted port", async () => {
    const { state, registrar } = setup();
    state.all = [extension("lapis-comments", [trigger("comments.added")])];
    state.enabled.add("lapis-comments");
    registrar.schedule();
    await vi.advanceTimersByTimeAsync(20);
    await expect(registrar.flush()).resolves.toBeUndefined();
    registrar.dispose();
  });

  it("registers on admission, replaces on enable and disable, debounced", async () => {
    const { app, state, registrar } = setup();
    state.all = [
      extension("lapis-comments", [trigger("comments.added")]),
      extension("lapis-other", [
        trigger("other.added", { source: { glob: ".lapis/other/*.json" } }),
      ]),
    ];
    state.enabled.add("lapis-comments");
    const { port, calls } = fakePort();
    admitNativeWorkflows(app, port);
    await vi.advanceTimersByTimeAsync(20);
    expect(calls.map(ids)).toEqual([["lapis-comments:comments.added"]]);

    state.enabled.add("lapis-other");
    registrar.schedule();
    registrar.schedule();
    registrar.schedule();
    await vi.advanceTimersByTimeAsync(20);
    expect(calls.map(ids)).toEqual([
      ["lapis-comments:comments.added"],
      ["lapis-comments:comments.added", "lapis-other:other.added"],
    ]);

    state.enabled.delete("lapis-comments");
    registrar.schedule();
    await vi.advanceTimersByTimeAsync(20);
    expect(ids(calls.at(-1))).toEqual(["lapis-other:other.added"]);

    state.enabled.clear();
    registrar.schedule();
    await vi.advanceTimersByTimeAsync(20);
    expect(ids(calls.at(-1))).toEqual([]);
    registrar.dispose();
  });

  it("is idempotent for an unchanged set and resends to a new session", async () => {
    const { app, state, registrar } = setup();
    state.all = [extension("lapis-comments", [trigger("comments.added")])];
    state.enabled.add("lapis-comments");
    const first = fakePort();
    admitNativeWorkflows(app, first.port);
    await vi.advanceTimersByTimeAsync(20);
    registrar.schedule();
    await vi.advanceTimersByTimeAsync(20);
    expect(first.calls).toHaveLength(1);

    const second = fakePort();
    admitNativeWorkflows(app, second.port);
    await vi.advanceTimersByTimeAsync(20);
    expect(second.calls).toHaveLength(1);
    registrar.dispose();
  });

  it("excludes an invalid contribution and keeps duplicate ids", async () => {
    const { app, state, registrar } = setup();
    state.all = [
      extension("lapis-comments", [
        trigger("comments.added"),
        trigger("comments.bad", { rule: { kind: "script" } }),
      ]),
      extension("comments", [trigger("comments.added")]),
    ];
    state.enabled.add("lapis-comments").add("comments");
    const { port, calls } = fakePort();
    admitNativeWorkflows(app, port);
    registrar.schedule();
    await vi.advanceTimersByTimeAsync(20);
    expect(calls.map(ids)).toEqual([
      ["lapis-comments:comments.added", "comments:comments.added"],
    ]);
    registrar.dispose();
  });

  it("reports a failed registration and retries on the next change", async () => {
    const { app, state, registrar } = setup();
    state.all = [extension("lapis-comments", [trigger("comments.added")])];
    state.enabled.add("lapis-comments");
    const errors: unknown[] = [];
    const failing = new PluginTriggerRegistrar({
      app: {},
      debounceMs: 10,
      collect: () => [],
      onError: (e) => errors.push(e),
    });
    failing.dispose();
    let fail = true;
    const calls: WorkflowCommand[] = [];
    const reporting = new PluginTriggerRegistrar({
      app,
      debounceMs: 10,
      collect: () => collectPluginTriggerDeclarations(state.all, () => true),
      onError: (e) => errors.push(e),
    });
    admitNativeWorkflows(app, {
      async call(command) {
        calls.push(command);
        if (fail) throw new Error("offline");
        return { kind: "done" } as WorkflowValue;
      },
    });
    await vi.advanceTimersByTimeAsync(20);
    expect(errors).toHaveLength(1);
    fail = false;
    reporting.schedule();
    await vi.advanceTimersByTimeAsync(20);
    expect(calls.length).toBeGreaterThanOrEqual(2);
    reporting.dispose();
    registrar.dispose();
  });

  it("stops after dispose and after the session detaches", async () => {
    const { app, state, registrar } = setup();
    state.all = [extension("lapis-comments", [trigger("comments.added")])];
    state.enabled.add("lapis-comments");
    const { port, calls } = fakePort();
    const session: NativeWorkflowsSession = admitNativeWorkflows(app, port);
    await session.detach();
    registrar.schedule();
    await vi.advanceTimersByTimeAsync(20);
    expect(calls).toHaveLength(0);
    registrar.dispose();
    registrar.schedule();
    await vi.advanceTimersByTimeAsync(20);
    expect(calls).toHaveLength(0);
  });
});
