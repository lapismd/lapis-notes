import { copyServiceCall, copyServiceValue } from "./plugin-service-validation";
export type PluginServiceValue =
  | null
  | boolean
  | number
  | string
  | PluginServiceValue[]
  | { [key: string]: PluginServiceValue };
export interface PluginServiceCall {
  service: string;
  version: number;
  operation: string;
  input: PluginServiceValue;
}
export interface PluginServiceOptions {
  signal?: AbortSignal;
}
/** Native services own durable work; closing this observer never proves a write was undone. */
export interface PluginServices {
  call(
    request: PluginServiceCall,
    options?: PluginServiceOptions,
  ): Promise<PluginServiceValue>;
}
export interface PluginServicesLease {
  readonly services: PluginServices;
  close(): void | Promise<void>;
}
/** The native host independently admits service, version and operation on every call. */
export interface PluginServicesHost {
  allows(pluginId: string): boolean;
  open(pluginId: string): Promise<PluginServicesLease>;
}
function waitFor<T>(pending: Promise<T>, signal: AbortSignal): Promise<T> {
  if (signal.aborted) {
    void pending.catch(() => undefined);
    return Promise.reject(signal.reason);
  }
  return new Promise((resolve, reject) => {
    const aborted = () => reject(signal.reason);
    signal.addEventListener("abort", aborted, { once: true });
    pending
      .then(resolve, reject)
      .finally(() => signal.removeEventListener("abort", aborted));
  });
}

/** One plugin activation. Calls never retry or fall back to renderer IO. */
export function bindPluginServices(
  host: PluginServicesHost,
  pluginId: string,
): PluginServicesLease {
  let closed = false;
  let opening: Promise<PluginServicesLease> | undefined;
  let closing: Promise<void> | undefined;
  const closeLease = (lease: PluginServicesLease) =>
    (closing ??= Promise.resolve().then(() => lease.close()));
  const lifetime = new AbortController();
  function check() {
    if (closed || !host.allows(pluginId))
      throw Error("Plugin service session is closed or unavailable");
  }
  const services = Object.freeze<PluginServices>({
    async call(request, options = {}) {
      check();
      options.signal?.throwIfAborted();
      const snapshot = copyServiceCall(request);
      const controller = new AbortController();
      const abortLifetime = () => controller.abort(lifetime.signal.reason);
      const abortCaller = () => controller.abort(options.signal?.reason);
      lifetime.signal.addEventListener("abort", abortLifetime, { once: true });
      options.signal?.addEventListener("abort", abortCaller, { once: true });
      try {
        opening ??= host
          .open(pluginId)
          .then(async (lease) => {
            if (closed) await closeLease(lease);
            return lease;
          })
          .catch((error: unknown) => {
            opening = undefined;
            throw error;
          });
        const lease = await waitFor(opening, controller.signal);
        check();
        controller.signal.throwIfAborted();
        const result = await waitFor(
          lease.services.call(snapshot, { signal: controller.signal }),
          controller.signal,
        );
        check();
        controller.signal.throwIfAborted();
        return copyServiceValue(result);
      } finally {
        lifetime.signal.removeEventListener("abort", abortLifetime);
        options.signal?.removeEventListener("abort", abortCaller);
      }
    },
  });
  return {
    services,
    async close() {
      if (closed) return;
      closed = true;
      lifetime.abort(new Error("Plugin service session is closed"));
      const lease = await opening?.catch(() => undefined);
      if (lease) await closeLease(lease);
    },
  };
}
