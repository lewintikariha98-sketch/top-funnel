"use client";

import { useState } from "react";
import { Field, fmtNum, fmtPct, num, ok, useToolUse } from "./shared";

type Mode = "scores" | "groups";

const START_SCORES = ["2", "1", "1", "3", "4", "6", "9", "18", "24", "31", "21"];

const n0 = (s: string) => (ok(num(s)) ? num(s) : 0);

export default function NpsCalculator() {
  const touch = useToolUse("nps-calculator");
  const [mode, setMode] = useState<Mode>("scores");
  const [scores, setScores] = useState<string[]>(START_SCORES);
  const [g, setG] = useState({ promoters: "52", passives: "42", detractors: "26" });

  let pro: number, pas: number, det: number;
  let negative = false;
  if (mode === "scores") {
    const c = scores.map(n0);
    negative = c.some((x) => x < 0);
    det = c.slice(0, 7).reduce((a, b) => a + b, 0);
    pas = c[7] + c[8];
    pro = c[9] + c[10];
  } else {
    pro = n0(g.promoters);
    pas = n0(g.passives);
    det = n0(g.detractors);
    negative = [pro, pas, det].some((x) => x < 0);
  }
  const total = pro + pas + det;
  const pPro = total ? (pro / total) * 100 : NaN;
  const pPas = total ? (pas / total) * 100 : NaN;
  const pDet = total ? (det / total) * 100 : NaN;
  const nps = pPro - pDet;

  const groups = [
    { name: "Promoters (9 to 10)", n: pro, p: pPro, c: "var(--ok)" },
    { name: "Passives (7 to 8)", n: pas, p: pPas, c: "#b9b5ab" },
    { name: "Detractors (0 to 6)", n: det, p: pDet, c: "var(--bad)" },
  ];

  return (
    <div className="tl-tool card">
      <div className="tl-chips" role="group" aria-label="How to enter responses">
        <button type="button" className="tl-chip" aria-pressed={mode === "scores"} onClick={() => { touch(); setMode("scores"); }}>Count for each score</button>
        <button type="button" className="tl-chip" aria-pressed={mode === "groups"} onClick={() => { touch(); setMode("groups"); }}>Group totals</button>
      </div>
      {mode === "scores" ? (
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 8 }}>How many people gave each score</legend>
          <div className="tl-scores">
            {scores.map((s, i) => (
              <label key={i}>
                <span>Score {i}</span>
                <input
                  inputMode="numeric"
                  autoComplete="off"
                  value={s}
                  onChange={(e) => { touch(); const val = e.target.value; setScores((p) => p.map((x, j) => (j === i ? val : x))); }}
                />
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <div className="tl-fields c3">
          <Field label="Promoters" hint="scored 9 or 10" value={g.promoters} onChange={(x) => { touch(); setG((p) => ({ ...p, promoters: x })); }} inputMode="numeric" />
          <Field label="Passives" hint="scored 7 or 8" value={g.passives} onChange={(x) => { touch(); setG((p) => ({ ...p, passives: x })); }} inputMode="numeric" />
          <Field label="Detractors" hint="scored 0 to 6" value={g.detractors} onChange={(x) => { touch(); setG((p) => ({ ...p, detractors: x })); }} inputMode="numeric" />
        </div>
      )}

      <div className="tl-out" aria-live="polite">
        <h3>Your Net Promoter Score</h3>
        {negative ? (
          <p className="note err" style={{ margin: 0 }}>Counts cannot be negative. Check your inputs.</p>
        ) : !total ? (
          <p className="note err" style={{ margin: 0 }}>Add at least one response to work out NPS.</p>
        ) : (
          <>
            <div className="tl-big">{nps > 0 ? "+" : ""}{fmtNum(nps, 1)}</div>
            <p className="muted" style={{ margin: 0 }}>From {fmtNum(total)} {total === 1 ? "response" : "responses"}, on a scale from −100 to +100.</p>
            <div className="tl-stack" aria-hidden="true">
              {groups.map((x) => <i key={x.name} style={{ width: `${x.p}%`, background: x.c }} />)}
            </div>
            <ul className="tl-legend">
              {groups.map((x) => (
                <li key={x.name} style={{ ["--c" as string]: x.c }}>
                  {x.name}: {fmtNum(x.n)} ({fmtPct(x.p, 1)})
                </li>
              ))}
            </ul>
            {total < 30 && (
              <ul className="tl-warn"><li>With only {fmtNum(total)} responses, a few people changing their answer can move the score a lot. Treat it as a rough read.</li></ul>
            )}
          </>
        )}
        <p className="tl-formula" style={{ margin: 0 }}>
          NPS = % promoters − % detractors. Passives count towards the total but not the score. What counts as a good score varies by channel, industry and audience, so track your own score over time with the same survey.
        </p>
      </div>
    </div>
  );
}
