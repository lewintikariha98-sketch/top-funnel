"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

/**
 * Returns a function to call on every user edit. It sends one "tool_use" event per page visit,
 * a moment after the first real interaction, so typing does not flood analytics.
 */
export function useToolUse(slug: string) {
  const sent = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return useCallback(() => {
    if (sent.current) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (sent.current) return;
      sent.current = true;
      track("tool_use", { tool: slug });
    }, 1200);
  }, [slug]);
}

/** Parses a number typed by a person: allows commas, spaces, ₹, $ and %. Returns NaN when empty. */
export function num(s: string): number {
  const t = s.replace(/[,\s₹$%]/g, "");
  if (t === "") return NaN;
  const n = Number(t);
  return Number.isFinite(n) ? n : NaN;
}

export const ok = (n: number) => Number.isFinite(n);

const nf = (max: number, min = 0) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: max, minimumFractionDigits: min });

/** Indian grouping: 12,34,567.8 */
export const fmtNum = (n: number, digits = 0) => (ok(n) ? nf(digits).format(n) : "–");
export const fmtPct = (n: number, digits = 2) => (ok(n) ? `${nf(digits).format(n)}%` : "–");

export type Currency = "INR" | "USD";
export const symbol = (c: Currency) => (c === "INR" ? "₹" : "$");
export function fmtMoney(n: number, c: Currency = "INR", digits = 2) {
  if (!ok(n)) return "–";
  const d = Math.abs(n) >= 1000 ? 0 : digits;
  return new Intl.NumberFormat(c === "INR" ? "en-IN" : "en-US", { style: "currency", currency: c, maximumFractionDigits: d, minimumFractionDigits: 0 }).format(n);
}

/** Divides, returning NaN instead of Infinity when the bottom is zero or missing. */
export const div = (a: number, b: number) => (ok(a) && ok(b) && b !== 0 ? a / b : NaN);

export function CopyButton({ text, label = "Copy", className = "btn sm" }: { text: string; label?: string; className?: string }) {
  const [state, setState] = useState<"idle" | "done" | "fail">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);
  return (
    <button
      type="button"
      className={className}
      disabled={!text}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setState("done");
        } catch {
          setState("fail");
        }
      }}
    >
      <span aria-live="polite">{state === "done" ? "Copied" : state === "fail" ? "Copy failed, select and copy instead" : label}</span>
    </button>
  );
}

type FieldProps = {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  inputMode?: "decimal" | "numeric" | "text" | "url";
  type?: string;
};

export function Field({ label, hint, value, onChange, placeholder, inputMode = "decimal", type = "text" }: FieldProps) {
  return (
    <label>
      <span>
        {label} {hint && <small>{hint}</small>}
      </span>
      <input type={type} inputMode={inputMode} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} autoComplete="off" spellCheck={false} />
    </label>
  );
}

export function CurrencyToggle({ value, onChange }: { value: Currency; onChange: (c: Currency) => void }) {
  return (
    <div className="tl-chips" role="group" aria-label="Currency">
      {(["INR", "USD"] as const).map((c) => (
        <button key={c} type="button" className="tl-chip" aria-pressed={value === c} onClick={() => onChange(c)}>
          {c === "INR" ? "₹ Rupees" : "$ Dollars"}
        </button>
      ))}
    </div>
  );
}

export function LimitBar({ label, used, limit }: { label: string; used: number; limit: number }) {
  const pct = Math.min(100, (used / limit) * 100);
  const state = used > limit ? "over" : used > limit * 0.9 ? "near" : "";
  return (
    <div className={`tl-bar ${state}`}>
      <div className="tl-bar-top">
        <span>{label}</span>
        <span>
          {fmtNum(used)} / {fmtNum(limit)}
          {used > limit ? ` (${fmtNum(used - limit)} over)` : ""}
        </span>
      </div>
      <div className="tl-bar-track" aria-hidden="true">
        <div className="tl-bar-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/** Counts characters the way people see them, so an emoji counts as one. */
export const charCount = (s: string) => Array.from(s).length;
