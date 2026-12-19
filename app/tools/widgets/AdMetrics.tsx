"use client";

import { useState } from "react";
import { CurrencyToggle, Field, div, fmtMoney, fmtNum, fmtPct, num, ok, symbol, useToolUse, type Currency } from "./shared";

type K = "spend" | "impressions" | "clicks" | "conversions" | "revenue";

export default function AdMetrics() {
  const touch = useToolUse("ad-metrics-calculator");
  const [cur, setCur] = useState<Currency>("INR");
  const [v, setV] = useState<Record<K, string>>({ spend: "5000", impressions: "120000", clicks: "1800", conversions: "45", revenue: "18000" });
  const set = (k: K) => (val: string) => {
    touch();
    setV((p) => ({ ...p, [k]: val }));
  };
  const s = num(v.spend), i = num(v.impressions), c = num(v.clicks), cv = num(v.conversions), r = num(v.revenue);
  const sym = symbol(cur);

  const ctr = div(c, i) * 100;
  const cpc = div(s, c);
  const cpm = div(s, i) * 1000;
  const cvr = div(cv, c) * 100;
  const cpa = div(s, cv);
  const roas = div(r, s);

  const rows: { name: string; value: string; formula: string; needs: string }[] = [
    { name: "CTR", value: fmtPct(ctr), formula: "clicks ÷ impressions × 100", needs: "clicks and impressions" },
    { name: "CPC", value: fmtMoney(cpc, cur), formula: "spend ÷ clicks", needs: "spend and clicks" },
    { name: "CPM", value: fmtMoney(cpm, cur), formula: "spend ÷ impressions × 1,000", needs: "spend and impressions" },
    { name: "Conversion rate", value: fmtPct(cvr), formula: "conversions ÷ clicks × 100", needs: "conversions and clicks" },
    { name: "CPA", value: fmtMoney(cpa, cur), formula: "spend ÷ conversions", needs: "spend and conversions" },
    { name: "ROAS", value: ok(roas) ? `${fmtNum(roas, 2)}x` : "–", formula: "revenue ÷ spend", needs: "revenue and spend" },
  ];
  const negative = [s, i, c, cv, r].some((n) => ok(n) && n < 0);
  const odd = ok(c) && ok(i) && c > i ? "You have more clicks than impressions. Check the numbers, as this is usually a typo." : ok(cv) && ok(c) && cv > c ? "You have more conversions than clicks. That can happen with view-through conversions, but check it is not a typo." : "";

  return (
    <div className="tl-tool card">
      <CurrencyToggle value={cur} onChange={(c2) => { touch(); setCur(c2); }} />
      <div className="tl-fields c2">
        <Field label={`Ad spend (${sym})`} value={v.spend} onChange={set("spend")} />
        <Field label="Impressions" value={v.impressions} onChange={set("impressions")} />
        <Field label="Clicks" value={v.clicks} onChange={set("clicks")} />
        <Field label="Conversions" hint="sales, leads or sign-ups" value={v.conversions} onChange={set("conversions")} />
        <Field label={`Revenue (${sym})`} hint="optional, for ROAS" value={v.revenue} onChange={set("revenue")} />
      </div>
      <div className="tl-out" aria-live="polite">
        <h3>Your metrics</h3>
        {negative && <p className="note err" style={{ margin: 0 }}>Numbers cannot be negative. Check your inputs.</p>}
        <dl className="tl-metrics">
          {rows.map((m) => (
            <div className="tl-metric" key={m.name}>
              <dt>{m.name}</dt>
              <dd>{negative ? "–" : m.value}</dd>
              <small>{m.value === "–" ? `Needs ${m.needs}` : m.formula}</small>
            </div>
          ))}
        </dl>
        {odd && <ul className="tl-warn"><li>{odd}</li></ul>}
      </div>
    </div>
  );
}
