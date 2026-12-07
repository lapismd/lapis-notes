import { describe, expect, it, vi } from "vitest";
import {
  createPluginOAuthHost,
  createPopupAuthorizer,
  type OAuthAuthorizer,
  type OAuthProviderConfig,
  type OAuthSecretStore,
} from "../plugin-oauth-host";

const provider: OAuthProviderConfig = {
  id: "google",
  clientId: "client-1",
  authorizeUrl: "https://accounts.example/authorize",
  tokenUrl: "https://accounts.example/token",
  revokeUrl: "https://accounts.example/revoke",
  userInfoUrl: "https://accounts.example/userinfo",
  scopes: ["contacts.readonly"],
  origins: ["https://people.example"],
  plugins: ["contacts"],
  authorizeParams: { access_type: "offline" },
};

function setup() {
  const store = new Map<string, string>();
  const secrets: OAuthSecretStore = {
    get: async (k) => store.get(k),
    set: async (k, v) => void store.set(k, v),
    delete: async (k) => void store.delete(k),
  };
  let clock = 1_000_000;
  const calls: {
    url: string;
    init?: { headers?: Record<string, string>; body?: string };
  }[] = [];
  let tokens = 0;
  const http = vi.fn(
    async (
      url: string,
      init?: { headers?: Record<string, string>; body?: string },
    ) => {
      calls.push({ url, init });
      const reply = (status: number, body: unknown) => ({
        status,
        headers: { "x-test": "1" },
        text: async () => JSON.stringify(body),
      });
      if (url.endsWith("/token")) {
        const form = new URLSearchParams(init?.body);
        if (form.get("grant_type") === "authorization_code")
          expect(form.get("code_verifier")).toBeTruthy();
        return reply(200, {
          access_token: "access-" + ++tokens,
          refresh_token: "refresh-1",
          expires_in: 3600,
        });
      }
      if (url.endsWith("/userinfo"))
        return reply(200, { sub: "sub-1", email: "me@example.org" });
      if (url.endsWith("/revoke")) return reply(200, {});
      return init?.headers?.authorization === "Bearer access-1" &&
        url.includes("stale")
        ? reply(401, {})
        : reply(200, { ok: true });
    },
  );
  let authorizeUrl = "";
  const authorizer: OAuthAuthorizer = {
    redirectUri: "https://app.example/oauth/callback",
    authorize: async (url) => {
      authorizeUrl = url;
      const state = new URL(url).searchParams.get("state");
      return "https://app.example/oauth/callback?code=abc&state=" + state;
    },
  };
  const host = createPluginOAuthHost({
    providers: [provider],
    authorizer,
    secrets,
    fetch: http,
    now: () => clock,
  });
  return {
    host,
    store,
    calls,
    advance: (ms: number) => (clock += ms),
    authorizeUrl: () => authorizeUrl,
  };
}

