import { describe, expect, it, vi } from "vitest";
import { ownPageVaultSession } from "./page-owned-vault-session";

describe("page-owned web vault session", () => {
  it.each(["reload", "push", "replace"])(
    "finishes database close before resuming a full-document %s",
    async (navigationType) => {
      const page = new EventTarget();
      const navigation = new EventTarget();
      let finishClose!: () => void;
      const close = vi.fn(
        () =>
          new Promise<void>((resolve) => {
            finishClose = resolve;
          }),
      );
      const location = { reload: vi.fn(), assign: vi.fn(), replace: vi.fn() };
      const owned = ownPageVaultSession(
        { close } as never,
        page,
        navigation,
        location,
      );
      const navigate = new Event("navigate", { cancelable: true });
      Object.assign(navigate, {
        canIntercept: true,
        destination: { sameDocument: false, url: "https://lapis.test/next" },
        navigationType,
        intercept: vi.fn(() => {
          throw new Error("must load a new document");
        }),
      });
      navigation.dispatchEvent(navigate);
      expect(navigate.defaultPrevented).toBe(true);
      expect(close).toHaveBeenCalledOnce();
      expect(location.reload).not.toHaveBeenCalled();
      expect(location.assign).not.toHaveBeenCalled();
      expect(location.replace).not.toHaveBeenCalled();
      finishClose();
      await vi.waitFor(() => {
        if (navigationType === "reload")
          expect(location.reload).toHaveBeenCalledOnce();
        else
          expect(
            location[navigationType === "replace" ? "replace" : "assign"],
          ).toHaveBeenCalledWith("https://lapis.test/next");
      });
      await owned.session.close();
      expect(close).toHaveBeenCalledOnce();
      owned.release();
    },
  );

  it.each([
    { cancelable: false },
    { canIntercept: false },
    { navigationType: "traverse" },
    { destination: { sameDocument: true, url: "https://lapis.test/#next" } },
    { formData: new FormData() },
    { downloadRequest: "export.zip" },
  ])("preserves browser handling for %j", (overrides) => {
    const page = new EventTarget();
    const navigation = new EventTarget();
    const close = vi.fn(async () => {});
    const owned = ownPageVaultSession({ close } as never, page, navigation);
    const { cancelable = true, ...fields } = overrides;
    const event = new Event("navigate", { cancelable });
    Object.assign(event, {
      canIntercept: true,
      navigationType: "push",
      destination: { sameDocument: false, url: "https://lapis.test/next" },
      ...fields,
    });
    navigation.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    expect(close).not.toHaveBeenCalled();
    owned.release();
  });

  it("starts one database close immediately when the page is hidden", async () => {
    const page = new EventTarget();
    const close = vi.fn(async () => {});
    const owned = ownPageVaultSession({ close } as never, page);

    page.dispatchEvent(new Event("pagehide"));
    expect(close).toHaveBeenCalledOnce();

    await owned.session.close();
    expect(close).toHaveBeenCalledOnce();
    owned.release();
  });

  it("removes page ownership when a session is retired normally", () => {
    const page = new EventTarget();
    const close = vi.fn(async () => {});
    const owned = ownPageVaultSession({ close } as never, page);

    owned.release();
    page.dispatchEvent(new Event("pagehide"));
    expect(close).not.toHaveBeenCalled();
  });

  it("keeps the database owner while a page is preserved in back-forward cache", () => {
    const page = new EventTarget();
    const navigation = new EventTarget();
    const close = vi.fn(async () => {});
    const owned = ownPageVaultSession({ close } as never, page, navigation);
    const navigate = new Event("navigate");
    Object.assign(navigate, {
      canIntercept: true,
      destination: { sameDocument: false },
      navigationType: "traverse",
      intercept: vi.fn(),
    });
    navigation.dispatchEvent(navigate);
    const pageHide = new Event("pagehide");
    Object.defineProperty(pageHide, "persisted", { value: true });

    page.dispatchEvent(pageHide);
    expect(close).not.toHaveBeenCalled();
    owned.release();
  });
});
