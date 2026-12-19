"use client";

import { useState } from "react";
import { Field, fmtNum, fmtPct, num, ok, useToolUse } from "./shared";

/** Standard normal CDF via the Abramowitz and Stegun erf approximation (error below 1.5e-7). */
function phi(z: number) {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return z >= 0 ? 0.5 * (1 + erf) : 0.5 * (1 - erf);
}

function test(nA: number, cA: number, nB: number, cB: number) {
  if (![nA, cA, nB, cB].every(ok)) return { error: "Fill in visitors and conversions for both versions." };
  if ([nA, cA, nB, cB].some((n) => n < 0)) return { error: "Numbers cannot be negative." };
  if (nA === 0 || nB === 0) return { error: "Each version needs at least one visitor." };
  if (cA > nA || cB > nB) return { error: "Conversions cannot be higher than visitors." };
  const pA = cA / nA, pB = cB / nB;
  const pool = (cA + cB) / (nA + nB);
  const se = Math.sqrt(pool * (1 - pool) * (1 / nA + 1 / nB));
  const z = se > 0 ? (pB - pA) / se : 0;
  const p = se > 0 ? 2 * (1 - phi(Math.abs(z))) : 1;
  const uplift = pA > 0 ? ((pB - pA) / pA) * 100 : NaN;
  return { pA, pB, z, p, uplift, small: cA + cB < 20 || Math.min(cA, cB, nA - cA, nB - cB) < 5 };
}

function sampleSize(base: number, mde: number) {
  const p1 = base / 100;
  const p2 = p1 * (1 + mde / 100);
  if (!(p1 > 0 && p1 < 1) || !(p2 > 0 && p2 < 1) || p1 === p2) return NaN;
  const za = 1.959964, zb = 0.841621;
  const pbar = (p1 + p2) / 2;
  const n = (za * Math.sqrt(2 * pbar * (1 - pbar)) + zb * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2 / (p2 - p1) ** 2;
  return Math.ceil(n);
}

export default function AbTest() {
  const touch = useToolUse("ab-test-significance");
  const [v, setV] = useState({ nA: "4200", cA: "168", nB: "4150", cB: "212", base: "4", mde: "20" });
  const set = (k: keyof typeof v) => (val: string) => { touch(); setV((p) => ({ ...p, [k]: val })); };
  const r = test(num(v.nA), num(v.cA), num(v.nB), num(v.cB));
  const n = sampleSize(num(v.base), num(v.mde));

  let verdict = "";
  if (!("error" in r)) {
    const sig = r.p < 0.05;
    const winner = r.pB > r.pA ? "B" : "A";
    verdict = r.pA === r.pB
      ? "Both versions converted at the same rate, so there is no difference to call."
      : sig
        ? `Version ${winner} is ahead, and the difference is statistically significant at 95% confidence. It is unlikely to be down to chance alone.`
        : `Version ${winner} is ahead for now, but the difference is not significant at 95% confidence. It could still be chance. Keep the test running until you reach your planned sample size.`;
  }

  return (
    <div className="tl-tool card">
      <div className="tl-fields c2">
        <Field label="Version A visitors" value={v.nA} onChange={set("nA")} inputMode="numeric" />
        <Field label="Version A conversions" value={v.cA} onChange={set("cA")} inputMode="numeric" />
        <Field label="Version B visitors" value={v.nB} onChange={set("nB")} inputMode="numeric" />
        <Field label="Version B conversions" value={v.cB} onChange={set("cB")} inputMode="numeric" />
      </div>
      <div className="tl-out" aria-live="polite">
        <h3>Result</h3>
        {"error" in r ? (
          <p className="note err" style={{ margin: 0 }}>{r.error}</p>
        ) : (
          <>
            <dl className="tl-metrics">
              <div className="tl-metric"><dt>A conversion rate</dt><dd>{fmtPct(r.pA * 100)}</dd></div>
              <div className="tl-metric"><dt>B conversion rate</dt><dd>{fmtPct(r.pB * 100)}</dd></div>
              <div className="tl-metric"><dt>Relative uplift (B vs A)</dt><dd>{ok(r.uplift) ? `${r.uplift > 0 ? "+" : ""}${fmtPct(r.uplift, 1)}` : "–"}</dd></div>
              <div className="tl-metric"><dt>p-value</dt><dd>{r.p < 0.0001 ? "< 0.0001" : fmtNum(r.p, 4)}</dd><small>z = {fmtNum(r.z, 2)}</small></div>
            </dl>
            <p className={`note ${r.p < 0.05 && r.pA !== r.pB ? "ok" : ""}`} style={{ margin: 0 }}>{verdict}</p>
            {r.small && <ul className="tl-warn"><li>Very few conversions so far. Results this small can swing a lot, so treat them with care.</li></ul>}
            <p className="tl-formula" style={{ margin: 0 }}>Two-sided two-proportion z-test with pooled standard error. Significant when p is below 0.05.</p>
          </>
        )}
      </div>

      <h3 style={{ marginTop: 10 }}>Plan a test: sample size</h3>
      <div className="tl-fields c2">
        <Field label="Current conversion rate (%)" value={v.base} onChange={set("base")} />
        <Field label="Smallest lift you want to detect (%)" hint="relative, e.g. 20 means 4% to 4.8%" value={v.mde} onChange={set("mde")} />
      </div>
      <div className="tl-out" aria-live="polite">
        {ok(n) ? (
          <>
            <div>
              <div className="tl-big">{fmtNum(n)}</div>
              <span className="muted">visitors per version, {fmtNum(n * 2)} in total</span>
            </div>
            <p className="tl-formula" style={{ margin: 0 }}>At 95% confidence and 80% power, two-sided. Halving the lift you want to detect roughly quadruples the visitors needed.</p>
          </>
        ) : (
          <p className="note err" style={{ margin: 0 }}>Enter a conversion rate between 0 and 100 and a lift that keeps the new rate under 100%.</p>
        )}
      </div>
    </div>
  );
}
