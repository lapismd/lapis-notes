import type { AppShellController } from "@lapismd/design-core/workspace/core";
import type { App } from "./context.svelte";

/**
 * Let the workspace shell's settings resolve option sources that plugins
 * registered on the application (`registerConfigurationOptionSource`). The
 * shell's own sources keep priority; this only answers ids the shell does not
 * hold. Returns a disposer that removes the bridge.
 */
export function installConfigurationOptionSourceBridge(
  app: App,
  controller: Pick<AppShellController, "configuration">,
): () => void {
  return controller.configuration.optionSources.setFallback(
    async (sourceId, context) => {
      if (!app.configurationOptionSources.has(sourceId)) return undefined;
      const options = await app.configurationOptionSources.resolve(sourceId, {
        app,
        schema: {
          type: "string",
          optionsSource: sourceId,
          optionsSourceParams: context.params,
        },
        configId: context.settingId,
        query: context.query,
      });
      return options.map((option) => ({
        value: option.value,
        label: option.label ?? option.value,
        description: option.description,
      }));
    },
  );
}
