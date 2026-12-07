import {
  createPluginOAuthHost,
  createPopupAuthorizer,
  type OAuthAuthorizer,
  type OAuthSecretStore,
  type PluginOAuthHost,
} from "@lapis-notes/api";

export const WEB_OAUTH_CALLBACK_PATH = "oauth/callback.html";

/** The environment keys that configure Google sign-in for plugins. */
export interface WebOAuthEnv {
  readonly VITE_LAPIS_OAUTH_GOOGLE_CLIENT_ID?: string;
  /**
   * Google web clients need a client secret to exchange a code, which a browser
   * must not hold; point this at a token-exchange proxy that adds it.
   */
  readonly VITE_LAPIS_OAUTH_GOOGLE_TOKEN_URL?: string;
}

/** Tokens live only in this page's memory, so a reload asks the user to link again. */
function memorySecrets(): OAuthSecretStore {
  const values = new Map<string, string>();
  return {
    get: async (key) => values.get(key),
    set: async (key, value) => void values.set(key, value),
    delete: async (key) => void values.delete(key),
  };
}

/**
 * The web host's plugin OAuth: Google sign-in for the contacts plugin in a
 * same-origin popup. Absent configuration, plugins see no OAuth service.
 */
export function createWebPluginOAuthHost(
  env: WebOAuthEnv,
  options: {
    base?: string;
    authorizer?: OAuthAuthorizer;
    fetch?: Parameters<typeof createPluginOAuthHost>[0]["fetch"];
  } = {},
): PluginOAuthHost | undefined {
  const clientId = env.VITE_LAPIS_OAUTH_GOOGLE_CLIENT_ID?.trim();
  if (!clientId) return undefined;
  const base = options.base ?? new URL(".", globalThis.location.href).href;
  return createPluginOAuthHost({
    providers: [
      {
        id: "google",
        clientId,
        authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
        tokenUrl:
          env.VITE_LAPIS_OAUTH_GOOGLE_TOKEN_URL?.trim() ||
          "https://oauth2.googleapis.com/token",
        revokeUrl: "https://oauth2.googleapis.com/revoke",
        userInfoUrl: "https://openidconnect.googleapis.com/v1/userinfo",
        identityScopes: ["openid", "email"],
        scopes: [
          "https://www.googleapis.com/auth/contacts.readonly",
          "https://www.googleapis.com/auth/contacts",
        ],
        origins: ["https://people.googleapis.com"],
        plugins: ["contacts"],
        authorizeParams: { access_type: "offline", prompt: "consent" },
      },
    ],
    authorizer:
      options.authorizer ??
      createPopupAuthorizer({ redirectUri: base + WEB_OAUTH_CALLBACK_PATH }),
    secrets: memorySecrets(),
    fetch: options.fetch,
  });
}
