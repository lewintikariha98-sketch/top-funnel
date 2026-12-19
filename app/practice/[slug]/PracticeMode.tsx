"use client";

import { useEffect, useId, useRef, useState } from "react";
import { track } from "@/lib/track";

type Props = {
  slug: string;
  minutes: number;
  hints: string[];
  lookFor: string[];
  outline: { h: string; points: string[] }[];
};

const MIN_CHARS = 120;
const fmt = (s: number) => {
  const a = Math.abs(s);
  return `${s < 0 ? "+" : ""}${Math.floor(a / 60)}:${String(a % 60).padStart(2, "0")}`;
};

export default function PracticeMode({ slug, minutes, hints, lookFor, outline }: Props) {
  const key = `tf-practice-${slug}`;
  const id = useId();
  const total = minutes * 60;
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);
  const [text, setText] = useState("");
  const [saved, setSaved] = useState<"idle" | "saved">("idle");
  const [hintCount, setHintCount] = useState(0);
  const [showOutline, setShowOutline] = useState(false);
  const [checks, setChecks] = useState<boolean[]>(() => lookFor.map(() => false));
  const loaded = useRef(false);

  // Load saved notes once.
  useEffect(() => {
    try {
      const v = localStorage.getItem(key);
      if (v) setText(v);
    } catch { /* storage can be blocked */ }
    loaded.current = true;
  }, [key]);

  // Save notes shortly after typing stops.
  useEffect(() => {
    if (!loaded.current) return;
    const t = setTimeout(() => {
      try {
        if (text) localStorage.setItem(key, text);
        else localStorage.removeItem(key);
        setSaved("saved");
      } catch { /* ignore */ }
    }, 500);
    return () => clearTimeout(t);
  }, [text, key]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  const start = () => {
    if (!started) {
      setStarted(true);
      track("practice_start", { case: slug });
    }
    setRunning(true);
  };
  const reset = () => {
    setRunning(false);
    setLeft(total);
  };
  const reveal = () => {
    setShowOutline(true);
    track("practice_reveal", { case: slug });
  };

  const attempted = text.trim().length >= MIN_CHARS || left <= 0;
  const done = checks.filter(Boolean).length;

  return (
    <section className="lr-pm" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>Practice mode</h2>

      <div className="row" style={{ justifyContent: "space-between" }}>
        <div>
          <div className={`lr-timer${left < 0 ? " over" : ""}`} role="timer" aria-label="Time left">
            {fmt(left)}
          </div>
          <span className="muted">{left < 0 ? "Over time. Wrap up your answer." : `${minutes} minutes to answer`}</span>
        </div>
        <div className="row">
          {running ? (
            <button type="button" className="btn soft" onClick={() => setRunning(false)}>Pause</button>
          ) : (
            <button type="button" className="btn" onClick={start}>{started ? "Resume" : "Start timer"}</button>
          )}
          <button type="button" className="btn soft" onClick={reset} disabled={left === total}>Reset</button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
        {left === 0 ? "Time is up." : ""}
      </p>

      <label htmlFor={`${id}-a`}>
        Your answer
        <small>Write bullet points, like you would in the room. Saved in this browser only.</small>
        <textarea
          id={`${id}-a`}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setSaved("idle");
            if (!started && e.target.value.length > 0) start();
          }}
          rows={10}
          placeholder={"Audience:\nObjective:\nPlan:\nMetrics:"}
        />
      </label>
      <span className="lr-save" aria-live="polite">{saved === "saved" && text ? "Saved on this device" : "\u00a0"}</span>

      <div>
        <h3 style={{ margin: "0 0 8px", fontSize: 17 }}>Hints</h3>
        {hintCount > 0 && (
          <ol className="lr-hints">
            {hints.slice(0, hintCount).map((h) => <li key={h} className="lr-hint">{h}</li>)}
          </ol>
        )}
        <div className="row" style={{ marginTop: hintCount ? 10 : 0 }}>
          <button
            type="button"
            className="btn soft sm"
            onClick={() => setHintCount((n) => Math.min(n + 1, hints.length))}
            disabled={hintCount >= hints.length}
          >
            {hintCount >= hints.length ? "No more hints" : `Show hint ${hintCount + 1} of ${hints.length}`}
          </button>
        </div>
      </div>

      <div>
        <h3 style={{ margin: "0 0 8px", fontSize: 17 }}>Sample outline</h3>
        {showOutline ? (
          <div className="lr-outline">
            {outline.map((o) => (
              <div key={o.h}>
                <h4 style={{ margin: "0 0 4px", fontSize: 15.5 }}>{o.h}</h4>
                <ul className="lr-list">{o.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
            <p className="muted" style={{ margin: 0 }}>This is one good structure, not the only right answer.</p>
          </div>
        ) : (
          <>
            <p className="muted" style={{ marginTop: 0 }}>
              {attempted
                ? "Nice work. Compare your answer with one way to structure it."
                : `Have a go first. This unlocks once you have written a few lines (${MIN_CHARS}+ characters) or the timer runs out.`}
            </p>
            <button type="button" className="btn sm" onClick={reveal} disabled={!attempted}>Reveal sample outline</button>
          </>
        )}
      </div>

      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontWeight: 700, fontSize: 17, marginBottom: 8 }}>Self-check: what interviewers look for</legend>
        <ul className="lr-checks">
          {lookFor.map((l, i) => (
            <li key={l}>
              <label>
                <input
                  type="checkbox"
                  checked={checks[i]}
                  onChange={(e) => setChecks((c) => c.map((v, j) => (j === i ? e.target.checked : v)))}
                />
                <span>{l}</span>
              </label>
            </li>
          ))}
        </ul>
        <p className="muted" aria-live="polite" style={{ marginBottom: 0 }}>
          {done} of {lookFor.length} covered{done === lookFor.length ? ". Ready for the real thing." : ""}
        </p>
      </fieldset>
    </section>
  );
}
