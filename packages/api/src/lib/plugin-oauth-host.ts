import type {
  PluginOAuth,
  PluginOAuthConnection,
  PluginOAuthHost,
  PluginOAuthRequestInit,
  PluginOAuthResponse,
} from "./plugin-oauth";

/** One OAuth 2.0 authorization-code provider the host offers to plugins. */
export interface OAuthProviderConfig {
  id: string;
  /** A public client id supplied by the host's configuration. */
  clientId: string;
  /** Only for providers that require a secret from non-public clients. */
  clientSecret?: string;
  authorizeUrl: string;
  tokenUrl: string;
  revokeUrl?: string;
  /** Returns `{ sub, email? }` for the signed-in account. */
  userInfoUrl: string;
  /**
   * Scopes the host adds to every consent so `userInfoUrl` can identify the
   * account, such as `["openid", "email"]` for Google. They are not granted to
   * the plugin and never appear in its connection's scopes.
   */
  identityScopes?: readonly string[];
  /** Scopes plugins may request. */
  scopes: readonly string[];
  /** Origins authenticated requests may reach. */
  origins: readonly string[];
  /** Plugin ids admitted to this provider. */
  plugins: readonly string[];
  /** Extra authorization parameters, such as `access_type: "offline"`. */
  authorizeParams?: Record<string, string>;
}

/** Runs the user-facing step; platform ports supply a popup or system browser. */
export interface OAuthAuthorizer {
  /** The redirect URI registered with the provider. */
  readonly redirectUri: string;
  /** Opens the authorization URL and resolves with the URL it redirected to. */
  authorize(authorizationUrl: string): Promise<string>;
}

/** Host-owned secret storage. Tokens never leave it except in requests. */
export interface OAuthSecretStore {
  get(key: string): Promise<string | undefined>;
  set(key: string, value: string): Promise<void>;
  delete(key: string): Promise<void>;
}

type HttpFetch = (
  url: string,
  init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
  },
) => Promise<{
  status: number;
  headers: Headers | Record<string, string>;
  text(): Promise<string>;
}>;

interface Stored extends PluginOAuthConnection {
  accessToken: string;
  refreshToken?: string;
}

const textEncoder = new TextEncoder();
const base64Url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/gu, "-")
    .replace(/\//gu, "_")
    .replace(/=+$/u, "");
const randomText = (bytes: number) =>
  base64Url(crypto.getRandomValues(new Uint8Array(bytes)));

async function challengeFor(verifier: string) {
  return base64Url(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", textEncoder.encode(verifier)),
    ),
  );
}

function headersOf(headers: Headers | Record<string, string>) {
  if (!(headers instanceof Headers)) return { ...headers };
  const copy: Record<string, string> = {};
  headers.forEach((value, name) => (copy[name] = value));
  return copy;
}

/**
 * A `PluginOAuthHost` for authorization-code flows with PKCE. Consent runs in
 * the injected authorizer, tokens live in the secret store, access tokens are
 * refreshed on expiry and requests may only reach the provider's origins.
 */
