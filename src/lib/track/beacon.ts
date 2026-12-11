/**
 * Client-side, fire-and-forget beacon to /api/track. Uses navigator.sendBeacon
 * so it survives navigation, falling back to keepalive fetch. All failures are
 * swallowed — analytics must never affect the page.
 */
export function sendBeacon(
  event: string,
  data: Record<string, string | undefined> = {}
): void {
  try {
    const payload = JSON.stringify({event, ...data});
    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
      navigator.sendBeacon(
        "/api/track",
        new Blob([payload], {type: "application/json"})
      );
      return;
    }
    void fetch("/api/track", {
      method: "POST",
      headers: {"content-type": "application/json"},
      body: payload,
      keepalive: true
    }).catch(() => {});
  } catch {
    /* no-op */
  }
}

/** Send an event at most once per browser session (guarded by sessionStorage). */
export function sendBeaconOncePerSession(
  key: string,
  event: string,
  data: Record<string, string | undefined> = {}
): void {
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    /* sessionStorage may be unavailable; fall through and still send once */
  }
  sendBeacon(event, data);
}
