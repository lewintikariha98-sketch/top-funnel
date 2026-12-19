"use client";

import { useState } from "react";
import { LimitBar, charCount, fmtNum, useToolUse } from "./shared";

const LIMITS = [
  { name: "X (standard account)", limit: 280 },
  { name: "LinkedIn post", limit: 3000 },
  { name: "Instagram caption", limit: 2200 },
  { name: "YouTube title", limit: 100 },
  { name: "Threads", limit: 500 },
];

/** Rough points where apps fold long posts behind "see more". These vary by device. */
const FOLDS = [
  { name: "LinkedIn", chars: 210, lines: 3 },
  { name: "Instagram", chars: 125, lines: 2 },
];

function fold(text: string, chars: number, lines: number) {
  const byLines = Array.from(text.split("\n").slice(0, lines).join("\n"));
  const shown = byLines.slice(0, chars).join("").trimEnd();
  return { shown, hidden: shown !== text.trimEnd() };
}

const SAMPLE = `Landed my first marketing internship 🎉

Three things that actually helped:
1. A one-page CV with numbers, not adjectives
2. A tiny portfolio of 3 real campaign ideas
3. Following up politely after every interview

If you are applying this month, save this post.

#marketing #internship #fresher #careers #marketing`;

export default function SocialPostChecker() {
  const touch = useToolUse("social-post-checker");
  const [text, setText] = useState(SAMPLE);
  const len = charCount(text);
  const tags = text.match(/#[\p{L}\p{N}_]+/gu) ?? [];
  const unique = new Set(tags.map((t) => t.toLowerCase()));
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="tl-tool card">
      <label>
        <span>Your post</span>
        <textarea value={text} style={{ minHeight: 200 }} onChange={(e) => { touch(); setText(e.target.value); }} />
      </label>
      <div className="tl-out" aria-live="polite">
        <h3>Length by platform</h3>
        <dl className="tl-metrics">
          <div className="tl-metric"><dt>Characters</dt><dd>{fmtNum(len)}</dd></div>
          <div className="tl-metric"><dt>Words</dt><dd>{fmtNum(words)}</dd></div>
          <div className="tl-metric"><dt>Hashtags</dt><dd>{tags.length}</dd>{tags.length !== unique.size && <small>{tags.length - unique.size} repeated</small>}</div>
        </dl>
        {LIMITS.map((l) => <LimitBar key={l.name} label={l.name} used={len} limit={l.limit} />)}
        <LimitBar label="Instagram hashtags" used={tags.length} limit={30} />
        <ul className="tl-warn">
          {len === 0 && <li className="info">Start typing to see counts.</li>}
          {tags.length > 30 && <li>Instagram allows up to 30 hashtags. Remove {tags.length - 30} before posting.</li>}
          {tags.length !== unique.size && <li>Some hashtags appear more than once. Repeats do not add anything.</li>}
          {len > 280 && <li className="info">Too long for a standard X post. You could split it into a thread.</li>}
          {len > 100 && <li className="info">Over 100 characters, so this would not fit as a YouTube title.</li>}
        </ul>
      </div>
      {len > 0 && (
        <div className="tl-out">
          <h3>Where see more might appear</h3>
          <p className="tl-formula" style={{ margin: 0 }}>Approximate. The real cut depends on the app, the device and screen width.</p>
          {FOLDS.map((f) => {
            const r = fold(text, f.chars, f.lines);
            return (
              <div key={f.name} style={{ display: "grid", gap: 6 }}>
                <b style={{ fontSize: 14 }}>{f.name} <span className="muted">(about {f.lines} lines or {f.chars} characters)</span></b>
                <div className="tl-preview">
                  {r.shown}
                  {r.hidden && <mark> ...see more</mark>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
