"use client";

import { useState } from "react";
import { CopyButton, Field, fmtMoney, fmtNum, fmtPct, num, ok, useToolUse } from "./shared";

const CHANNELS = ["Meta ads", "Google Search", "YouTube", "LinkedIn ads", "Influencers", "Email", "WhatsApp", "SEO and blog", "Events and offline", "Affiliates"];

const GOALS: { name: string; watch: string }[] = [
  { name: "Awareness", watch: "reach, frequency and cost per thousand impressions (CPM)" },
  { name: "Website traffic", watch: "clicks, cost per click (CPC) and time on site" },
  { name: "Leads and sign-ups", watch: "cost per lead and how many leads turn into customers" },
  { name: "Sales", watch: "cost per acquisition (CPA) and return on ad spend (ROAS)" },
  { name: "App installs", watch: "cost per install and how many installs become active users" },
];

/** Even split in whole percentages that always adds up to exactly 100. */
function evenSplit(list: string[]): Record<string, string> {
  const out: Record<string, string> = {};
  if (!list.length) return out;
  const base = Math.floor(100 / list.length);
  let extra = 100 - base * list.length;
  for (const c of list) {
    out[c] = String(base + (extra > 0 ? 1 : 0));
    if (extra > 0) extra--;
  }
  return out;
}

const START = ["Meta ads", "Google Search", "Influencers", "Email"];

