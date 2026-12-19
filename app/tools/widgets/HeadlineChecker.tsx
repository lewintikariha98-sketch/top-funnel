"use client";

import { useState } from "react";
import { charCount, useToolUse } from "./shared";

const VAGUE = [
  "amazing", "awesome", "incredible", "unbelievable", "ultimate", "best", "great", "good", "nice", "interesting",
  "things", "stuff", "very", "really", "various", "some", "many", "lots", "everything", "anything", "simply", "just",
];
const VAGUE_SET = new Set(VAGUE);
const YOU = /\b(you|your|you're|youre|yours|yourself)\b/i;
const NUMBER_START = /^\s*(\d|₹|\$|one|two|three|four|five|six|seven|eight|nine|ten)\b/i;

type Check = { label: string; value: string };

function analyse(raw: string) {
  const h = raw.trim().replace(/\s+/g, " ");
  const words = h ? h.split(" ").filter((w) => /[\p{L}\p{N}]/u.test(w)) : [];
  const clean = words.map((w) => w.replace(/[^\p{L}\p{N}'’]/gu, ""));
  const vague = Array.from(new Set(clean.map((w) => w.toLowerCase()).filter((w) => VAGUE_SET.has(w))));
  const caps = Array.from(new Set(clean.filter((w) => w.length >= 4 && /^[A-Z]+$/.test(w))));
  const startsNum = NUMBER_START.test(h) || /^\s*\d/.test(h);
  const question = /\?\s*$/.test(h) || /^(how|why|what|which|who|when|where|is|are|can|should|do|does)\b/i.test(h);
  const you = YOU.test(h);
  const len = charCount(h);

  const checks: Check[] = [
    { label: "Characters", value: String(len) },
    { label: "Words", value: String(words.length) },
    { label: "Starts with a number", value: startsNum ? "Yes" : "No" },
    { label: "Reads as a question", value: question ? "Yes" : "No" },
    { label: "Speaks to the reader (you, your)", value: you ? "Yes" : "No" },
    { label: "Vague words", value: vague.length ? vague.join(", ") : "None found" },
    { label: "All caps words", value: caps.length ? caps.join(", ") : "None found" },
  ];

  const tips: { t: string; ok?: boolean }[] = [];
  if (!h) return { h, checks, tips };
  if (words.length < 4) tips.push({ t: "This is very short. Check it still says what the reader gets." });
  if (len > 70) tips.push({ t: "This is long for a headline. Search results, feeds and phone screens may cut it off, so put the key words first." });
  if (vague.length) tips.push({ t: `Swap ${vague.length === 1 ? "the vague word" : "vague words"} (${vague.join(", ")}) for something specific: a number, a result, a time frame or a name.` });
  if (caps.length) tips.push({ t: "All caps words can read as shouting. Short acronyms like SEO or MBA are fine." });
  if (!you && !question) tips.push({ t: "Try a version that speaks to the reader directly, with you or your, and see which feels clearer." });
  if (!startsNum) tips.push({ t: "If the content has a list or a real figure, leading with the number can set clear expectations." });
  if (/!{2,}|\?{2,}/.test(h)) tips.push({ t: "Repeated ! or ? marks tend to look like clickbait. One is enough." });
  if (!tips.length) tips.push({ t: "Nothing obvious to fix. Test it against another version with your audience.", ok: true });
  return { h, checks, tips };
}

function Panel({ label, value, onChange, id }: { label: string; value: string; onChange: (v: string) => void; id: string }) {
  const r = analyse(value);
  return (
    <section className="tl-rowcard" aria-labelledby={id}>
      <label>
        <span id={id}>{label}</span>
        <textarea value={value} style={{ minHeight: 80 }} onChange={(e) => onChange(e.target.value)} />
      </label>
      <div aria-live="polite" style={{ display: "grid", gap: 10 }}>
        {!r.h ? (
          <p className="muted" style={{ margin: 0 }}>Type a headline or hook to check it.</p>
        ) : (
          <>
            <ul className="tl-check">
              {r.checks.map((c) => <li key={c.label}><span>{c.label}</span><b>{c.value}</b></li>)}
            </ul>
            <ul className="tl-warn">
              {r.tips.map((t) => <li key={t.t} className={t.ok ? "ok" : ""}>{t.t}</li>)}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}

export default function HeadlineChecker() {
  const touch = useToolUse("headline-hook-checker");
  const [a, setA] = useState("10 amazing things every marketing intern should know");
  const [b, setB] = useState("7 skills marketing interns use every week, and how you can learn them");
  const [compare, setCompare] = useState(true);

  return (
    <div className="tl-tool card">
      <div className="tl-chips" role="group" aria-label="Mode">
        <button type="button" className="tl-chip" aria-pressed={!compare} onClick={() => { touch(); setCompare(false); }}>Check one headline</button>
        <button type="button" className="tl-chip" aria-pressed={compare} onClick={() => { touch(); setCompare(true); }}>Compare two</button>
      </div>
      <div className={`tl-compare${compare ? " two" : ""}`}>
        <Panel id="hl-a" label={compare ? "Headline A" : "Headline or hook"} value={a} onChange={(x) => { touch(); setA(x); }} />
        {compare && <Panel id="hl-b" label="Headline B" value={b} onChange={(x) => { touch(); setB(x); }} />}
      </div>
      <p className="tl-formula" style={{ margin: 0 }}>
        These checks point out things worth a second look. They do not predict clicks or views. The only way to know which headline works better is to test both with your real audience.
      </p>
    </div>
  );
}
