import { describe, expect, it, vi } from "vitest";
import { ConfigurationOptionSourceRegistry } from "../configuration-option-source-registry";
import { installConfigurationOptionSourceBridge } from "../configuration-option-source-bridge";
import type { App } from "../context.svelte";
import { ConfigurationOptionSourceRegistry as ShellRegistry } from "@lapismd/design-core/workspace/settings";

describe("configuration option source bridge", () => {
  it("resolves app-registered sources through the shell registry", async () => {
    const sources = new ConfigurationOptionSourceRegistry();
    const getOptions = vi.fn(() => [
      { value: "/a", label: "A" },
      { value: "/b" },
    ]);
    sources.register("plugin.folders", { getOptions });
    const app = { configurationOptionSources: sources } as unknown as App;
    const shell = new ShellRegistry();
    shell.register({
      id: "shell.own",
      load: () => [{ value: "own", label: "Own" }],
    });
    const dispose = installConfigurationOptionSourceBridge(app, {
      configuration: { optionSources: shell },
    } as never);

    await expect(
      shell.load("plugin.folders", {
        settingId: "plugin.folder",
        params: { kind: "folder" },
        query: "a",
      }),
    ).resolves.toEqual([
      { value: "/a", label: "A", description: undefined },
      { value: "/b", label: "/b", description: undefined },
    ]);
    const context = getOptions.mock.calls[0][0] as never as {
      query: string;
      configId: string;
      schema: { optionsSourceParams: unknown };
    };
    expect(context.query).toBe("a");
    expect(context.configId).toBe("plugin.folder");
    expect(context.schema.optionsSourceParams).toEqual({ kind: "folder" });
    await expect(shell.load("shell.own", { settingId: "x" })).resolves.toEqual([
      { value: "own", label: "Own" },
    ]);
    await expect(shell.load("missing", { settingId: "x" })).rejects.toThrow(
      "Unknown configuration option source",
    );
    dispose();
    await expect(
      shell.load("plugin.folders", { settingId: "x" }),
    ).rejects.toThrow("Unknown configuration option source");
  });
});
