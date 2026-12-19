"use client";

import { useState } from "react";
import { Field, fmtNum, num, ok, useToolUse } from "./shared";

const Z: Record<string, number> = { "90": 1.645, "95": 1.96, "99": 2.576 };

export default function SampleSize() {
  const touch = useToolUse("survey-sample-size-calculator");
  const [conf, setConf] = useState("95");
  const [v, setV] = useState({ moe: "5", p: "50", pop: "4000", rate: "20" });
  const set = (k: keyof typeof v) => (val: string) => { touch(); setV((x) => ({ ...x, [k]: val })); };

  const e = num(v.moe) / 100;
  const p = num(v.p) / 100;
  const N = num(v.pop);
  const rate = num(v.rate);
  const z = Z[conf];

  let error = "";
  if (!ok(e) || e <= 0 || e >= 0.5) error = "Enter a margin of error between 0% and 50%, such as 5.";
  else if (!ok(p) || p <= 0 || p >= 1) error = "Enter an expected proportion between 1% and 99%. Use 50 if you are not sure.";
  else if (ok(N) && N < 1) error = "Population size needs to be at least 1, or leave it blank.";

  const n0 = (z * z * p * (1 - p)) / (e * e);
  const hasPop = ok(N) && N >= 1;
  const nFinite = hasPop ? n0 / (1 + (n0 - 1) / N) : n0;
  const n = Math.ceil(nFinite);
  const hasRate = ok(rate) && rate > 0 && rate <= 100;
  const invites = hasRate ? Math.ceil(n / (rate / 100)) : NaN;
  const pctMoe = num(v.moe);

  return (
    <div className="tl-tool card">
      <div>
        <p className="muted" style={{ margin: "0 0 8px" }} id="ss-conf">Confidence level</p>
        <div className="tl-chips" role="group" aria-labelledby="ss-conf">
          {Object.keys(Z).map((c) => (
            <button key={c} type="button" className="tl-chip" aria-pressed={conf === c} onClick={() => { touch(); setConf(c); }}>{c}%</button>
          ))}
        </div>
      </div>
      <div className="tl-fields c2">
        <Field label="Margin of error (%)" hint="plus or minus" value={v.moe} onChange={set("moe")} />
        <Field label="Expected proportion (%)" hint="50 if unsure" value={v.p} onChange={set("p")} />
        <Field label="Population size" hint="optional, leave blank if very large" value={v.pop} onChange={set("pop")} inputMode="numeric" />
        <Field label="Expected response rate (%)" hint="optional" value={v.rate} onChange={set("rate")} />
      </div>

      <div className="tl-out" aria-live="polite">
        <h3>Responses you need</h3>
        {error ? (
          <p className="note err" style={{ margin: 0 }}>{error}</p>
        ) : (
          <>
            <div className="tl-big">{fmtNum(n)}</div>
            <dl className="tl-metrics">
              <div className="tl-metric"><dt>Without population limit</dt><dd>{fmtNum(Math.ceil(n0))}</dd><small>z² × p × (1 − p) ÷ e²</small></div>
              <div className="tl-metric">
                <dt>After population correction</dt>
                <dd>{hasPop ? fmtNum(n) : "–"}</dd>
                <small>{hasPop ? "n₀ ÷ (1 + (n₀ − 1) ÷ N)" : "Add a population size to apply this"}</small>
              </div>
              <div className="tl-metric">
                <dt>People to invite</dt>
                <dd>{fmtNum(invites)}</dd>
                <small>{hasRate ? "responses needed ÷ response rate" : "Add a response rate to see this"}</small>
              </div>
            </dl>
            <ul className="tl-warn">
              <li className="info">
                In plain English: if you get {fmtNum(n)} random responses{hasPop ? ` from a group of ${fmtNum(N)}` : ""}, and {fmtNum(num(v.p))}% of them pick an answer, you can be {conf}% confident the true figure for everyone is within {fmtNum(pctMoe, 1)} points of that, so between {fmtNum(Math.max(0, num(v.p) - pctMoe), 1)}% and {fmtNum(Math.min(100, num(v.p) + pctMoe), 1)}%.
              </li>
              {hasPop && n >= N && <li>You would need to survey everyone in this group. Try a larger margin of error or a lower confidence level.</li>}
            </ul>
          </>
        )}
        <p className="tl-formula" style={{ margin: 0 }}>
          Uses the standard formula for a proportion with z = {Z[conf]} for {conf}% confidence, plus the finite population correction when you add a population size. It assumes a random sample. More responses do not fix a biased sample.
        </p>
      </div>
    </div>
  );
}
