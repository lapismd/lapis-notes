import { copyServiceCall, copyServiceValue } from "./plugin-service-validation";
import type {
  PluginServiceCall,
  PluginServiceValue,
  PluginServicesHost,
} from "./plugin-services";
export type PluginServiceCommand =
  | { kind: "open"; plugin: string }
  | { kind: "call"; lease: string; request: PluginServiceCall }
  | { kind: "close"; lease: string };
export type PluginServiceReply =
  | { kind: "opened"; lease: string }
  | { kind: "value"; value: PluginServiceValue }
  | { kind: "done" };

/** Adapt an admitted vault connection, keeping credentials and module selection native. */
export function createNativePluginServicesHost(
  grants: readonly string[],
  call: (
    command: PluginServiceCommand,
    signal?: AbortSignal,
  ) => Promise<PluginServiceReply>,
  signal?: AbortSignal,
): PluginServicesHost {
  const ids = new Set(grants);
  const allows = (id: string) => !signal?.aborted && ids.has(id);
  return {
    allows,
    async open(plugin) {
      if (!allows(plugin))
        throw Error("Plugin native services are unavailable");
      const result = await call({ kind: "open", plugin }, signal);
      if (
        result.kind !== "opened" ||
        typeof result.lease !== "string" ||
        !/^[a-zA-Z0-9_-]{1,128}$/.test(result.lease)
      )
        throw Error("Invalid native service opening reply");
      const lease = result.lease;
      let closed = false;
      function check() {
        if (closed || !allows(plugin))
          throw Error("Plugin service session is closed or unavailable");
      }
      return {
        services: {
          async call(request, options = {}) {
            check();
            options.signal?.throwIfAborted();
            const reply = await call(
              { kind: "call", lease, request: copyServiceCall(request) },
              options.signal,
            );
            check();
            options.signal?.throwIfAborted();
            if (reply.kind !== "value")
              throw Error("Invalid native service reply");
            return copyServiceValue(reply.value);
          },
        },
        async close() {
          if (closed) return;
          closed = true;
          if (
            !signal?.aborted &&
            (await call({ kind: "close", lease })).kind !== "done"
          )
            throw Error("Invalid native service close reply");
        },
      };
    },
  };
}
