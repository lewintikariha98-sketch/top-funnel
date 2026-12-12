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
  // App pages (post a job, sign in, admin) send their own events via window.gtag.
})();`
    : "/* Google Analytics is off: NEXT_PUBLIC_GA_ID is not set. */";
  return new Response(body, {
    headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "public, max-age=86400, stale-while-revalidate=604800" },
  });
}
