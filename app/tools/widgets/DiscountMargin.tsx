"use client";

import { useState } from "react";
import { CurrencyToggle, Field, div, fmtMoney, fmtNum, fmtPct, num, ok, symbol, useToolUse, type Currency } from "./shared";

type K = "price" | "cost" | "discount" | "units";

export default function DiscountMargin() {
  const touch = useToolUse("discount-margin-calculator");
  const [cur, setCur] = useState<Currency>("INR");
  const [v, setV] = useState<Record<K, string>>({ price: "1000", cost: "600", discount: "20", units: "150" });
  const set = (k: K) => (val: string) => { touch(); setV((p) => ({ ...p, [k]: val })); };
  const sym = symbol(cur);

  const price = num(v.price), cost = num(v.cost), d = num(v.discount), units = num(v.units);
  const oldProfit = price - cost;
  const newPrice = price * (1 - d / 100);
  const newProfit = newPrice - cost;
  const oldMarginPct = div(oldProfit, price) * 100;
  const newMarginPct = div(newProfit, newPrice) * 100;
  const factor = div(oldProfit, newProfit);
  const lift = (factor - 1) * 100;
  const hasUnits = ok(units) && units > 0;
  const unitsNeeded = hasUnits ? Math.ceil(units * factor) : NaN;

  let error = "";
  if (!ok(price) || price <= 0) error = "Enter a selling price above zero.";
  else if (!ok(cost) || cost < 0) error = "Enter the cost per unit. Use 0 if there is none.";
  else if (!ok(d) || d < 0 || d >= 100) error = "Enter a discount from 0% to just under 100%.";
  else if (ok(units) && units < 0) error = "Units sold cannot be negative.";
  else if (oldProfit <= 0) error = "At this price you already make no profit per unit, so there is no margin to discount from.";

  const wipesOut = !error && newProfit <= 0;

  return (
    <div className="tl-tool card">
      <CurrencyToggle value={cur} onChange={(c) => { touch(); setCur(c); }} />
      <div className="tl-fields c2">
        <Field label={`Selling price (${sym})`} hint="before discount" value={v.price} onChange={set("price")} />
        <Field label={`Cost per unit (${sym})`} hint="product, packing, fees" value={v.cost} onChange={set("cost")} />
        <Field label="Discount (%)" value={v.discount} onChange={set("discount")} />
        <Field label="Units you sell now" hint="optional, per week or month" value={v.units} onChange={set("units")} inputMode="numeric" />
      </div>
      <div className="tl-out" aria-live="polite">
        <h3>What the discount does</h3>
        {error ? (
          <p className="note err" style={{ margin: 0 }}>{error}</p>
        ) : (
          <>
            <dl className="tl-metrics">
              <div className="tl-metric"><dt>Discounted price</dt><dd>{fmtMoney(newPrice, cur)}</dd><small>price × (1 − discount)</small></div>
              <div className="tl-metric"><dt>Profit per unit</dt><dd>{fmtMoney(newProfit, cur)}</dd><small>was {fmtMoney(oldProfit, cur)}</small></div>
              <div className="tl-metric"><dt>Margin</dt><dd>{fmtPct(newMarginPct, 1)}</dd><small>was {fmtPct(oldMarginPct, 1)}</small></div>
              <div className="tl-metric">
                <dt>Extra sales needed</dt>
                <dd>{wipesOut ? "–" : `+${fmtPct(lift, 1)}`}</dd>
                <small>{wipesOut ? "No volume makes up for it" : "to keep the same total profit"}</small>
              </div>
            </dl>
            {wipesOut ? (
              <ul className="tl-warn"><li>This discount takes the price to or below your cost, so every sale loses money or breaks even. No amount of extra volume brings back the old profit.</li></ul>
            ) : (
              <ul className="tl-warn">
                <li className="info">
                  {hasUnits
                    ? `If you sell ${fmtNum(units)} units now, you need to sell about ${fmtNum(unitsNeeded)} at the discounted price to earn the same profit (${fmtMoney(units * oldProfit, cur)}).`
                    : `You need to sell ${fmtNum(factor, 2)} times as many units to earn the same profit. Add your current units to see the exact number.`}
                </li>
              </ul>
            )}
            <p className="tl-formula" style={{ margin: 0 }}>
              Extra sales needed = (old profit per unit ÷ new profit per unit − 1) × 100. Margin here means price minus unit cost, before ads, rent or salaries.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
