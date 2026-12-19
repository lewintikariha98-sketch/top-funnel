"use client";

import { useEffect, useState } from "react";
import { CopyButton, fmtNum, num, ok, useToolUse } from "./shared";

type B = {
  name: string; product: string; audience: string; goal: string; message: string;
  budget: string; channels: string[]; start: string; end: string; kpi: string; target: string; notes: string;
};

const CHANNELS = ["Instagram", "YouTube", "LinkedIn", "Google Search", "Meta ads", "Email", "WhatsApp", "SEO and blog", "Influencers", "Offline"];
const GOALS = ["Awareness", "Website traffic", "Leads and sign-ups", "Sales", "App installs", "Engagement", "Retention"];

const day = (d: string) => (d ? new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "");

function budgetText(b: string) {
  const n = num(b);
  return ok(n) && n > 0 ? `₹${fmtNum(n)}` : b.trim();
}

function timeline(b: B) {
  if (b.start && b.end) {
    const days = Math.round((new Date(b.end).getTime() - new Date(b.start).getTime()) / 864e5) + 1;
    if (days <= 0) return "End date is before the start date";
    return `${day(b.start)} to ${day(b.end)} (${days} days)`;
  }
  return day(b.start) || day(b.end);
}

function rows(b: B): [string, string][] {
  const n = num(b.budget);
  const t = timeline(b);
  const days = b.start && b.end ? Math.round((new Date(b.end).getTime() - new Date(b.start).getTime()) / 864e5) + 1 : 0;
  const perDay = ok(n) && n > 0 && days > 0 ? ` (about ₹${fmtNum(n / days)} a day)` : "";
  return [
    ["Product or offer", b.product],
    ["Target audience", b.audience],
    ["Campaign goal", b.goal],
    ["Key message", b.message],
    ["Budget", budgetText(b.budget) ? budgetText(b.budget) + perDay : ""],
    ["Channels", b.channels.join(", ")],
    ["Timeline", t],
    ["Main KPI", [b.kpi, b.target && `target: ${b.target}`].filter(Boolean).join(", ")],
    ["Notes and mandatories", b.notes],
  ].filter(([, v]) => v.trim()) as [string, string][];
}

export default function CampaignBrief() {
  const touch = useToolUse("campaign-brief-generator");
  const [b, setB] = useState<B>({
    name: "Back to college launch",
    product: "Notely, a ₹299 a month study planner app for college students",
    audience: "First and second year college students in Indian metro cities, aged 18 to 21, who use Instagram and YouTube daily",
    goal: "Leads and sign-ups",
    message: "Plan your whole semester in 10 minutes. Free for the first month.",
    budget: "75000",
    channels: ["Instagram", "YouTube", "Influencers"],
    start: "2027-01-05",
    end: "2027-02-04",
    kpi: "Free trial sign-ups",
    target: "1,500 sign-ups at under ₹50 each",
    notes: "Use student creators, not celebrities. All ads need the free month offer in the first 3 seconds.",
  });
  const set = (k: keyof B) => (e: { target: { value: string } }) => { touch(); setB((p) => ({ ...p, [k]: e.target.value })); };
  const toggle = (c: string) => { touch(); setB((p) => ({ ...p, channels: p.channels.includes(c) ? p.channels.filter((x) => x !== c) : [...p.channels, c] })); };
  const list = rows(b);
  const title = b.name.trim() || "Campaign brief";
  const plain = [title.toUpperCase(), "Campaign brief", "", ...list.flatMap(([k, v]) => [`${k}:`, v, ""])].join("\n").trim();

  useEffect(() => {
    const clear = () => document.body.classList.remove("tl-print-brief");
    window.addEventListener("afterprint", clear);
    return () => { window.removeEventListener("afterprint", clear); clear(); };
  }, []);

  return (
    <div className="tl-tool card">
      <label>Campaign name<input value={b.name} onChange={set("name")} /></label>
      <label>Product or offer<input value={b.product} onChange={set("product")} /></label>
      <label>Target audience <textarea value={b.audience} style={{ minHeight: 80 }} onChange={set("audience")} /></label>
      <div className="tl-fields c2">
        <label>
          Goal
          <select value={b.goal} onChange={set("goal")}>
            {GOALS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
        <label>Budget (₹)<input inputMode="decimal" value={b.budget} onChange={set("budget")} /></label>
      </div>
      <label>Key message <small>one line people should remember</small><input value={b.message} onChange={set("message")} /></label>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 8 }}>Channels</legend>
        <div className="tl-chips">
          {CHANNELS.map((c) => (
            <button key={c} type="button" className="tl-chip" aria-pressed={b.channels.includes(c)} onClick={() => toggle(c)}>{c}</button>
          ))}
        </div>
      </fieldset>
      <div className="tl-fields c2">
        <label>Start date<input type="date" value={b.start} onChange={set("start")} /></label>
        <label>End date<input type="date" value={b.end} onChange={set("end")} /></label>
        <label>Main KPI<input value={b.kpi} onChange={set("kpi")} /></label>
        <label>KPI target <small>optional</small><input value={b.target} onChange={set("target")} /></label>
      </div>
      <label>Notes and mandatories <small>optional</small><textarea value={b.notes} style={{ minHeight: 80 }} onChange={set("notes")} /></label>

      <div className="tl-out" aria-live="polite">
        <h3 className="tl-sr">Your brief</h3>
        <article className="tl-brief">
          <h3>{title}</h3>
          <p className="muted" style={{ margin: 0 }}>Campaign brief</p>
          {list.length ? (
            <dl>
              {list.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          ) : (
            <p className="muted">Fill in the form to build your brief.</p>
          )}
        </article>
        <div className="row tl-noprint">
          <CopyButton text={plain} label="Copy as text" />
          <button
            type="button"
            className="btn soft sm"
            onClick={() => {
              touch();
              document.body.classList.add("tl-print-brief");
              window.print();
            }}
          >
            Print or save as PDF
          </button>
        </div>
        <p className="tl-formula" style={{ margin: 0 }}>Nothing you type here is saved or sent anywhere.</p>
      </div>
    </div>
  );
}
