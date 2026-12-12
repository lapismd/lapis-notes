import { describe, expect, it } from "vitest";
import {
  admitNativeWorkflows,
  nativeWorkflowsOf,
  NativeWorkflowsSession,
  type NativeWorkflows,
  type WorkflowCommand,
  type WorkflowValue,
} from "./native-workflows";

const list: WorkflowCommand = { kind: "list" };

function transport(
  reply: (command: WorkflowCommand) => Promise<WorkflowValue> | WorkflowValue,
) {
  const calls: WorkflowCommand[] = [];
  const port: NativeWorkflows = {
    call: async (command) => {
      calls.push(command);
      return reply(command);
    },
  };
  return { port, calls };
}

describe("NativeWorkflowsSession", () => {
  it("returns a reply that matches the command", async () => {
    const { port } = transport(() => ({ kind: "workflows", workflows: [] }));
    const session = new NativeWorkflowsSession(port);
    await expect(session.call(list)).resolves.toEqual({
      kind: "workflows",
      workflows: [],
    });
  });

  it("rejects a reply of the wrong kind instead of passing it on", async () => {
    const { port } = transport(() => ({ kind: "done" }));
    const session = new NativeWorkflowsSession(port);
    await expect(session.call(list)).rejects.toThrow(
      "Invalid native workflows reply",
    );
  });

  it("accepts a criteria preview only for its command", async () => {
    const preview = {
      paths: ["a.md"],
      total: 1,
      truncated: false,
      sample: [{ path: "a.md" }],
    };
    const command: WorkflowCommand = {
      kind: "criteria_preview",
      criteria: { kind: "sql", sql: "SELECT path FROM notes" },
      limit: 20,
    };
    const filters: WorkflowCommand = {
      kind: "criteria_preview",
      criteria: { kind: "filters", filters: { and: [] } },
    };
    const ok = new NativeWorkflowsSession(
      transport(() => ({ kind: "criteria_preview", preview })).port,
    );
    await expect(ok.call(command)).resolves.toEqual({
      kind: "criteria_preview",
      preview,
    });
    await expect(ok.call(filters)).resolves.toMatchObject({
      kind: "criteria_preview",
    });
    await expect(ok.call(list)).rejects.toThrow(
      "Invalid native workflows reply",
    );
    const done = new NativeWorkflowsSession(
      transport(() => ({ kind: "done" })).port,
    );
    await expect(done.call(command)).rejects.toThrow(
      "Invalid native workflows reply",
    );
    const malformed = new NativeWorkflowsSession(
      transport(
        () =>
          ({
            kind: "criteria_preview",
            preview: { paths: "a.md" },
          }) as unknown as WorkflowValue,
      ).port,
    );
    await expect(malformed.call(command)).rejects.toThrow(
      "Invalid native workflows reply",
    );
  });

  it("types plugin trigger registration and listing", async () => {
    const trigger = {
      plugin_id: "lapis-comments",
      id: "comments.added",
      title: "Comment added",
      source: { glob: ".lapis/comments/*.json" },
      rule: { kind: "array-item-added", path: "comments[]", key: "id" },
      payload: { commentId: { from: "$item.id", type: "string" } },
    } as const;
    const register: WorkflowCommand = {
      kind: "register_plugin_triggers",
      triggers: [trigger],
    };
    const ok = new NativeWorkflowsSession(
      transport((command) =>
        command.kind === "plugin_triggers"
          ? { kind: "plugin_triggers", triggers: [trigger] }
          : { kind: "done" },
      ).port,
    );
    await expect(ok.call(register)).resolves.toEqual({ kind: "done" });
    await expect(ok.call({ kind: "plugin_triggers" })).resolves.toEqual({
      kind: "plugin_triggers",
      triggers: [trigger],
    });
    const wrong = new NativeWorkflowsSession(
      transport(() => ({ kind: "plugin_triggers", triggers: [] })).port,
    );
    await expect(wrong.call(register)).rejects.toThrow(
      "Invalid native workflows reply",
    );
    await expect(wrong.call(list)).rejects.toThrow(
      "Invalid native workflows reply",
    );
    const malformed = new NativeWorkflowsSession(
      transport(
        () =>
          ({
            kind: "plugin_triggers",
            triggers: [{ id: "comments.added" }],
          }) as unknown as WorkflowValue,
      ).port,
    );
    await expect(malformed.call({ kind: "plugin_triggers" })).rejects.toThrow(
      "Invalid native workflows reply",
    );
  });

  it("does not retry a failed mutation", async () => {
    let attempts = 0;
    const { port } = transport(() => {
      attempts += 1;
      throw new Error("lost reply");
    });
    const session = new NativeWorkflowsSession(port);
    await expect(
      session.call({ kind: "run", workflow: "Hello" }),
    ).rejects.toThrow("lost reply");
    expect(attempts).toBe(1);
  });

  it("fences a late reply and refuses new calls after detach", async () => {
    let release!: (value: WorkflowValue) => void;
    const { port, calls } = transport(
      () => new Promise<WorkflowValue>((resolve) => (release = resolve)),
    );
    const session = new NativeWorkflowsSession(port);
    const late = session.call(list);
    const settled = late.catch((error: Error) => error.message);
    await Promise.resolve();
    await Promise.resolve();
    const detached = session.detach();
    release({ kind: "workflows", workflows: [] });
    await detached;
    expect(await settled).toBe("Native workflows observer detached");
    await expect(session.call(list)).rejects.toThrow("detached");
    expect(calls).toHaveLength(1);
    expect(session.detached).toBe(true);
  });

  it("admits one session per App and replaces it after detaching the old one", async () => {
    const app = {};
    expect(nativeWorkflowsOf(app)).toBeUndefined();
    const first = admitNativeWorkflows(
      app,
      transport(() => ({ kind: "done" })).port,
    );
    expect(nativeWorkflowsOf(app)).toBe(first);
    const second = admitNativeWorkflows(
      app,
      transport(() => ({ kind: "done" })).port,
    );
    expect(nativeWorkflowsOf(app)).toBe(second);
    expect(first.detached).toBe(true);
    expect(second.detached).toBe(false);
  });
});
