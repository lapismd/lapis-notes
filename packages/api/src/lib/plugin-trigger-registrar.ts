import {
  nativeWorkflowsOf,
  onNativeWorkflowsAdmitted,
} from "./native-workflows";
import type {
  NativeWorkflowsSession,
  PluginTriggerDeclaration,
} from "./native-workflows";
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
 * workflows port as one replacing `register_plugin_triggers`. It is a no-op
 * while the App has no port, skips an unchanged set for the same session and
 * resends when a new session is admitted.
 */
export class PluginTriggerRegistrar {
  #timer?: ReturnType<typeof setTimeout>;
  #disposed = false;
  #running?: Promise<void>;
  #again = false;
  #sent?: { session: NativeWorkflowsSession; key: string };
  readonly #stopAdmission: () => void;

  constructor(private readonly options: PluginTriggerRegistrarOptions) {
    this.#stopAdmission = onNativeWorkflowsAdmitted(options.app, () =>
      this.schedule(),
    );
  }

  /** Debounced: coalesces bursts of plugin lifecycle events into one send. */
  schedule(): void {
    if (this.#disposed) return;
    clearTimeout(this.#timer);
    this.#timer = setTimeout(() => {
      this.#timer = undefined;
      void this.flush();
    }, this.options.debounceMs ?? 50);
  }

  /** Send now, or after the in-flight registration settles. */
  flush(): Promise<void> {
    if (this.#disposed) return Promise.resolve();
    if (this.#running) {
      this.#again = true;
      return this.#running;
    }
    this.#running = this.#send().finally(() => {
      this.#running = undefined;
      if (this.#again && !this.#disposed) {
        this.#again = false;
        void this.flush();
      }
    });
    return this.#running;
  }

  async #send(): Promise<void> {
    const session = nativeWorkflowsOf(this.options.app);
    if (!session || session.detached) return;
    const triggers = this.options.collect();
    const key = JSON.stringify(triggers);
    if (this.#sent?.session === session && this.#sent.key === key) return;
    try {
      await session.call({ kind: "register_plugin_triggers", triggers });
      this.#sent = { session, key };
    } catch (error) {
      this.#sent = undefined;
      if (!this.#disposed) this.options.onError?.(error);
    }
  }

  dispose(): void {
    this.#disposed = true;
    clearTimeout(this.#timer);
    this.#timer = undefined;
    this.#stopAdmission();
  }
}
