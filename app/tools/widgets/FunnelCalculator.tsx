"use client";

import { useState } from "react";
import { CurrencyToggle, Field, fmtMoney, fmtNum, fmtPct, num, ok, symbol, useToolUse, type Currency } from "./shared";

type Mode = "forward" | "backward";

const width = (n: number, top: number) => (ok(n) && top > 0 ? `${Math.max(30, Math.min(100, (n / top) * 100))}%` : "100%");

export default function FunnelCalculator() {
  const touch = useToolUse("funnel-calculator");
  const [mode, setMode] = useState<Mode>("forward");
  const [cur, setCur] = useState<Currency>("INR");
  const [v, setV] = useState({ visitors: "20000", leadRate: "3", custRate: "10", aov: "2500", goal: "500000" });
  const set = (k: keyof typeof v) => (val: string) => { touch(); setV((p) => ({ ...p, [k]: val })); };
  const sym = symbol(cur);

  const lr = num(v.leadRate) / 100;
  const cr = num(v.custRate) / 100;
  const aov = num(v.aov);
  const badRate = [lr, cr].some((r) => !ok(r) || r <= 0 || r > 1);

  let visitors: number, leads: number, customers: number, revenue: number;
  if (mode === "forward") {
    visitors = num(v.visitors);
    leads = visitors * lr;
    customers = leads * cr;
    revenue = customers * aov;
  } else {
    revenue = num(v.goal);
    customers = ok(aov) && aov > 0 ? Math.ceil(revenue / aov) : NaN;
    leads = Math.ceil(customers / cr);
    visitors = Math.ceil(leads / lr);
  }
  let error = "";
  if (badRate) error = "Conversion rates need to be above 0% and no more than 100%.";
  else if (mode === "forward" && (!ok(visitors) || visitors < 0)) error = "Enter how many visitors you expect.";
  else if (mode === "backward" && (!ok(revenue) || revenue <= 0)) error = "Enter a revenue goal above zero.";
  else if (mode === "backward" && (!ok(aov) || aov <= 0)) error = "Enter an average order value above zero to work backwards.";
  const overall = lr * cr * 100;

  const stages = [
    { name: "Visitors", n: visitors },
    { name: "Leads", n: leads },
    { name: "Customers", n: customers },
  ];

  return (
    <div className="tl-tool card">
      <div className="tl-chips" role="group" aria-label="Direction">
        <button type="button" className="tl-chip" aria-pressed={mode === "forward"} onClick={() => { touch(); setMode("forward"); }}>From traffic to revenue</button>
        <button type="button" className="tl-chip" aria-pressed={mode === "backward"} onClick={() => { touch(); setMode("backward"); }}>From revenue goal to traffic</button>
      </div>
      <CurrencyToggle value={cur} onChange={(x) => { touch(); setCur(x); }} />
      <div className="tl-fields c2">
        {mode === "forward" ? (
          <Field label="Visitors" hint="per month or campaign" value={v.visitors} onChange={set("visitors")} inputMode="numeric" />
        ) : (
          <Field label={`Revenue goal (${sym})`} value={v.goal} onChange={set("goal")} />
        )}
        <Field label={`Average order value (${sym})`} hint={mode === "forward" ? "optional" : undefined} value={v.aov} onChange={set("aov")} />
        <Field label="Visitor to lead rate (%)" value={v.leadRate} onChange={set("leadRate")} />
        <Field label="Lead to customer rate (%)" value={v.custRate} onChange={set("custRate")} />
      </div>
      <div className="tl-out" aria-live="polite">
        <h3>{mode === "forward" ? "What this traffic could bring" : "What you need to hit your goal"}</h3>
        {error ? (
          <p className="note err" style={{ margin: 0 }}>{error}</p>
        ) : (
          <>
            <ol className="tl-funnel">
              {stages.map((s) => (
                <li key={s.name} style={{ ["--w" as string]: width(s.n, visitors) }}>
                  <span>{s.name}</span>
                  <b>{fmtNum(s.n)}</b>
                </li>
              ))}
              <li style={{ ["--w" as string]: width(customers, visitors) }}>
                <span>Revenue</span>
                <b>{ok(revenue) ? fmtMoney(revenue, cur) : "Add order value"}</b>
              </li>
            </ol>
            <p className="muted" style={{ margin: 0 }}>
              Overall, {fmtPct(overall)} of visitors become customers, about 1 in {fmtNum(overall > 0 ? 100 / overall : NaN)}.
              {mode === "backward" && " Numbers are rounded up, since you cannot have part of a customer."}
            </p>
            <p className="tl-formula" style={{ margin: 0 }}>
              {mode === "forward" ? "Leads = visitors × lead rate. Customers = leads × customer rate. Revenue = customers × order value." : "Customers = goal ÷ order value. Leads = customers ÷ customer rate. Visitors = leads ÷ lead rate."}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
