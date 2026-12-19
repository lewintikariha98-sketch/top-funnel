"use client";

import { useMemo, useState } from "react";
import { charCount, fmtNum, useToolUse } from "./shared";

const WPM = 200;
const LONG = 25;

const SAMPLE = `Most students think marketing starts with a big idea. It usually starts with a small question: who is this for, and what do they need right now?

Before you write a single post, talk to five people who might buy. Ask what they tried before, what annoyed them and what made them finally pay for something similar, because their exact words often make better headlines than anything you could invent at your desk late at night.

Then write. Keep sentences short. Cut words that do not earn their place.`;

const wordsIn = (s: string) => s.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? [];

/** Rough English syllable count. Good enough for a readability estimate, not a dictionary. */
function syllables(word: string): number {
  let w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 1;
  if (w.length <= 3) return 1;
  w = w.replace(/(?:[^laeiouy]es|[^laeiouy]ed|[^laeiouy]e)$/, "").replace(/^y/, "");
  const m = w.match(/[aeiouy]{1,2}/g);
  return Math.max(1, m ? m.length : 1);
}

function band(score: number): string {
  if (score >= 90) return "Very easy to read";
  if (score >= 80) return "Easy to read";
  if (score >= 70) return "Fairly easy to read";
  if (score >= 60) return "Plain English";
  if (score >= 50) return "Fairly hard to read";
  if (score >= 30) return "Hard to read";
  return "Very hard to read";
}

function analyse(text: string) {
  const t = text.trim();
  const words = wordsIn(t);
  const paragraphs = t ? t.split(/\n\s*\n/).filter((p) => p.trim()).length : 0;
  // Each line break ends a sentence too, so lists and captions are counted sensibly.
  const sentences = t
    .split(/\n+/)
    .flatMap((line) => line.match(/[^.!?]+[.!?]+["'’”)\]]*|[^.!?]+$/g) ?? [])
    .map((s) => s.trim())
    .filter((s) => wordsIn(s).length > 0);
  const syl = words.reduce((a, w) => a + syllables(w), 0);
  const flesch = words.length && sentences.length ? 206.835 - 1.015 * (words.length / sentences.length) - 84.6 * (syl / words.length) : NaN;
  const longest = sentences
    .map((s) => ({ s, n: wordsIn(s).length }))
    .sort((a, b) => b.n - a.n)
    .slice(0, 3);
  return {
    words: words.length,
    chars: charCount(t),
    charsNoSpace: charCount(t.replace(/\s/g, "")),
    sentences: sentences.length,
    paragraphs,
    minutes: words.length / WPM,
    avgSentence: sentences.length ? words.length / sentences.length : NaN,
    flesch,
    longest,
  };
}

function readTime(min: number) {
  if (min <= 0) return "0 min";
  if (min < 1) return `${Math.max(1, Math.round(min * 60))} sec`;
  return `${fmtNum(Math.round(min))} min`;
}

export default function WordCounter() {
  const touch = useToolUse("word-counter-readability");
  const [text, setText] = useState(SAMPLE);
  const r = useMemo(() => analyse(text), [text]);
  const score = Number.isFinite(r.flesch) ? Math.max(0, Math.min(100, r.flesch)) : NaN;

  return (
    <div className="tl-tool card">
      <label>
        <span>Your text <small>paste anything in English</small></span>
        <textarea value={text} style={{ minHeight: 220 }} onChange={(e) => { touch(); setText(e.target.value); }} />
      </label>
      <div className="row">
        <button type="button" className="btn soft sm" onClick={() => { touch(); setText(""); }} disabled={!text}>Clear text</button>
      </div>

      <div className="tl-out" aria-live="polite">
        <h3>Counts</h3>
        {!r.words ? (
          <p className="muted" style={{ margin: 0 }}>Paste or type some text to see counts and a readability score.</p>
        ) : (
          <>
            <dl className="tl-metrics">
              <div className="tl-metric"><dt>Words</dt><dd>{fmtNum(r.words)}</dd></div>
              <div className="tl-metric"><dt>Characters</dt><dd>{fmtNum(r.chars)}</dd><small>{fmtNum(r.charsNoSpace)} without spaces</small></div>
              <div className="tl-metric"><dt>Sentences</dt><dd>{fmtNum(r.sentences)}</dd><small>average {fmtNum(r.avgSentence, 1)} words</small></div>
              <div className="tl-metric"><dt>Paragraphs</dt><dd>{fmtNum(r.paragraphs)}</dd></div>
              <div className="tl-metric"><dt>Reading time</dt><dd>{readTime(r.minutes)}</dd><small>estimate at about {WPM} words a minute</small></div>
              <div className="tl-metric"><dt>Flesch reading ease</dt><dd>{fmtNum(score)}</dd><small>{Number.isFinite(score) ? band(score) : "Needs at least one sentence"}</small></div>
            </dl>
            <div>
              <h3 style={{ marginBottom: 8 }}>Longest sentences</h3>
              <ol className="tl-steps" style={{ fontSize: 15 }}>
                {r.longest.map((l, i) => (
                  <li key={i}>
                    {l.n > LONG ? <mark className="tl-hl">{l.s}</mark> : l.s}{" "}
                    <small className="muted">({fmtNum(l.n)} words{l.n > LONG ? ", worth splitting" : ""})</small>
                  </li>
                ))}
              </ol>
            </div>
          </>
        )}
        <p className="tl-formula" style={{ margin: 0 }}>
          Flesch reading ease = 206.835 − 1.015 × (words ÷ sentences) − 84.6 × (syllables ÷ words). Scores run roughly from 0 to 100, and higher means easier. Syllables are estimated with a simple rule, so the score is a guide, and it only works for English. Sentences over {LONG} words are highlighted.
        </p>
      </div>
    </div>
  );
}
