import {
  nativeWorkflowsOf,
  onNativeWorkflowsAdmitted,
} from "./native-workflows";
import type { NativeWorkflowsSession } from "./native-workflows";
import type { WorkflowCommand } from "./native-workflows-protocol";

export interface DeclarationRegistrarOptions<T> {
  /** The owning App, used only as the key of its admitted workflows port. */
  app: object;
  collect: () => T[];
  /** The replacing registration command for a set of declarations. */
  command: (declarations: T[]) => WorkflowCommand;
  debounceMs?: number;
  onError?: (error: unknown) => void;
}

/**
 * Sends a plugin declaration set to the admitted native workflows port as one
 * replacing registration. It is a no-op while the App has no port, skips an
 * unchanged set for the same session and resends when a new session is
 * admitted.
 */
export class DeclarationRegistrar<T> {
  #timer?: ReturnType<typeof setTimeout>;
  #disposed = false;
  #running?: Promise<void>;
  #again = false;
  #sent?: { session: NativeWorkflowsSession; key: string };
  readonly #stopAdmission: () => void;

  constructor(private readonly options: DeclarationRegistrarOptions<T>) {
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
    const declarations = this.options.collect();
    const key = JSON.stringify(declarations);
    if (this.#sent?.session === session && this.#sent.key === key) return;
    try {
      await session.call(this.options.command(declarations));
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