describe("plugin OAuth host", () => {
  it("admits only configured plugins", async () => {
    const t = setup();
    expect(t.host.allows("contacts")).toBe(true);
    expect(t.host.allows("other")).toBe(false);
    const { oauth } = await t.host.open("other");
    await expect(
      oauth.connect({ provider: "google", scopes: ["contacts.readonly"] }),
    ).rejects.toThrow("Unknown OAuth provider");
  });

  it("links with PKCE and never returns tokens", async () => {
    const t = setup();
    const { oauth } = await t.host.open("contacts");
    const connection = await oauth.connect({
      provider: "google",
      scopes: ["contacts.readonly"],
    });
    const url = new URL(t.authorizeUrl());
    expect(url.searchParams.get("code_challenge_method")).toBe("S256");
    expect(url.searchParams.get("access_type")).toBe("offline");
    expect(url.searchParams.get("scope")).toBe("contacts.readonly");
    expect(connection).toMatchObject({
      provider: "google",
      account: { id: "sub-1", email: "me@example.org" },
    });
    expect(JSON.stringify(connection)).not.toContain("access-");
    expect(JSON.stringify(await oauth.list())).not.toContain("refresh-");
    await expect(
      oauth.connect({ provider: "google", scopes: ["contacts"] }),
    ).rejects.toThrow("does not admit");
  });

  it("adds the provider's identity scopes to consent only", async () => {
    const t = setup();
    const { oauth } = await t.host.open("contacts");
    provider.identityScopes = ["openid", "email"];
    try {
      const connection = await oauth.connect({
        provider: "google",
        scopes: ["contacts.readonly"],
      });
      expect(new URL(t.authorizeUrl()).searchParams.get("scope")).toBe(
        "contacts.readonly openid email",
      );
      expect(connection.scopes).toEqual(["contacts.readonly"]);
      await expect(
        oauth.connect({ provider: "google", scopes: ["openid"] }),
      ).rejects.toThrow("does not admit");
    } finally {
      delete provider.identityScopes;
    }
  });

  it("attaches tokens, fences origins and refreshes on expiry and 401", async () => {
    const t = setup();
    const { oauth } = await t.host.open("contacts");
    const { id } = await oauth.connect({
      provider: "google",
      scopes: ["contacts.readonly"],
    });
    await expect(oauth.fetch(id, "https://evil.example/x")).rejects.toThrow(
      "does not allow",
    );
    expect((await oauth.fetch(id, "https://people.example/v1/x")).status).toBe(
      200,
    );
    expect(t.calls.at(-1)?.init?.headers?.authorization).toBe(
      "Bearer access-1",
    );
    t.advance(3_600_000);
    await oauth.fetch(id, "https://people.example/v1/x");
    expect(t.calls.at(-1)?.init?.headers?.authorization).toBe(
      "Bearer access-2",
    );
    const retried = await oauth.fetch(id, "https://people.example/v1/y");
    expect(retried.status).toBe(200);
  });

  it("rejects a mismatched state and revokes on disconnect", async () => {
    const bad = createPluginOAuthHost({
      providers: [provider],
      authorizer: {
        redirectUri: "https://app.example/cb",
        authorize: async () => "https://app.example/cb?code=x&state=wrong",
      },
      secrets: {
        get: async () => undefined,
        set: async () => {},
        delete: async () => {},
      },
      fetch: async () => ({ status: 200, headers: {}, text: async () => "{}" }),
    });
    await expect(
      (await bad.open("contacts")).oauth.connect({
        provider: "google",
        scopes: ["contacts.readonly"],
      }),
    ).rejects.toThrow("state mismatch");

    const t = setup();
    const { oauth } = await t.host.open("contacts");
    const { id } = await oauth.connect({
      provider: "google",
      scopes: ["contacts.readonly"],
    });
    await oauth.disconnect(id);
    expect(await oauth.list()).toEqual([]);
    expect(t.calls.some((c) => c.url.endsWith("/revoke"))).toBe(true);
    await expect(
      oauth.fetch(id, "https://people.example/v1/x"),
    ).rejects.toThrow("Unknown OAuth connection");
  });
});

describe("popup authorizer", () => {
  it("resolves with the same-origin redirect URL and ignores other origins", async () => {
    let handler: (event: MessageEvent) => void = () => {};
    const popup = { closed: false, close: vi.fn() };
    const authorizer = createPopupAuthorizer({
      redirectUri: "https://app.example/oauth/callback",
      origin: "https://app.example",
      open: () => popup,
      listen: (h) => ((handler = h), () => {}),
    });
    const pending = authorizer.authorize("https://accounts.example/authorize");
    handler({
      origin: "https://evil.example",
      data: { type: "lapis-oauth", url: "https://evil" },
    } as MessageEvent);
    handler({
      origin: "https://app.example",
      data: {
        type: "lapis-oauth",
        url: "https://app.example/oauth/callback?code=1",
      },
    } as MessageEvent);
    await expect(pending).resolves.toBe(
      "https://app.example/oauth/callback?code=1",
    );
    expect(popup.close).toHaveBeenCalled();
  });

  it("fails when the popup is blocked or closed", async () => {
    const blocked = createPopupAuthorizer({
      redirectUri: "x",
      origin: "o",
      open: () => null,
      listen: () => () => {},
    });
    await expect(blocked.authorize("u")).rejects.toThrow("blocked");
    vi.useFakeTimers();
    const popup = { closed: true, close: () => {} };
    const closed = createPopupAuthorizer({
      redirectUri: "x",
      origin: "o",
      open: () => popup,
      listen: () => () => {},
    });
    const pending = closed.authorize("u");
    const assertion = expect(pending).rejects.toThrow("closed");
    await vi.advanceTimersByTimeAsync(600);
    await assertion;
    vi.useRealTimers();
  });
});
