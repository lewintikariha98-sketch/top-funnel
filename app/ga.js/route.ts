// Serves the Google Analytics 4 loader for every page (the designed site and the app pages).
// Set NEXT_PUBLIC_GA_ID (G-XXXXXXX) in Vercel; without it this returns an empty script.
export const revalidate = 3600;

export function GET() {
  const id = (process.env.NEXT_PUBLIC_GA_ID || "").trim();
  const body = /^G-[A-Z0-9]{4,}$/.test(id)
    ? `(function(){
  if (location.protocol === "file:") return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=${id}";
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", "${id}");
  // Key actions as GA4 events.
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a,button") : null;
    if (!a) return;
    var text = (a.textContent || "").trim();
    var href = a.getAttribute("href") || "";
    if (/^Apply (by email|on their site)/.test(text)) gtag("event", "apply_click", { method: text.indexOf("email") > -1 ? "email" : "website", link_url: href });
    else if (href.indexOf("/post-job") === 0) gtag("event", "post_job_click");
    else if (/book a call/i.test(text)) gtag("event", "book_call_open");
  }, true);
})();`
    : "/* Google Analytics is off: NEXT_PUBLIC_GA_ID is not set. */";
  return new Response(body, {
    headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "public, max-age=300" },
  });
}
