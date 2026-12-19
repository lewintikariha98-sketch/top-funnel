"use client";

import { useMemo, useState } from "react";
import { CopyButton, Field, useToolUse } from "./shared";

type Vals = { url: string; source: string; medium: string; campaign: string; term: string; content: string };

const PRESETS: { name: string; source: string; medium: string }[] = [
  { name: "Instagram post", source: "instagram", medium: "social" },
  { name: "Instagram ad", source: "instagram", medium: "paid_social" },
  { name: "Facebook ad", source: "facebook", medium: "paid_social" },
  { name: "LinkedIn post", source: "linkedin", medium: "social" },
  { name: "YouTube", source: "youtube", medium: "video" },
  { name: "WhatsApp", source: "whatsapp", medium: "messaging" },
  { name: "Newsletter", source: "newsletter", medium: "email" },
  { name: "Google Ads", source: "google", medium: "cpc" },
];

const FIELDS: { key: keyof Vals; label: string; hint: string; placeholder: string }[] = [
  { key: "source", label: "Source", hint: "required, where the click comes from", placeholder: "instagram" },
  { key: "medium", label: "Medium", hint: "required, the type of channel", placeholder: "social" },
  { key: "campaign", label: "Campaign", hint: "required, the campaign name", placeholder: "diwali_sale_2026" },
  { key: "term", label: "Term", hint: "optional, paid keyword", placeholder: "running shoes" },
  { key: "content", label: "Content", hint: "optional, tells ads or links apart", placeholder: "story_video_1" },
];

function build(v: Vals): { link: string; error: string; warnings: string[] } {
  const warnings: string[] = [];
  const raw = v.url.trim();
  if (!raw) return { link: "", error: "Add the page URL you want people to land on.", warnings };
  let u: URL;
  try {
    u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".")) throw new Error();
  } catch {
    return { link: "", error: "That does not look like a full web address. Try something like https://example.com/page.", warnings };
  }
  if (!/^https?:\/\//i.test(raw)) warnings.push("Added https:// to the start of your link.");
  const missing = (["source", "medium", "campaign"] as const).filter((k) => !v[k].trim());
  if (missing.length) return { link: "", error: `Fill in ${missing.join(", ")} to build the link.`, warnings };
  for (const f of FIELDS) {
    const val = v[f.key].trim();
    if (!val) continue;
    if (/[A-Z]/.test(val)) warnings.push(`${f.label} has capital letters. Analytics treats "${val}" and "${val.toLowerCase()}" as different values, so lowercase is safer.`);
    if (/\s/.test(val)) warnings.push(`${f.label} has spaces. They become %20 in the link. Use _ or - instead.`);
    u.searchParams.set(`utm_${f.key}`, val);
  }
  for (const k of ["source", "medium", "campaign", "term", "content"]) if (!v[k as keyof Vals].trim()) u.searchParams.delete(`utm_${k}`);
  if (u.hash) warnings.push("Your link has a # part. UTM tags have been placed before it, which is correct.");
  return { link: u.toString(), error: "", warnings };
}

export default function UtmBuilder() {
  const touch = useToolUse("utm-builder");
  const [v, setV] = useState<Vals>({
    url: "https://example.com/summer-course",
    source: "instagram",
    medium: "social",
    campaign: "summer_course_launch",
    term: "",
    content: "",
  });
  const set = (k: keyof Vals) => (val: string) => {
    touch();
    setV((p) => ({ ...p, [k]: val }));
  };
  const res = useMemo(() => build(v), [v]);
  const fix = () => {
    touch();
    setV((p) => {
      const n = { ...p };
      for (const f of FIELDS) n[f.key] = p[f.key].trim().toLowerCase().replace(/\s+/g, "_");
      return n;
    });
  };
  const hasStyleIssue = FIELDS.some((f) => /[A-Z]|\s/.test(v[f.key].trim()));

  return (
    <div className="tl-tool card">
      <Field label="Page URL" hint="where people should land" value={v.url} onChange={set("url")} placeholder="https://example.com/page" inputMode="url" type="url" />
      <div>
        <p className="muted" style={{ margin: "0 0 8px" }} id="utm-presets">Quick presets for source and medium</p>
        <div className="tl-chips" role="group" aria-labelledby="utm-presets">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              type="button"
              className="tl-chip"
              aria-pressed={v.source === p.source && v.medium === p.medium}
              onClick={() => {
                touch();
                setV((x) => ({ ...x, source: p.source, medium: p.medium }));
              }}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>
      <div className="tl-fields c2">
        {FIELDS.map((f) => (
          <Field key={f.key} label={f.label} hint={f.hint} value={v[f.key]} onChange={set(f.key)} placeholder={f.placeholder} inputMode="text" />
        ))}
      </div>
      <div className="tl-out" aria-live="polite">
        <h3>Your tagged link</h3>
        {res.error ? (
          <p className="note err" style={{ margin: 0 }}>{res.error}</p>
        ) : (
          <>
            <div className="tl-result">{res.link}</div>
            <div className="row">
              <CopyButton text={res.link} label="Copy link" />
              {hasStyleIssue && (
                <button type="button" className="btn soft sm" onClick={fix}>Make lowercase, swap spaces for _</button>
              )}
            </div>
          </>
        )}
        {res.warnings.length > 0 && (
          <ul className="tl-warn">
            {res.warnings.map((w) => <li key={w}>{w}</li>)}
          </ul>
        )}
        {!res.error && res.warnings.length === 0 && (
          <ul className="tl-warn"><li className="ok">Looks tidy. All values are lowercase with no spaces.</li></ul>
        )}
      </div>
    </div>
  );
}
