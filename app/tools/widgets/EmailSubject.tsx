"use client";

import { useState } from "react";
import { charCount, useToolUse } from "./shared";

const MOBILE = 40;

const SPAMMY = [
  "free", "100% free", "act now", "urgent", "limited time", "click here", "buy now", "order now", "winner", "you have won",
  "congratulations", "guaranteed", "risk free", "no cost", "cash", "earn money", "make money", "double your", "100% off",
  "cheap", "best price", "lowest price", "offer expires", "once in a lifetime", "miracle", "dear friend", "this is not spam",
];

const EMOJI = /\p{Extended_Pictographic}/gu;

function clip(s: string, n: number) {
  const a = Array.from(s);
  return a.length > n ? a.slice(0, n).join("").trimEnd() + "…" : s;
}

export default function EmailSubject() {
  const touch = useToolUse("email-subject-tester");
  const [subject, setSubject] = useState("Your free marketing CV template is ready 🎯");
  const [pre, setPre] = useState("Plus 3 quick fixes recruiters notice first");
  const s = subject.trim();
  const len = charCount(s);
  const lower = ` ${s.toLowerCase()} ${pre.toLowerCase()} `;
  const flagged = SPAMMY.filter((w) => new RegExp(`(^|[^a-z])${w.replace(/[%]/g, "\\%")}([^a-z]|$)`).test(lower));
  const emojis = (s.match(EMOJI) ?? []).length;
  const excl = (s.match(/!/g) ?? []).length;
  const capsWords = s.split(/\s+/).filter((w) => w.length > 2 && /[A-Z]/.test(w) && w === w.toUpperCase() && /[A-Z]{3,}/.test(w));
  const letters = s.replace(/[^A-Za-z]/g, "");
  const allCaps = letters.length > 6 && letters === letters.toUpperCase();

  const tips: { t: string; ok?: boolean }[] = [];
  if (!s) tips.push({ t: "Add a subject line to see tips." });
  else {
    if (len > MOBILE) tips.push({ t: `Your subject is ${len} characters. Many phones show only around ${MOBILE}, so check the key words come first.` });
    else tips.push({ t: "Short enough to show in full on most phones.", ok: true });
    if (len < 10) tips.push({ t: "Very short subjects can be unclear. Make sure people know what the email is about." });
    if (flagged.length) tips.push({ t: `Words some filters watch for: ${flagged.join(", ")}. They are fine in moderation, but consider if each one earns its place.` });
    if (allCaps) tips.push({ t: "The whole subject is in capitals, which can read as shouting and is a common spam signal." });
    else if (capsWords.length) tips.push({ t: `Words in all capitals: ${capsWords.join(", ")}. Use them sparingly.` });
    if (excl > 1) tips.push({ t: `${excl} exclamation marks. One is usually enough, if any.` });
    if (emojis > 2) tips.push({ t: `${emojis} emoji. One relevant emoji can stand out, but several can look cluttered and some show differently across devices.` });
    else if (emojis > 0) tips.push({ t: "Emoji can look different across email apps. Send yourself a test to check.", ok: true });
    if (/^(re|fwd?):/i.test(s)) tips.push({ t: "Starting with Re: or Fwd: when it is not a real reply can feel misleading and hurt trust." });
  }
  if (!pre.trim()) tips.push({ t: "Add a preheader. Without one, inboxes often show the first text in your email instead." });
  else if (pre.trim().toLowerCase() === s.toLowerCase()) tips.push({ t: "Your preheader repeats the subject. Use it to add something new." });

  return (
    <div className="tl-tool card">
      <label>
        <span>Subject line <small>{len} characters</small></span>
        <input value={subject} onChange={(e) => { touch(); setSubject(e.target.value); }} />
      </label>
      <label>
        <span>Preheader <small>preview text, {charCount(pre.trim())} characters</small></span>
        <input value={pre} onChange={(e) => { touch(); setPre(e.target.value); }} />
      </label>
      <div className="tl-out" aria-live="polite">
        <h3>Mobile inbox preview</h3>
        <div className="tl-inbox" aria-label="Approximate mobile inbox preview">
          <small>Your brand · 9:41</small>
          <b>{s ? clip(s, MOBILE) : "Your subject line"}</b>
          <span>{pre.trim() || "Preheader text shows here"}</span>
        </div>
        <p className="tl-formula" style={{ margin: 0 }}>Cut at about {MOBILE} characters. The real cut depends on the email app and screen size.</p>
        <h3>Tips</h3>
        <ul className="tl-warn">
          {tips.map((x) => <li key={x.t} className={x.ok ? "ok" : ""}>{x.t}</li>)}
        </ul>
        <p className="tl-formula" style={{ margin: 0 }}>These are writing tips only. No tool can predict your open rate, which depends on your list, sender reputation and timing.</p>
      </div>
    </div>
  );
}
