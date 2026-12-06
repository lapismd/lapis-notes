import { describe, expect, it, vi } from "vitest";

// The full API entry pulls browser-only assets; the OAuth host is self-contained.
vi.mock(
  "@lapis-notes/api",
  () => import("../../api/src/lib/plugin-oauth-host"),
);

import { createWebPluginOAuthHost } from "./web-plugin-oauth";

describe("web plugin OAuth", () => {
  it("offers no OAuth service without a client id", () => {
    expect(
      createWebPluginOAuthHost({}, { base: "https://app.example/" }),
    ).toBeUndefined();
    expect(
      createWebPluginOAuthHost(
        { VITE_LAPIS_OAUTH_GOOGLE_CLIENT_ID: " " },
        { base: "https://app.example/" },
      ),
    ).toBeUndefined();
  });

  it("links Google for contacts only and sends the popup redirect to the callback page", async () => {
    const requests: string[] = [];
    const host = createWebPluginOAuthHost(
      {
        VITE_LAPIS_OAUTH_GOOGLE_CLIENT_ID: "client-1",
        VITE_LAPIS_OAUTH_GOOGLE_TOKEN_URL: "https://proxy.example/token",
      },
      {
        base: "https://app.example/",
        authorizer: {
          redirectUri: "https://app.example/oauth/callback.html",
          authorize: async (url) =>
            "https://app.example/oauth/callback.html?code=c&state=" +
            new URL(url).searchParams.get("state"),
        },
        fetch: async (url) => {
          requests.push(url);
          const body = url.endsWith("userinfo")
            ? { sub: "s", email: "me@example.org" }
            : { access_token: "a", refresh_token: "r", expires_in: 3600 };
          return {
            status: 200,
            headers: {},
            text: async () => JSON.stringify(body),
          };
        },
      },
    )!;
    expect(host.allows("contacts")).toBe(true);
    expect(host.allows("other")).toBe(false);
    const { oauth } = await host.open("contacts");
    const connection = await oauth.connect({
      provider: "google",
      scopes: ["https://www.googleapis.com/auth/contacts.readonly"],
    });
    expect(connection.account.email).toBe("me@example.org");
    expect(requests[0]).toBe("https://proxy.example/token");
  });
});
