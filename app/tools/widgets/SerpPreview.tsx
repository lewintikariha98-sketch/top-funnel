"use client";

import { useEffect, useMemo, useState } from "react";
import { LimitBar, charCount, useToolUse } from "./shared";

const TITLE_PX = 580;
const DESC_PX = 920;

let ctx: CanvasRenderingContext2D | null = null;
function measure(text: string, font: string): number {
  if (typeof document === "undefined") return text.length * 8;
  if (!ctx) ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return text.length * 8;
  ctx.font = font;
  return ctx.measureText(text).width;
}

/** Cuts text so it fits in maxPx, ending with an ellipsis, the way Google trims snippets. */
function fit(text: string, font: string, maxPx: number): { shown: string; cut: boolean } {
  if (measure(text, font) <= maxPx) return { shown: text, cut: false };
  const chars = Array.from(text);
  let lo = 0, hi = chars.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (measure(chars.slice(0, mid).join("") + " ...", font) <= maxPx) lo = mid;
    else hi = mid - 1;
  }
  let s = chars.slice(0, lo).join("");
  const sp = s.lastIndexOf(" ");
  if (sp > s.length * 0.6) s = s.slice(0, sp);
  return { shown: s.trimEnd() + " ...", cut: true };
}

const TITLE_FONT = "20px Arial";
const DESC_FONT = "14px Arial";

export default function SerpPreview() {
  const touch = useToolUse("serp-preview");
  const [title, setTitle] = useState("Marketing internships in India for freshers | Top Funnel");
  const [desc, setDesc] = useState("Find paid marketing internships and fresher jobs across India, with salaries shown on every listing. Free CV templates and skill guides too.");
  const [url, setUrl] = useState("https://www.example.com/jobs/marketing-internships");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const r = useMemo(() => {
    const t = title.trim(), d = desc.trim();
    return {
      tPx: ready ? Math.round(measure(t, TITLE_FONT)) : 0,
      dPx: ready ? Math.round(measure(d, DESC_FONT)) : 0,
      tFit: ready ? fit(t, TITLE_FONT, TITLE_PX) : { shown: t, cut: false },
      dFit: ready ? fit(d, DESC_FONT, DESC_PX) : { shown: d, cut: false },
      tLen: charCount(t),
      dLen: charCount(d),
    };
  }, [title, desc, ready]);

  let crumb = "";
  let host = "";
  try {
    const u = new URL(/^https?:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`);
    host = u.hostname.replace(/^www\./, "");
    crumb = u.pathname.split("/").filter(Boolean).map(decodeURIComponent).join(" › ");
  } catch {
    host = url.trim() || "example.com";
  }

  const tips: { t: string; ok?: boolean }[] = [];
  if (!title.trim()) tips.push({ t: "Add a title. Without one, Google will make up its own from the page." });
  else if (r.tFit.cut) tips.push({ t: "Your title is likely to be cut off. Shorten it or move the key words to the start." });
  else if (r.tLen < 30) tips.push({ t: "Your title is quite short. You may have room to add a clear benefit or your brand name." });
  else tips.push({ t: "Title length looks good.", ok: true });
  if (!desc.trim()) tips.push({ t: "Add a meta description. Google may still choose its own text, but this gives it a good option." });
  else if (r.dFit.cut) tips.push({ t: "Your description may be trimmed. Put the most useful point in the first sentence." });
  else if (r.dLen < 70) tips.push({ t: "Your description is short. Add a detail that helps searchers pick your page." });
  else tips.push({ t: "Description length looks good.", ok: true });

  return (
    <div className="tl-tool card">
      <label>
        <span>Page title <small>{r.tLen} characters</small></span>
        <input value={title} onChange={(e) => { touch(); setTitle(e.target.value); }} />
      </label>
      <label>
        <span>Meta description <small>{r.dLen} characters</small></span>
        <textarea value={desc} style={{ minHeight: 100 }} onChange={(e) => { touch(); setDesc(e.target.value); }} />
      </label>
      <label>
        <span>Page URL</span>
        <input type="url" inputMode="url" value={url} onChange={(e) => { touch(); setUrl(e.target.value); }} spellCheck={false} />
      </label>
      <div className="tl-out" aria-live="polite">
        <h3>Preview</h3>
        <div className="tl-serp" aria-label="Approximate Google result preview">
          <div className="tl-serp-url">
            {host}
            {crumb && <span> › {crumb}</span>}
          </div>
          <div className="tl-serp-title">{r.tFit.shown || "Your page title"}</div>
          <p className="tl-serp-desc">{r.dFit.shown || "Your meta description will appear here."}</p>
        </div>
        <LimitBar label="Title width (px)" used={r.tPx} limit={TITLE_PX} />
        <LimitBar label="Description width (px)" used={r.dPx} limit={DESC_PX} />
        <ul className="tl-warn">
          {tips.map((x) => <li key={x.t} className={x.ok ? "ok" : ""}>{x.t}</li>)}
        </ul>
        <p className="tl-formula" style={{ margin: 0 }}>
          Widths are measured in Arial at 20px for the title and 14px for the description. Google changes its layout often, so treat this as a close guide, not an exact match.
        </p>
      </div>
    </div>
  );
}
