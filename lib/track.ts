// Sends a GA4 event when /ga.js has loaded Google Analytics, and saves the same event
// to Top Funnel's own database (/api/track) so it shows on the admin pages.
type Gtag = (cmd: "event", name: string, params?: Record<string, string | number>) => void;

/** A random id kept in this browser, so admins can tell repeat visitors apart. Same key as the homepage uses. */
export function visitorId(): string {
  try {
    const k = "tf-vid";
    const saved = localStorage.getItem(k);
    if (saved) return JSON.parse(saved);
    const id = crypto.randomUUID().slice(0, 18);
    localStorage.setItem(k, JSON.stringify(id));
    return id;
  } catch {
    return "";
  }
}

export function track(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof g === "function") g("event", name, params);
  try {
    const body = JSON.stringify({ name, params, path: location.pathname + location.hash, visitor: visitorId() });
    if (!navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) {
      fetch("/api/track", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } }).catch(() => {});
    }
  } catch { /* never break the page for analytics */ }
}
