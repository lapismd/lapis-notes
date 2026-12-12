import { DeclarationRegistrar } from "./declaration-registrar";
import type { PluginTriggerDeclaration } from "./native-workflows";
import {
  pluginTriggerDeclarations,
  type WorkflowTriggerContribution,
} from "./workflow-contributions";

/** The slice of an indexed extension the registrar reads. */
export interface PluginTriggerSource {
  pluginId: string;
  contributions: ReadonlyArray<{
    kind: string;
    state: string;
    contribution: unknown;
  }>;
}

/**
 * Declarations for the valid workflow triggers of the enabled extensions.
 * Duplicate ids across plugins are kept; the engine reports them.
 */
export function collectPluginTriggerDeclarations(
  extensions: Iterable<PluginTriggerSource>,
  isEnabled: (pluginId: string) => boolean,
): PluginTriggerDeclaration[] {
  const declarations: PluginTriggerDeclaration[] = [];
  for (const extension of extensions) {
    if (!isEnabled(extension.pluginId)) continue;
    const triggers = extension.contributions
      .filter(
        (entry) => entry.kind === "workflowTriggers" && entry.state === "valid",
      )
      .map((entry) => entry.contribution as WorkflowTriggerContribution);
    declarations.push(
      ...pluginTriggerDeclarations(extension.pluginId, triggers),
    );
  }
  return declarations;
}

export interface PluginTriggerRegistrarOptions {
  /** The owning App, used only as the key of its admitted workflows port. */
  app: object;
  collect: () => PluginTriggerDeclaration[];
  debounceMs?: number;
  onError?: (error: unknown) => void;
}

/**
 * Sends the enabled plugins' trigger declarations to the admitted native
 * workflows port as one replacing `register_plugin_triggers`.
 */
export class PluginTriggerRegistrar extends DeclarationRegistrar<PluginTriggerDeclaration> {
  constructor(options: PluginTriggerRegistrarOptions) {
    super({
      ...options,
      command: (triggers) => ({ kind: "register_plugin_triggers", triggers }),
    });
  }
}