export default function BudgetPlanner() {
  const touch = useToolUse("marketing-budget-planner");
  const [budget, setBudget] = useState("200000");
  const [weeks, setWeeks] = useState("8");
  const [reserve, setReserve] = useState("10");
  const [goal, setGoal] = useState(GOALS[3].name);
  const [picked, setPicked] = useState<string[]>(START);
  const [split, setSplit] = useState<Record<string, string>>(evenSplit(START));

  const toggle = (c: string) => {
    touch();
    const next = picked.includes(c) ? picked.filter((x) => x !== c) : [...picked, c];
    setPicked(next);
    setSplit(evenSplit(next));
  };

  const total = num(budget);
  const w = num(weeks);
  const r = ok(num(reserve)) ? num(reserve) : 0;
  let error = "";
  if (!ok(total) || total <= 0) error = "Enter a total budget above zero.";
  else if (r < 0 || r >= 100) error = "Test reserve needs to be between 0% and 99%.";
  else if (!picked.length) error = "Pick at least one channel.";

  const reserveAmt = ok(total) ? total * (r / 100) : NaN;
  const working = ok(total) ? total - reserveAmt : NaN;
  const pcts = picked.map((c) => (ok(num(split[c] ?? "")) ? num(split[c]) : 0));
  const pctSum = pcts.reduce((a, b) => a + b, 0);
  const anyNeg = pcts.some((p) => p < 0);
  const weekly = (amt: number) => (ok(w) && w > 0 ? amt / w : NaN);

  const lines = picked.map((c, i) => ({ c, pct: pcts[i], amt: working * (pcts[i] / 100) }));
  const goalInfo = GOALS.find((g) => g.name === goal) ?? GOALS[0];

  const header = ["Channel", "Share of working budget", "Amount (₹)", "Per week (₹)"];
  const tsv = [
    header,
    ...lines.map((l) => [l.c, `${fmtNum(l.pct, 1)}%`, fmtNum(l.amt), fmtNum(weekly(l.amt))]),
    ["Test reserve", `${fmtNum(r, 1)}% of total`, fmtNum(reserveAmt), fmtNum(weekly(reserveAmt))],
    ["Total", "", fmtNum(total), fmtNum(weekly(total))],
  ].map((row) => row.join("\t")).join("\n");

  return (
    <div className="tl-tool card">
      <div className="tl-fields c3">
        <Field label="Total budget (₹)" value={budget} onChange={(x) => { touch(); setBudget(x); }} />
        <Field label="Campaign length" hint="weeks" value={weeks} onChange={(x) => { touch(); setWeeks(x); }} inputMode="numeric" />
        <Field label="Test reserve (%)" hint="kept aside for experiments" value={reserve} onChange={(x) => { touch(); setReserve(x); }} />
      </div>
      <label>
        Main goal
        <select value={goal} onChange={(e) => { touch(); setGoal(e.target.value); }}>
          {GOALS.map((g) => <option key={g.name}>{g.name}</option>)}
        </select>
      </label>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 8 }}>Channels</legend>
        <div className="tl-chips">
          {CHANNELS.map((c) => (
            <button key={c} type="button" className="tl-chip" aria-pressed={picked.includes(c)} onClick={() => toggle(c)}>{c}</button>
          ))}
        </div>
        <p className="tl-formula" style={{ margin: "8px 0 0" }}>Changing channels resets the split to an even one.</p>
      </fieldset>

      {picked.length > 0 && (
        <div className="tl-table-wrap">
          <table className="tl-table">
            <caption className="tl-sr">Budget split by channel</caption>
            <thead>
              <tr><th scope="col">Channel</th><th scope="col" className="num">Share %</th><th scope="col" className="num">Amount</th><th scope="col" className="num">Per week</th></tr>
            </thead>
            <tbody>
              {lines.map((l) => (
                <tr key={l.c}>
                  <th scope="row">{l.c}</th>
                  <td className="num">
                    <input
                      aria-label={`${l.c} share of working budget, in percent`}
                      inputMode="decimal"
                      value={split[l.c] ?? ""}
                      onChange={(e) => { touch(); setSplit((p) => ({ ...p, [l.c]: e.target.value })); }}
                    />
                  </td>
                  <td className="num">{error ? "–" : fmtMoney(l.amt)}</td>
                  <td className="num">{error ? "–" : fmtMoney(weekly(l.amt))}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr><td>Channels total</td><td className="num">{fmtPct(pctSum, 1)}</td><td className="num">{error ? "–" : fmtMoney(working * (pctSum / 100))}</td><td className="num">{error ? "–" : fmtMoney(weekly(working * (pctSum / 100)))}</td></tr>
            </tfoot>
          </table>
        </div>
      )}

      <div className="tl-out" aria-live="polite">
        <h3>Your plan</h3>
        {error ? (
          <p className="note err" style={{ margin: 0 }}>{error}</p>
        ) : (
          <>
            <dl className="tl-metrics">
              <div className="tl-metric"><dt>Working budget</dt><dd>{fmtMoney(working)}</dd><small>total minus test reserve</small></div>
              <div className="tl-metric"><dt>Test reserve</dt><dd>{fmtMoney(reserveAmt)}</dd><small>{fmtPct(r, 1)} of total</small></div>
              <div className="tl-metric"><dt>Per week, all in</dt><dd>{fmtMoney(weekly(total))}</dd><small>{ok(w) && w > 0 ? `over ${fmtNum(w)} weeks` : "Needs campaign length"}</small></div>
              <div className="tl-metric"><dt>Per day, all in</dt><dd>{fmtMoney(ok(w) && w > 0 ? total / (w * 7) : NaN)}</dd><small>handy for daily ad budgets</small></div>
            </dl>
            <ul className="tl-warn">
              {anyNeg ? (
                <li>A channel has a negative share. Use 0 to leave it out.</li>
              ) : Math.abs(pctSum - 100) > 0.05 ? (
                <li>Your channel shares add up to {fmtPct(pctSum, 1)}. Adjust them so they total 100%{pctSum < 100 ? `, or ${fmtMoney(working * ((100 - pctSum) / 100))} stays unplanned` : ""}.</li>
              ) : (
                <li className="ok">Channel shares add up to 100%.</li>
              )}
              <li className="info">For a {goal.toLowerCase()} goal, watch {goalInfo.watch} in each channel, then move money towards what works.</li>
            </ul>
            <div className="row">
              <CopyButton text={tsv} label="Copy as table" />
              <button type="button" className="btn soft sm" onClick={() => { touch(); setSplit(evenSplit(picked)); }}>Reset to even split</button>
            </div>
          </>
        )}
        <p className="tl-formula" style={{ margin: 0 }}>
          The even split is a starting point, not a rule. The right mix depends on your goal, audience, channel costs and past results. The copied table pastes straight into Google Sheets or Excel.
        </p>
      </div>
    </div>
  );
}