export function createPluginOAuthHost(options: {
  providers: readonly OAuthProviderConfig[];
  authorizer: OAuthAuthorizer;
  secrets: OAuthSecretStore;
  fetch?: HttpFetch;
  now?: () => number;
}): PluginOAuthHost {
  const providers = new Map(options.providers.map((p) => [p.id, p]));
  const http: HttpFetch = options.fetch ?? ((url, init) => fetch(url, init));
  const now = options.now ?? Date.now;
  const key = (pluginId: string) => "oauth/" + pluginId;

  async function load(pluginId: string) {
    const raw = await options.secrets.get(key(pluginId));
    return raw ? (JSON.parse(raw) as Stored[]) : [];
  }
  const save = (pluginId: string, all: Stored[]) =>
    options.secrets.set(key(pluginId), JSON.stringify(all));
  const publicOf = ({
    accessToken: _a,
    refreshToken: _r,
    ...connection
  }: Stored): PluginOAuthConnection => connection;

  async function token(
    provider: OAuthProviderConfig,
    params: Record<string, string>,
  ) {
    const response = await http(provider.tokenUrl, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: provider.clientId,
        ...(provider.clientSecret
          ? { client_secret: provider.clientSecret }
          : {}),
        ...params,
      }).toString(),
    });
    const body = JSON.parse((await response.text()) || "{}") as {
      access_token?: string;
      refresh_token?: string;
      expires_in?: number;
      error?: string;
    };
    if (response.status >= 300 || !body.access_token)
      throw new Error(
        "OAuth token request failed" + (body.error ? ": " + body.error : ""),
      );
    return {
      accessToken: body.access_token,
      refreshToken: body.refresh_token,
      expiresAt:
        typeof body.expires_in === "number"
          ? now() + body.expires_in * 1000
          : undefined,
    };
  }

  function build(pluginId: string): PluginOAuth {
    const own = async (id: string) => {
      const all = await load(pluginId);
      const found = all.find((c) => c.id === id);
      if (!found) throw new Error("Unknown OAuth connection");
      return { all, found };
    };

    async function fresh(connection: Stored, force: boolean) {
      const provider = providers.get(connection.provider)!;
      const expired =
        connection.expiresAt !== undefined &&
        connection.expiresAt - 60_000 <= now();
      if (!force && !expired) return connection;
      if (!connection.refreshToken)
        throw new Error("The OAuth session expired; link the account again");
      const next = await token(provider, {
        grant_type: "refresh_token",
        refresh_token: connection.refreshToken,
      });
      const all = await load(pluginId);
      const updated: Stored = {
        ...connection,
        accessToken: next.accessToken,
        refreshToken: next.refreshToken ?? connection.refreshToken,
        ...(next.expiresAt !== undefined && { expiresAt: next.expiresAt }),
      };
      await save(
        pluginId,
        all.map((c) => (c.id === updated.id ? updated : c)),
      );
      return updated;
    }

    return {
      async connect({ provider: id, scopes }) {
        const provider = providers.get(id);
        if (!provider || !provider.plugins.includes(pluginId))
          throw new Error("Unknown OAuth provider");
        if (scopes.some((scope) => !provider.scopes.includes(scope)))
          throw new Error("The host does not admit these OAuth scopes");
        const verifier = randomText(48);
        const state = randomText(24);
        const url = new URL(provider.authorizeUrl);
        for (const [name, value] of Object.entries({
          ...provider.authorizeParams,
          response_type: "code",
          client_id: provider.clientId,
          redirect_uri: options.authorizer.redirectUri,
          scope: [
            ...new Set([...scopes, ...(provider.identityScopes ?? [])]),
          ].join(" "),
          state,
          code_challenge: await challengeFor(verifier),
          code_challenge_method: "S256",
        }))
          url.searchParams.set(name, value);
        const redirect = new URL(await options.authorizer.authorize(url.href));
        if (redirect.searchParams.get("state") !== state)
          throw new Error("OAuth state mismatch");
        const error = redirect.searchParams.get("error");
        if (error) throw new Error("OAuth consent failed: " + error);
        const code = redirect.searchParams.get("code");
        if (!code) throw new Error("OAuth consent returned no code");
        const granted = await token(provider, {
          grant_type: "authorization_code",
          code,
          code_verifier: verifier,
          redirect_uri: options.authorizer.redirectUri,
        });
        const info = await http(provider.userInfoUrl, {
          headers: { authorization: "Bearer " + granted.accessToken },
        });
        const account = JSON.parse((await info.text()) || "{}") as {
          sub?: string;
          email?: string;
        };
        if (info.status >= 300 || !account.sub)
          throw new Error("The OAuth account could not be identified");
        const connection: Stored = {
          id: crypto.randomUUID(),
          provider: id,
          account: {
            id: account.sub,
            ...(account.email && { email: account.email }),
          },
          scopes: [...scopes],
          ...(granted.expiresAt !== undefined && {
            expiresAt: granted.expiresAt,
          }),
          accessToken: granted.accessToken,
          ...(granted.refreshToken && { refreshToken: granted.refreshToken }),
        };
        await save(pluginId, [...(await load(pluginId)), connection]);
        return publicOf(connection);
      },
      async list() {
        return (await load(pluginId)).map(publicOf);
      },
      async fetch(
        connectionId: string,
        url: string,
        init: PluginOAuthRequestInit = {},
      ): Promise<PluginOAuthResponse> {
        const { found } = await own(connectionId);
        const provider = providers.get(found.provider)!;
        const target = new URL(url);
        if (!provider.origins.includes(target.origin))
          throw new Error("The OAuth provider does not allow " + target.origin);
        const send = async (connection: Stored) => {
          const response = await http(url, {
            method: init.method ?? "GET",
            headers: {
              ...init.headers,
              authorization: "Bearer " + connection.accessToken,
            },
            ...(init.body !== undefined && { body: init.body }),
          });
          return {
            status: response.status,
            headers: headersOf(response.headers),
            body: await response.text(),
          };
        };
        let result = await send(await fresh(found, false));
        if (result.status === 401 && found.refreshToken)
          result = await send(
            await fresh((await own(connectionId)).found, true),
          );
        return result;
      },
      async disconnect(connectionId) {
        const { all, found } = await own(connectionId);
        const provider = providers.get(found.provider)!;
        if (provider.revokeUrl)
          await http(provider.revokeUrl, {
            method: "POST",
            headers: { "content-type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
              token: found.refreshToken ?? found.accessToken,
            }).toString(),
          }).catch(() => undefined);
        await save(
          pluginId,
          all.filter((c) => c.id !== connectionId),
        );
      },
    };
  }

  return {
    allows: (pluginId) =>
      [...providers.values()].some((p) => p.plugins.includes(pluginId)),
    async open(pluginId) {
      return { oauth: build(pluginId), close() {} };
    },
  };
}

