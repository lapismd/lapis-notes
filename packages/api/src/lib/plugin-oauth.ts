/**
 * OAuth for plugins. The host runs consent, stores and refreshes tokens, and
 * attaches them to requests; a plugin only ever holds a connection handle.
 */
export interface PluginOAuthRequest {
  /** A host-registered provider id such as `google`. */
  provider: string;
  /** Provider scopes, admitted by the host for this plugin. */
  scopes: string[];
}

/** A linked account. It never carries tokens. */
export interface PluginOAuthConnection {
  id: string;
  provider: string;
  account: { id: string; email?: string };
  scopes: string[];
  /** Epoch milliseconds when the current access token expires, if known. */
  expiresAt?: number;
}

export interface PluginOAuthRequestInit {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  headers?: Record<string, string>;
  body?: string;
}

export interface PluginOAuthResponse {
  status: number;
  headers: Record<string, string>;
  body: string;
}

export interface PluginOAuth {
  /** Run consent in the host and link an account. */
  connect(request: PluginOAuthRequest): Promise<PluginOAuthConnection>;
  list(): Promise<PluginOAuthConnection[]>;
  /** An authenticated request; the host restricts it to the provider's origins. */
  fetch(
    connectionId: string,
    url: string,
    init?: PluginOAuthRequestInit,
  ): Promise<PluginOAuthResponse>;
  /** Revoke the account and delete its stored tokens. */
  disconnect(connectionId: string): Promise<void>;
}

/** A host-admitted scope. The host also fences calls when its session closes. */
export interface PluginOAuthLease {
  readonly oauth: PluginOAuth;
  close(): void | Promise<void>;
}

/** The plugin manager supplies the registered plugin identity to this host port. */
export interface PluginOAuthHost {
  allows(pluginId: string): boolean;
  open(pluginId: string): Promise<PluginOAuthLease>;
}

const providerId = /^[a-z][a-z0-9-]{0,63}$/u;
const scopeText = /^[\x21-\x7e]{1,256}$/u;
const methods = new Set(["GET", "POST", "PUT", "PATCH", "DELETE"]);
const maxBody = 1024 * 1024;
const forbiddenHeaders = new Set([
  "authorization",
  "cookie",
  "proxy-authorization",
  "host",
]);

function checkRequest(request: PluginOAuthRequest) {
  if (!providerId.test(request.provider))
    throw new Error("Invalid OAuth provider");
  if (
    !Array.isArray(request.scopes) ||
    request.scopes.length < 1 ||
    request.scopes.length > 32 ||
    request.scopes.some((scope) => !scopeText.test(scope))
  )
    throw new Error("Invalid OAuth scopes");
}

function checkFetch(
  connectionId: string,
  url: string,
  init?: PluginOAuthRequestInit,
) {
  if (typeof connectionId !== "string" || !connectionId)
    throw new Error("Invalid OAuth connection");
  let target: URL;
  try {
    target = new URL(url);
  } catch {
    throw new Error("Invalid OAuth request URL");
  }
  if (target.protocol !== "https:" || target.username || target.password)
    throw new Error("OAuth requests must use https without credentials");
  if (init?.method !== undefined && !methods.has(init.method))
    throw new Error("Invalid OAuth request method");
  for (const name of Object.keys(init?.headers ?? {}))
    if (forbiddenHeaders.has(name.toLowerCase()))
      throw new Error("The host owns the " + name + " header");
  if (new TextEncoder().encode(init?.body ?? "").byteLength > maxBody)
    throw new Error("OAuth request body exceeds the limit");
}

/** Bind a single activation and revoke cached facades when that activation ends. */
export function bindPluginOAuth(
  host: PluginOAuthHost,
  pluginId: string,
): PluginOAuthLease {
  let closed = false;
  let opening: Promise<PluginOAuthLease> | undefined;

  function checkOpen() {
    if (closed || !host.allows(pluginId))
      throw new Error("The plugin OAuth session is closed or unavailable");
  }

  async function run<T>(call: (oauth: PluginOAuth) => Promise<T>) {
    checkOpen();
    opening ??= host.open(pluginId).catch((error: unknown) => {
      opening = undefined;
      throw error;
    });
    const lease = await opening;
    checkOpen();
    const result = await call(lease.oauth);
    checkOpen();
    return result;
  }

  return {
    oauth: Object.freeze<PluginOAuth>({
      connect: async (request) => {
        checkOpen();
        checkRequest(request);
        return run((oauth) =>
          oauth.connect({
            provider: request.provider,
            scopes: [...request.scopes],
          }),
        );
      },
      list: () => run((oauth) => oauth.list()),
      fetch: async (connectionId, url, init) => {
        checkOpen();
        checkFetch(connectionId, url, init);
        return run((oauth) => oauth.fetch(connectionId, url, init));
      },
      disconnect: (connectionId) =>
        run((oauth) => oauth.disconnect(connectionId)),
    }),
    async close() {
      if (closed) return;
      closed = true;
      const lease = await opening?.catch(() => undefined);
      await lease?.close();
    },
  };
}
