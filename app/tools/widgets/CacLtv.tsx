"use client";

import { useState } from "react";
import { CurrencyToggle, Field, div, fmtMoney, fmtNum, num, ok, symbol, useToolUse, type Currency } from "./shared";

type K = "spend" | "customers" | "aov" | "orders" | "margin" | "years";

export default function CacLtv() {
  const touch = useToolUse("cac-ltv-calculator");
  const [cur, setCur] = useState<Currency>("INR");
  const [v, setV] = useState<Record<K, string>>({ spend: "150000", customers: "300", aov: "800", orders: "4", margin: "40", years: "2" });
  const set = (k: K) => (val: string) => {
    touch();
    setV((p) => ({ ...p, [k]: val }));
  };
  const sym = symbol(cur);
  const spend = num(v.spend), customers = num(v.customers), aov = num(v.aov), orders = num(v.orders), margin = num(v.margin), years = num(v.years);

  const negative = [spend, customers, aov, orders, margin, years].some((n) => ok(n) && n < 0);
  const badMargin = ok(margin) && margin > 100;

  const cac = div(spend, customers);
  const yearlyProfit = ok(aov) && ok(orders) && ok(margin) ? aov * orders * (margin / 100) : NaN;
  const ltv = ok(yearlyProfit) && ok(years) ? yearlyProfit * years : NaN;
  const ratio = div(ltv, cac);
  const payback = div(cac, yearlyProfit / 12);
  const neverPays = ok(cac) && cac > 0 && ok(ltv) && ltv < cac;

  const rows: { name: string; value: string; formula: string; needs: string }[] = [
    { name: "CAC", value: fmtMoney(cac, cur), formula: "spend ÷ new customers", needs: "spend and new customers" },
    { name: "Gross profit per customer a year", value: fmtMoney(yearlyProfit, cur), formula: "order value × orders a year × margin", needs: "order value, orders a year and margin" },
    { name: "LTV", value: fmtMoney(ltv, cur), formula: "yearly gross profit × years as a customer", needs: "order value, orders, margin and years" },
    { name: "LTV to CAC", value: ok(ratio) ? `${fmtNum(ratio, 1)} : 1` : "–", formula: "LTV ÷ CAC", needs: "both LTV and CAC" },
    { name: "Payback period", value: ok(payback) ? `${fmtNum(payback, 1)} months` : "–", formula: "CAC ÷ monthly gross profit per customer", needs: "CAC and yearly gross profit" },
  ];

  let error = "";
  if (negative) error = "Numbers cannot be negative. Check your inputs.";
  else if (badMargin) error = "Gross margin cannot be more than 100%.";

  return (
    <div className="tl-tool card">
      <CurrencyToggle value={cur} onChange={(c) => { touch(); setCur(c); }} />
      <div className="tl-fields c2">
        <Field label={`Marketing and sales spend (${sym})`} hint="for one period" value={v.spend} onChange={set("spend")} />
        <Field label="New customers won" hint="in the same period" value={v.customers} onChange={set("customers")} inputMode="numeric" />
        <Field label={`Average order value (${sym})`} value={v.aov} onChange={set("aov")} />
        <Field label="Orders per customer a year" value={v.orders} onChange={set("orders")} />
        <Field label="Gross margin (%)" hint="price minus cost of goods, as a %" value={v.margin} onChange={set("margin")} />
        <Field label="Years a customer stays" hint="your best estimate" value={v.years} onChange={set("years")} />
      </div>
      <div className="tl-out" aria-live="polite">
        <h3>Your unit economics</h3>
        {error && <p className="note err" style={{ margin: 0 }}>{error}</p>}
        <dl className="tl-metrics">
          {rows.map((m) => (
            <div className="tl-metric" key={m.name}>
              <dt>{m.name}</dt>
              <dd>{error ? "–" : m.value}</dd>
              <small>{m.value === "–" || m.value.startsWith("–") ? `Needs ${m.needs}` : m.formula}</small>
            </div>
          ))}
        </dl>
        {!error && neverPays && (
          <ul className="tl-warn"><li>With these numbers a customer brings in less gross profit over their lifetime than it costs to win them.</li></ul>
        )}
        {!error && ok(ratio) && !neverPays && (
          <ul className="tl-warn">
            <li className="info">Each customer brings back about {fmtNum(ratio, 1)} times what it cost to win them, over {fmtNum(years, 1)} {years === 1 ? "year" : "years"}. What counts as healthy varies by channel, industry and audience, so compare this with your own channels over time.</li>
          </ul>
        )}
        <p className="tl-formula" style={{ margin: 0 }}>
          This is a simple model. It assumes customers keep buying at the same rate for the whole period and ignores discounting future money. Work out CAC per channel too if you can, since a blended number can hide a channel that loses money.
        </p>
      </div>
    </div>
  );
}
