import { describe, expect, it, vi } from "vitest";
import { bindPluginOAuth } from "../plugin-oauth";
import { createInMemoryPluginOAuthHost } from "../plugin-oauth-memory";

const provider = {
  id: "google",
  scopes: ["https://www.googleapis.com/auth/contacts.readonly"],
  origins: ["https://people.googleapis.com"],
  account: { id: "sub-1", email: "clara@example.org" },
  respond: vi.fn(async () => ({ status: 200, headers: {}, body: "{}" })),
};

function host(plugins = ["fixture-plugin"]) {
  return createInMemoryPluginOAuthHost({ plugins, providers: [provider] });
}

describe("plugin OAuth sessions", () => {
  it("connects, fetches inside the provider's origins and disconnects", async () => {
    const lease = bindPluginOAuth(host(), "fixture-plugin");
    const connection = await lease.oauth.connect({
      provider: "google",
      scopes: provider.scopes.slice(),
    });
    expect(connection.account.email).toBe("clara@example.org");
    expect(JSON.stringify(connection)).not.toMatch(/token/i);
    await expect(
      lease.oauth.fetch(
        connection.id,
        "https://people.googleapis.com/v1/people/me/connections",
      ),
    ).resolves.toMatchObject({ status: 200 });
    await expect(
      lease.oauth.fetch(connection.id, "https://evil.example/steal"),
    ).rejects.toThrow("origin");
    await lease.oauth.disconnect(connection.id);
    await expect(lease.oauth.list()).resolves.toEqual([]);
  });

  it("refuses unadmitted scopes, malformed requests and host-owned headers", async () => {
    const lease = bindPluginOAuth(host(), "fixture-plugin");
    await expect(
      lease.oauth.connect({ provider: "google", scopes: ["admin"] }),
    ).rejects.toThrow("scopes");
    await expect(
      lease.oauth.connect({ provider: "Bad Provider", scopes: ["a"] }),
    ).rejects.toThrow("provider");
    await expect(
      lease.oauth.connect({ provider: "google", scopes: [] }),
    ).rejects.toThrow("scopes");
    await expect(
      lease.oauth.fetch("c", "http://people.googleapis.com/x"),
    ).rejects.toThrow("https");
    await expect(
      lease.oauth.fetch("c", "https://people.googleapis.com/x", {
        headers: { Authorization: "Bearer x" },
      }),
    ).rejects.toThrow("header");
    await expect(
      lease.oauth.fetch("c", "https://people.googleapis.com/x", {
        method: "TRACE" as "GET",
      }),
    ).rejects.toThrow("method");
  });

  it("revokes retained facades on close and never contacts the host once approval is revoked", async () => {
    const open = vi.fn();
    let allowed = true;
    const revoked = bindPluginOAuth({ allows: () => allowed, open }, "p");
    allowed = false;
    await expect(revoked.oauth.list()).rejects.toThrow("unavailable");
    expect(open).not.toHaveBeenCalled();

    const lease = bindPluginOAuth(host(), "fixture-plugin");
    const facade = lease.oauth;
    await expect(facade.list()).resolves.toEqual([]);
    await lease.close();
    await expect(facade.list()).rejects.toThrow("closed");
  });

  it("admits only the plugins the host lists", () => {
    expect(host().allows("other-plugin")).toBe(false);
    expect(host().allows("fixture-plugin")).toBe(true);
  });
});
