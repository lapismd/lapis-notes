import type {
  PluginOAuthConnection,
  PluginOAuthHost,
  PluginOAuthRequestInit,
  PluginOAuthResponse,
} from "./plugin-oauth";

/** A provider for tests and Storybook: no consent screen and no real tokens. */
export interface InMemoryOAuthProvider {
  id: string;
  /** Scopes the host admits for plugins using this provider. */
  scopes: readonly string[];
  /** Origins authenticated requests may reach. */
  origins: readonly string[];
  account: { id: string; email?: string };
  /** Answers an authenticated request. */
  respond(
    url: URL,
    init: PluginOAuthRequestInit,
    connection: PluginOAuthConnection,
  ): PluginOAuthResponse | Promise<PluginOAuthResponse>;
}

/**
 * An in-memory host port. Only the listed plugins are admitted, requests stay
 * inside the provider's origins, and disconnecting forgets the account.
 */
export function createInMemoryPluginOAuthHost(options: {
  plugins: readonly string[];
  providers: readonly InMemoryOAuthProvider[];
}): PluginOAuthHost & { readonly connections: PluginOAuthConnection[] } {
  const connections = new Map<string, PluginOAuthConnection>();
  const providers = new Map(options.providers.map((p) => [p.id, p]));
  let next = 0;
  return {
    get connections() {
      return [...connections.values()];
    },
    allows: (pluginId) => options.plugins.includes(pluginId),
    async open() {
      return {
        oauth: {
          async connect({ provider, scopes }) {
            const known = providers.get(provider);
            if (!known) throw new Error("Unknown OAuth provider");
            if (scopes.some((scope) => !known.scopes.includes(scope)))
              throw new Error("The host does not admit these OAuth scopes");
            const connection: PluginOAuthConnection = {
              id: "connection-" + ++next,
              provider,
              account: { ...known.account },
              scopes: [...scopes],
            };
            connections.set(connection.id, connection);
            return { ...connection };
          },
          async list() {
            return [...connections.values()].map((c) => ({ ...c }));
          },
          async fetch(connectionId, url, init = {}) {
            const connection = connections.get(connectionId);
            if (!connection) throw new Error("Unknown OAuth connection");
            const known = providers.get(connection.provider)!;
            const target = new URL(url);
            if (!known.origins.includes(target.origin))
              throw new Error("The host does not admit this OAuth origin");
            return known.respond(target, init, { ...connection });
          },
          async disconnect(connectionId) {
            connections.delete(connectionId);
          },
        },
        close() {},
      };
    },
  };
}
