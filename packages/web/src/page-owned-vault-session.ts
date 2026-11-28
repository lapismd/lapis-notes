import type { VaultSession } from "@lapis-notes/api";

/**
 * Release the browser database owner as soon as a real page exit starts.
 * Graceful workspace teardown may continue afterwards through the same close
 * flight, but it must not strand the OPFS owner behind plugin preflights.
 */
export function ownPageVaultSession(
  session: VaultSession,
  page: EventTarget = window,
  navigation: EventTarget | undefined = (
    globalThis as typeof globalThis & { navigation?: EventTarget }
  ).navigation,
  location: Pick<
    Location,
    "reload" | "assign" | "replace"
  > = globalThis.location,
): { session: VaultSession; release(): void } {
  let closeFlight: Promise<void> | undefined;
  const close = () => (closeFlight ??= session.close());
  const ownedSession: VaultSession = { ...session, close };
  let navigationRequest = 0;
  let released = false;
  const onNavigate = (event: Event) => {
    const navigationEvent = event as Event & {
      canIntercept: boolean;
      destination?: { sameDocument?: boolean; url?: string };
      formData?: FormData | null;
      downloadRequest?: string | null;
      navigationType?: "push" | "reload" | "replace" | "traverse";
    };
    if (
      !event.cancelable ||
      !navigationEvent.canIntercept ||
      navigationEvent.formData != null ||
      navigationEvent.downloadRequest != null ||
      !navigationEvent.destination?.url ||
      navigationEvent.navigationType === "traverse" ||
      navigationEvent.destination?.sameDocument
    )
      return;
    // intercept() would turn this into same-document navigation. Cancel, drain
    // ownership, then resume through Location to retain a real document load.
    event.preventDefault();
    const request = ++navigationRequest;
    const { navigationType, destination } = navigationEvent;
    void close()
      .catch(() => undefined)
      .then(() => {
        if (released || request !== navigationRequest) return;
        navigation?.removeEventListener("navigate", onNavigate);
        if (navigationType === "reload") location.reload();
        else if (navigationType === "replace")
          location.replace(destination!.url!);
        else location.assign(destination!.url!);
      });
  };
  const onPageHide = (event: Event) => {
    if ((event as PageTransitionEvent).persisted) return;
    void close().catch(() => undefined);
  };
  navigation?.addEventListener("navigate", onNavigate);
  page.addEventListener("pagehide", onPageHide);
  return {
    session: ownedSession,
    release() {
      released = true;
      navigation?.removeEventListener("navigate", onNavigate);
      page.removeEventListener("pagehide", onPageHide);
    },
  };
}
