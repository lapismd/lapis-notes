import { DeclarationRegistrar } from "./declaration-registrar";
import type { PluginActionDeclaration } from "./native-workflows";
import {
  pluginActionDeclarations,
  type WorkflowActionContribution,
} from "./workflow-contributions";
import type { PluginTriggerSource } from "./plugin-trigger-registrar";

/**
 * Declarations for the valid workflow actions of the enabled extensions.
 * Duplicate ids across plugins are kept; the engine reports them.
 */
export function collectPluginActionDeclarations(
  extensions: Iterable<PluginTriggerSource>,
  isEnabled: (pluginId: string) => boolean,
): PluginActionDeclaration[] {
  const declarations: PluginActionDeclaration[] = [];
  for (const extension of extensions) {
    if (!isEnabled(extension.pluginId)) continue;
    const actions = extension.contributions
      .filter(
        (entry) => entry.kind === "workflowActions" && entry.state === "valid",
      )
      .map((entry) => entry.contribution as WorkflowActionContribution);
    declarations.push(...pluginActionDeclarations(extension.pluginId, actions));
  }
  return declarations;
}

export interface PluginActionRegistrarOptions {
  app: object;
  collect: () => PluginActionDeclaration[];
  debounceMs?: number;
  onError?: (error: unknown) => void;
}

/**
 * Sends the enabled plugins' action declarations to the admitted native
 * workflows port as one replacing `register_plugin_actions`. The engine
 * resolves each against its own native operations and refuses what it cannot.
 */
export class PluginActionRegistrar extends DeclarationRegistrar<PluginActionDeclaration> {
  constructor(options: PluginActionRegistrarOptions) {
    super({
      ...options,
      command: (actions) => ({ kind: "register_plugin_actions", actions }),
    });
  }
}
