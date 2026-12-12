import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  buildLapisContributionIndex,
  type LapisExtensionManifest,
} from "../lapis-extension";
import {
  admitNativeWorkflows,
  type NativeWorkflows,
} from "../native-workflows";
import type {
  WorkflowCommand,
  WorkflowValue,
} from "../native-workflows-protocol";
import {
  PluginActionRegistrar,
  collectPluginActionDeclarations,
} from "../plugin-action-registrar";
import { pluginActionDeclarations } from "../workflow-contributions";

const operation = (id: string) => ({
  id,
  version: 1,
  permission: "tasks:read",
  effect: "read_only",
  description: id,
  input_schema: { type: "object", additionalProperties: false },
  output_schema: { type: "object" },
  help: { summary: id, command: ["tasks", id], arguments: [], markdown: id },
});

const action = (
  id: string,
  op: string,
  extra: Record<string, unknown> = {},
) => ({
  id,
  operation: op,
  title: id,
  input: { taskId: { type: "string", required: true } },
  ...extra,
});

function extension(
  pluginId: string,
  workflowActions: unknown[],
  operations: unknown[] = [operation("complete")],
) {
  return buildLapisContributionIndex({
    pluginId,
    manifestPath: `/${pluginId}/manifest.json`,
    classification: "lapis-extension",
    source: "official",
    lapis: {
      manifestVersion: 1,
      contributes: { operations, workflowActions },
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
  command?.kind === "register_plugin_actions"
    ? command.actions.map((a) => `${a.plugin_id}:${a.id}`)
    : undefined;

describe("pluginActionDeclarations", () => {
  it("maps owned actions to wire declarations and drops foreign ids", () => {
    const declarations = pluginActionDeclarations("lapis-tasks", [
      action("tasks.complete", "complete", { description: "Done" }) as never,
      action("other.complete", "complete") as never,
    ]);
    expect(declarations).toEqual([
      {
        plugin_id: "lapis-tasks",
        id: "tasks.complete",
        operation: "complete",
        title: "tasks.complete",
        description: "Done",
        input: { taskId: { type: "string", required: true } },
      },
    ]);
  });
});

describe("collectPluginActionDeclarations", () => {
  it("collects valid actions of enabled plugins only", () => {
    const tasks = extension("lapis-tasks", [
      action("tasks.complete", "complete"),
      action("tasks.missing", "missing"),
    ]);
    const other = extension("lapis-other", [
      action("other.complete", "complete"),
    ]);
    const declarations = collectPluginActionDeclarations(
      [tasks, other],
      (id) => id === "lapis-tasks",
    );
    expect(declarations.map((d) => `${d.plugin_id}:${d.id}`)).toEqual([
      "lapis-tasks:tasks.complete",
    ]);
  });
});

describe("PluginActionRegistrar", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("registers on admission, replaces on disable and stops on dispose", async () => {
    const app = {};
    const state = {
      enabled: new Set(["lapis-tasks"]),
      all: [extension("lapis-tasks", [action("tasks.complete", "complete")])],
    };
    const registrar = new PluginActionRegistrar({
      app,
      debounceMs: 10,
      collect: () =>
        collectPluginActionDeclarations(state.all, (id) =>
          state.enabled.has(id),
        ),
    });
    const { port, calls } = fakePort();
    admitNativeWorkflows(app, port);
    await vi.advanceTimersByTimeAsync(20);
    expect(calls.map(ids)).toEqual([["lapis-tasks:tasks.complete"]]);

    registrar.schedule();
    await vi.advanceTimersByTimeAsync(20);
    expect(calls).toHaveLength(1);

    state.enabled.clear();
    registrar.schedule();
    await vi.advanceTimersByTimeAsync(20);
    expect(calls.map(ids)).toEqual([["lapis-tasks:tasks.complete"], []]);

    registrar.dispose();
    state.enabled.add("lapis-tasks");
    registrar.schedule();
    await vi.advanceTimersByTimeAsync(20);
    expect(calls).toHaveLength(2);
  });
});
