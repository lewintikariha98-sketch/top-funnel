const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", hellip: "…", bull: "•", middot: "·", rupee: "₹" };

export function decode(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : "";
    }
    return ENT[e.toLowerCase()] ?? m;
  });
}

/** HTML to readable plain text with paragraph and bullet breaks kept. */
export function toText(html: string): string {
  let s = decode(String(html ?? "")); // some feeds double-encode their HTML
  s = s
    .replace(/<\s*(script|style)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, " ")
    .replace(/<\s*li[^>]*>/gi, "\n• ")
    .replace(/<\s*(br|\/p|\/div|\/h[1-6]|\/li|\/ul|\/ol|p|div|h[1-6])[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
  s = decode(s);
  return s
    .replace(/[ \t\f\v ]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function cut(s: string, n: number): string {
  if (s.length <= n) return s;
  const c = s.slice(0, n - 1);
  const sp = c.lastIndexOf(" ");
  return (sp > n * 0.6 ? c.slice(0, sp) : c).replace(/[\s,.;:–-]+$/, "") + "…";
}

/** Fetch JSON or text with a timeout and a plain user agent. */
export async function get(url: string, as: "json" | "text" = "json", ms = 15000): Promise<unknown> {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { signal: ctl.signal, headers: { "user-agent": "Mozilla/5.0 (compatible; TopFunnelJobs/1.0; +https://top-funnel-nine.vercel.app)", accept: as === "json" ? "application/json" : "application/rss+xml, application/xml, text/xml, */*" }, cache: "no-store" });
    if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
    return as === "json" ? await r.json() : await r.text();
  } finally {
    clearTimeout(t);
  }
}

/** Inner text of the first <name>…</name> in an XML block, without CDATA wrapping. */
export function xmlTag(xml: string, name: string): string {
  const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}>`, "i"));
  if (!m) return "";
  return m[1].replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, "$1").trim();
}

/** The <item> (RSS) or <entry> (Atom) blocks of a feed. */
export const xmlItems = (xml: string): string[] => xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) ?? [];
