"use client";

import { useState } from "react";
import { CurrencyToggle, Field, div, fmtMoney, fmtNum, fmtPct, num, ok, symbol, useToolUse, type Currency } from "./shared";

export default function RoasBreakEven() {
  const touch = useToolUse("roas-break-even");
  const [cur, setCur] = useState<Currency>("INR");
  const [price, setPrice] = useState("1499");
  const [cost, setCost] = useState("450");
  const [other, setOther] = useState("120");
  const [fees, setFees] = useState("4");
  const on = (f: (v: string) => void) => (v: string) => { touch(); f(v); };
  const sym = symbol(cur);

  const p = num(price);
  const c = ok(num(cost)) ? num(cost) : 0;
  const o = ok(num(other)) ? num(other) : 0;
  const f = ok(num(fees)) ? num(fees) : 0;
  const feeAmt = ok(p) ? (p * f) / 100 : NaN;
  const margin = p - c - o - feeAmt;
  const marginPct = div(margin, p) * 100;
  const beRoas = div(p, margin);

  let msg = "";
  if (!ok(p) || p <= 0) msg = "Enter a selling price above zero to see results.";
  else if ([c, o, f].some((n) => n < 0)) msg = "Costs and fees cannot be negative.";
  else if (margin <= 0) msg = "Your costs are equal to or higher than the price, so every sale loses money before any ads. No ROAS can break even. Raise the price or cut costs first.";

  return (
    <div className="tl-tool card">
      <CurrencyToggle value={cur} onChange={(x) => { touch(); setCur(x); }} />
      <div className="tl-fields c2">
        <Field label={`Selling price (${sym})`} hint="per order" value={price} onChange={on(setPrice)} />
        <Field label={`Product cost (${sym})`} hint="what one unit costs you" value={cost} onChange={on(setCost)} />
        <Field label={`Other costs per order (${sym})`} hint="shipping, packing" value={other} onChange={on(setOther)} />
        <Field label="Fees (%)" hint="gateway, marketplace" value={fees} onChange={on(setFees)} />
      </div>
      <div className="tl-out" aria-live="polite">
        <h3>Break-even point</h3>
        {msg ? (
          <p className="note err" style={{ margin: 0 }}>{msg}</p>
        ) : (
          <>
            <dl className="tl-metrics">
              <div className="tl-metric">
                <dt>Break-even ROAS</dt>
                <dd className="tl-big">{fmtNum(beRoas, 2)}x</dd>
                <small>price ÷ profit per order before ads</small>
              </div>
              <div className="tl-metric">
                <dt>Max CPA to break even</dt>
                <dd className="tl-big">{fmtMoney(margin, cur)}</dd>
                <small>the most one sale can cost in ads</small>
              </div>
            </dl>
            <dl className="tl-metrics">
              <div className="tl-metric"><dt>Fees per order</dt><dd>{fmtMoney(feeAmt, cur)}</dd></div>
              <div className="tl-metric"><dt>Profit before ads</dt><dd>{fmtMoney(margin, cur)}</dd></div>
              <div className="tl-metric"><dt>Margin before ads</dt><dd>{fmtPct(marginPct, 1)}</dd></div>
            </dl>
            <p className="muted" style={{ margin: 0 }}>
              If your ads return more than {fmtNum(beRoas, 2)}x, or each sale costs less than {fmtMoney(margin, cur)} in ad spend, you make a profit on that order. Below that, you lose money on it.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
