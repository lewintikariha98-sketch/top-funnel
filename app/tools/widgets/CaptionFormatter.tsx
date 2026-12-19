"use client";

import { useMemo, useState } from "react";
import { CopyButton, charCount, fmtNum, useToolUse } from "./shared";

const TAG = /#[\p{L}\p{N}_]+/gu;

const SAMPLE = `Your first marketing job does not need a perfect CV.
#marketing #fresher


It needs proof you can think like a marketer. #careers
Start with one small project this week.  #Marketing #portfolio



#internship #careers`;

type Opts = { move: boolean; dedupe: boolean; lower: boolean; blank: boolean; dots: boolean };

function format(text: string, o: Opts) {
  const all: string[] = text.match(TAG) ?? [];
  let body = text;
  let tags: string[] = all;
  if (o.move) body = body.replace(TAG, "");
  if (o.dedupe) {
    const seen = new Set<string>();
    tags = all.filter((t) => {
      const k = t.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    if (!o.move) {
      const seenB = new Set<string>();
      body = body.replace(TAG, (t) => {
        const k = t.toLowerCase();
        if (seenB.has(k)) return "";
        seenB.add(k);
        return t;
      });
    }
  }
  if (o.lower) {
    tags = tags.map((t) => t.toLowerCase());
    if (!o.move) body = body.replace(TAG, (t) => t.toLowerCase());
  }
  let lines = body.split(/\r?\n/).map((l) => l.replace(/[ \t]+/g, " ").trim());
  if (o.blank) {
    const out: string[] = [];
    for (const l of lines) if (l || (out.length && out[out.length - 1] !== "")) out.push(l);
    lines = out;
  }
  let main = lines.join("\n").trim();
  if (o.move && tags.length) main = `${main}${main ? "\n" + (o.dots ? ".\n.\n.\n" : "\n") : ""}${tags.join(" ")}`;
  const finalTags = main.match(TAG) ?? [];
  return { out: main, removed: all.length - finalTags.length, count: finalTags.length };
}

export default function CaptionFormatter() {
  const touch = useToolUse("hashtag-and-caption-formatter");
  const [text, setText] = useState(SAMPLE);
  const [o, setO] = useState<Opts>({ move: true, dedupe: true, lower: true, blank: true, dots: false });
  const r = useMemo(() => format(text, o), [text, o]);
  const toggle = (k: keyof Opts) => () => { touch(); setO((p) => ({ ...p, [k]: !p[k] })); };

  const OPTS: { k: keyof Opts; label: string }[] = [
    { k: "move", label: "Move hashtags to the end" },
    { k: "dedupe", label: "Remove duplicate hashtags" },
    { k: "lower", label: "Make hashtags lowercase" },
    { k: "blank", label: "Collapse extra blank lines and spaces" },
    { k: "dots", label: "Add a dot spacer before hashtags" },
  ];

  return (
    <div className="tl-tool card">
      <label>
        <span>Your caption</span>
        <textarea value={text} style={{ minHeight: 200 }} onChange={(e) => { touch(); setText(e.target.value); }} />
      </label>
      <fieldset style={{ border: 0, padding: 0, margin: 0, display: "grid", gap: 10 }}>
        <legend className="muted" style={{ marginBottom: 8 }}>Options</legend>
        {OPTS.map((x) => (
          <label className="check" key={x.k}>
            <input type="checkbox" checked={o[x.k]} disabled={x.k === "dots" && !o.move} onChange={toggle(x.k)} />
            {x.label}
          </label>
        ))}
      </fieldset>
      <div className="tl-out" aria-live="polite">
        <h3>Cleaned caption</h3>
        <dl className="tl-metrics">
          <div className="tl-metric"><dt>Hashtags</dt><dd>{r.count}</dd>{r.count > 30 && <small>Instagram allows 30</small>}</div>
          <div className="tl-metric"><dt>Duplicates removed</dt><dd>{r.removed}</dd></div>
          <div className="tl-metric"><dt>Characters</dt><dd>{fmtNum(charCount(r.out))}</dd>{charCount(r.out) > 2200 && <small>Over Instagram&apos;s 2,200 limit</small>}</div>
        </dl>
        <div className="tl-preview">{r.out || <span className="muted">Paste a caption to clean it up.</span>}</div>
        <div className="row">
          <CopyButton text={r.out} label="Copy caption" />
          <button type="button" className="btn soft sm" disabled={!r.out || r.out === text} onClick={() => { touch(); setText(r.out); }}>Replace my text with this</button>
        </div>
      </div>
    </div>
  );
}
