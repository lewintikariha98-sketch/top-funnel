"use client";

import { useMemo, useState } from "react";
import { CopyButton, Field, LimitBar, charCount, useToolUse } from "./shared";

type Vals = { title: string; desc: string; url: string; image: string; site: string; handle: string };

/** Escapes text for use inside an HTML attribute or element. */
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function absUrl(raw: string): { url: string; bad: boolean } {
  const t = raw.trim();
  if (!t) return { url: "", bad: false };
  try {
    const u = new URL(t);
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".")) throw new Error();
    return { url: u.toString(), bad: false };
  } catch {
    return { url: t, bad: true };
  }
}

const TITLE_GUIDE = 60;
const DESC_GUIDE = 160;

export default function MetaTags() {
  const touch = useToolUse("meta-tag-generator");
  const [v, setV] = useState<Vals>({
    title: "Free marketing tools for students | Top Funnel",
    desc: "UTM builder, ad metrics and budget calculators, content calendar and more. Free, no sign-up, made for marketing students in India.",
    url: "https://www.example.com/tools",
    image: "https://www.example.com/images/tools-share.png",
    site: "Top Funnel",
    handle: "@yourbrand",
  });
  const set = (k: keyof Vals) => (val: string) => { touch(); setV((p) => ({ ...p, [k]: val })); };

  const out = useMemo(() => {
    const title = v.title.trim(), desc = v.desc.trim(), site = v.site.trim();
    const url = absUrl(v.url), img = absUrl(v.image);
    const h = v.handle.trim().replace(/^@*/, "");
    const handle = h ? `@${h}` : "";
    const warn: { t: string; ok?: boolean }[] = [];
    if (!title) warn.push({ t: "Add a title. It is the most important tag on the page." });
    else if (charCount(title) > TITLE_GUIDE) warn.push({ t: `Your title is over ${TITLE_GUIDE} characters, so search results may cut it off. Put the key words first.` });
    if (!desc) warn.push({ t: "Add a description. Search engines and share previews use it to explain the page." });
    else if (charCount(desc) > DESC_GUIDE) warn.push({ t: `Your description is over ${DESC_GUIDE} characters and may be trimmed. Lead with the most useful point.` });
    else if (charCount(desc) < 50) warn.push({ t: "Your description is short. Add a detail that helps people decide to click." });
    if (!url.url) warn.push({ t: "Add the page URL for the canonical and og:url tags." });
    else if (url.bad) warn.push({ t: "The page URL needs to be a full address starting with https://." });
    if (img.bad) warn.push({ t: "The image URL needs to be a full address starting with https://, not a relative path." });
    else if (!img.url) warn.push({ t: "Add a share image. Without one, LinkedIn and WhatsApp may show a plain link or pick an image themselves." });
    if (h && !/^[A-Za-z0-9_]{1,15}$/.test(h)) warn.push({ t: "X handles use only letters, numbers and _ and are at most 15 characters." });
    if (!warn.length) warn.push({ t: "All the main tags are filled in.", ok: true });

    const lines: string[] = [];
    if (title) lines.push(`<title>${esc(title)}</title>`);
    if (desc) lines.push(`<meta name="description" content="${esc(desc)}" />`);
    if (url.url && !url.bad) lines.push(`<link rel="canonical" href="${esc(url.url)}" />`);
    const og: string[] = [`<meta property="og:type" content="website" />`];
    if (title) og.push(`<meta property="og:title" content="${esc(title)}" />`);
    if (desc) og.push(`<meta property="og:description" content="${esc(desc)}" />`);
    if (url.url && !url.bad) og.push(`<meta property="og:url" content="${esc(url.url)}" />`);
    if (img.url && !img.bad) og.push(`<meta property="og:image" content="${esc(img.url)}" />`);
    if (site) og.push(`<meta property="og:site_name" content="${esc(site)}" />`);
    const tw: string[] = [`<meta name="twitter:card" content="${img.url && !img.bad ? "summary_large_image" : "summary"}" />`];
    if (title) tw.push(`<meta name="twitter:title" content="${esc(title)}" />`);
    if (desc) tw.push(`<meta name="twitter:description" content="${esc(desc)}" />`);
    if (img.url && !img.bad) tw.push(`<meta name="twitter:image" content="${esc(img.url)}" />`);
    if (handle) tw.push(`<meta name="twitter:site" content="${esc(handle)}" />`);
    const html = [
      "<!-- Primary tags -->",
      ...lines,
      "",
      "<!-- Open Graph: LinkedIn, WhatsApp, Facebook -->",
      ...og,
      "",
      "<!-- Twitter / X -->",
      ...tw,
    ].join("\n");
    return { html, warn, tLen: charCount(title), dLen: charCount(desc), host: url.bad || !url.url ? "" : new URL(url.url).hostname.replace(/^www\./, "") };
  }, [v]);

  return (
    <div className="tl-tool card">
      <Field label="Page title" value={v.title} onChange={set("title")} inputMode="text" />
      <label>
        <span>Description <small>{out.dLen} characters</small></span>
        <textarea value={v.desc} style={{ minHeight: 90 }} onChange={(e) => set("desc")(e.target.value)} />
      </label>
      <div className="tl-fields c2">
        <Field label="Page URL" value={v.url} onChange={set("url")} inputMode="url" type="url" placeholder="https://example.com/page" />
        <Field label="Share image URL" hint="about 1200 × 630" value={v.image} onChange={set("image")} inputMode="url" type="url" placeholder="https://example.com/share.png" />
        <Field label="Site name" hint="optional" value={v.site} onChange={set("site")} inputMode="text" />
        <Field label="X handle" hint="optional" value={v.handle} onChange={set("handle")} inputMode="text" placeholder="@yourbrand" />
      </div>

      <div className="tl-out" aria-live="polite">
        <h3>Your meta tags</h3>
        <LimitBar label="Title (characters)" used={out.tLen} limit={TITLE_GUIDE} />
        <LimitBar label="Description (characters)" used={out.dLen} limit={DESC_GUIDE} />
        <ul className="tl-warn">
          {out.warn.map((w) => <li key={w.t} className={w.ok ? "ok" : ""}>{w.t}</li>)}
        </ul>
        <pre className="tl-code" tabIndex={0} aria-label="Generated HTML"><code>{out.html}</code></pre>
        <div className="row">
          <CopyButton text={out.html} label="Copy HTML" />
        </div>
        <p className="tl-formula" style={{ margin: 0 }}>
          Paste these inside the &lt;head&gt; of your page. The 60 and 160 character marks are common guides. Search engines trim by pixel width, so check the result with the SERP preview tool too.
          {out.host && ` Canonical points to ${out.host}.`}
        </p>
      </div>
    </div>
  );
}