/**
 * A web authorizer: the provider redirects a popup to a same-origin callback
 * page.
 */
export function createPopupAuthorizer(options: {
  /** A same-origin page that calls `completeOAuthPopup()`. */
  redirectUri: string;
  timeoutMs?: number;
  open?: (url: string) => { closed: boolean; close(): void } | null;
  listen?: (handler: (event: MessageEvent) => void) => () => void;
  origin?: string;
}): OAuthAuthorizer {
  const origin = options.origin ?? globalThis.location?.origin ?? "";
  const open =
    options.open ??
    ((url) =>
      globalThis.open(url, "lapis-oauth", "popup,width=520,height=720"));
  const listen =
    options.listen ??
    ((handler) => {
      globalThis.addEventListener("message", handler);
      return () => globalThis.removeEventListener("message", handler);
    });
  return {
    redirectUri: options.redirectUri,
    authorize: (authorizationUrl) =>
      new Promise((resolve, reject) => {
        const popup = open(authorizationUrl);
        if (!popup) return reject(new Error("The sign-in popup was blocked"));
        const finish = (action: () => void) => {
          clearInterval(poll);
          clearTimeout(timer);
          stop();
          popup.close();
          action();
        };
        const stop = listen((event) => {
          const data = event.data as { type?: string; url?: string } | null;
          if (event.origin !== origin || data?.type !== "lapis-oauth") return;
          if (typeof data.url === "string")
            finish(() => resolve(data.url as string));
        });
        const poll = setInterval(() => {
          if (popup.closed)
            finish(() => reject(new Error("The sign-in window was closed")));
        }, 500);
        const timer = setTimeout(
          () => finish(() => reject(new Error("Sign-in timed out"))),
          options.timeoutMs ?? 300_000,
        );
      }),
  };
}

/** Call from the redirect page: hands the redirect URL to the opener and closes. */
export function completeOAuthPopup(
  target: Pick<Window, "opener" | "location" | "close"> = window,
) {
  target.opener?.postMessage(
    { type: "lapis-oauth", url: target.location.href },
    target.location.origin,
  );
  target.close();
}
