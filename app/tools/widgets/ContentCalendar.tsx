"use client";

import { useMemo, useState } from "react";
import { CopyButton, Field, fmtNum, num, ok, useToolUse } from "./shared";

const CHANNELS = ["Instagram", "LinkedIn", "YouTube", "X", "Facebook", "WhatsApp channel", "Blog", "Newsletter"];
const MAX_WEEKS = 26;
const MAX_ROWS = 1000;

type Post = { date: string; day: string; week: number; channel: string; pillar: string; t: number };

const DAY_MS = 864e5;
const fmtDate = (t: number) => new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const fmtDay = (t: number) => new Date(t).toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" });
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

type Built = { posts: Post[]; error: string; capped: boolean };
const fail = (error: string): Built => ({ posts: [], error, capped: false });
const splitPillars = (s: string) => s.split("\n").map((p) => p.trim()).filter(Boolean);

function build(start: string, weeks: number, perWeek: Record<string, string>, picked: string[], pillars: string[]): Built {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(start);
  if (!m) return fail("Pick a start date.");
  if (!ok(weeks) || weeks < 1) return fail("Plan at least one week.");
  if (weeks > MAX_WEEKS) return fail(`Plan up to ${MAX_WEEKS} weeks at a time.`);
  if (!picked.length) return fail("Pick at least one channel.");
  if (!pillars.length) return fail("Add at least one content pillar.");
  const t0 = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  const raw: Omit<Post, "pillar">[] = [];
  for (let w = 0; w < weeks; w++) {
    for (const ch of picked) {
      const n = Math.floor(num(perWeek[ch] ?? ""));
      if (!ok(n) || n <= 0) continue;
      const count = Math.min(n, 14);
      for (let i = 0; i < count; i++) {
        const offset = Math.floor((i * 7) / count);
        const t = t0 + (w * 7 + offset) * DAY_MS;
        raw.push({ t, date: iso(t), day: fmtDay(t), week: w + 1, channel: ch });
      }
    }
  }
  if (!raw.length) return fail("Set at least one post a week for a channel.");
  raw.sort((a, b) => a.t - b.t || picked.indexOf(a.channel) - picked.indexOf(b.channel));
  const posts = raw.slice(0, MAX_ROWS).map((p, i) => ({ ...p, pillar: pillars[i % pillars.length] }));
  return { posts, error: "", capped: raw.length > MAX_ROWS };
}

const csvCell = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);

export default function ContentCalendar() {
  const touch = useToolUse("content-calendar-generator");
  const [start, setStart] = useState("2027-01-04");
  const [weeks, setWeeks] = useState("4");
  const [picked, setPicked] = useState<string[]>(["Instagram", "LinkedIn"]);
  const [perWeek, setPerWeek] = useState<Record<string, string>>({ Instagram: "3", LinkedIn: "2" });
  const [pillarText, setPillarText] = useState("Quick tips\nBehind the scenes\nStudent stories\nMyths and mistakes");

  const pillars = splitPillars(pillarText);
  const res = useMemo(() => build(start, Math.floor(num(weeks)), perWeek, picked, splitPillars(pillarText)), [start, weeks, perWeek, picked, pillarText]);

  const toggle = (c: string) => {
    touch();
    setPicked((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));
    setPerWeek((p) => (p[c] ? p : { ...p, [c]: "2" }));
  };

  const header = ["Date", "Day", "Week", "Channel", "Pillar", "Topic", "Format", "Status"];
  const rowsOut = res.posts.map((p) => [p.date, p.day, String(p.week), p.channel, p.pillar, "", "", ""]);
  const csv = [header, ...rowsOut].map((r) => r.map(csvCell).join(",")).join("\r\n");
  const tsv = [header, ...rowsOut].map((r) => r.join("\t")).join("\n");

  const download = () => {
    touch();
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `content-calendar-${start || "plan"}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="tl-tool card">
      <div className="tl-fields c2">
        <label>Start date<input type="date" value={start} onChange={(e) => { touch(); setStart(e.target.value); }} /></label>
        <Field label="Weeks to plan" hint={`up to ${MAX_WEEKS}`} value={weeks} onChange={(x) => { touch(); setWeeks(x); }} inputMode="numeric" />
      </div>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 8 }}>Channels</legend>
        <div className="tl-chips">
          {CHANNELS.map((c) => (
            <button key={c} type="button" className="tl-chip" aria-pressed={picked.includes(c)} onClick={() => toggle(c)}>{c}</button>
          ))}
        </div>
      </fieldset>
      {picked.length > 0 && (
        <div className="tl-fields c3">
          {picked.map((c) => (
            <Field key={c} label={`${c} posts a week`} value={perWeek[c] ?? ""} onChange={(x) => { touch(); setPerWeek((p) => ({ ...p, [c]: x })); }} inputMode="numeric" />
          ))}
        </div>
      )}
      <label>
        <span>Content pillars <small>one per line</small></span>
        <textarea value={pillarText} style={{ minHeight: 110 }} onChange={(e) => { touch(); setPillarText(e.target.value); }} />
      </label>

      <div className="tl-out" aria-live="polite">
        <h3>Your calendar</h3>
        {res.error ? (
          <p className="note err" style={{ margin: 0 }}>{res.error}</p>
        ) : (
          <>
            <p className="muted" style={{ margin: 0 }}>
              {fmtNum(res.posts.length)} posts from {fmtDate(res.posts[0].t)} to {fmtDate(res.posts[res.posts.length - 1].t)}, rotating {pillars.length} {pillars.length === 1 ? "pillar" : "pillars"}.
              {res.capped && ` Showing the first ${fmtNum(MAX_ROWS)} posts.`}
            </p>
            <div className="row">
              <button type="button" className="btn sm" onClick={download}>Download CSV</button>
              <CopyButton text={tsv} label="Copy for Sheets" className="btn soft sm" />
            </div>
            <div className="tl-table-wrap" tabIndex={0} aria-label="Calendar table, scrollable">
              <table className="tl-table">
                <caption className="tl-sr">Content calendar</caption>
                <thead>
                  <tr><th scope="col">Date</th><th scope="col">Day</th><th scope="col">Channel</th><th scope="col">Pillar</th></tr>
                </thead>
                <tbody>
                  {res.posts.map((p, i) => (
                    <tr key={i}>
                      <td className="nw">{fmtDate(p.t)}</td>
                      <td>{p.day}</td>
                      <td>{p.channel}</td>
                      <td>{p.pillar}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        <p className="tl-formula" style={{ margin: 0 }}>
          Posts for each channel are spaced as evenly as possible across each 7 day block from your start date, and pillars rotate in order across all posts. The CSV adds empty Topic, Format and Status columns for you to fill in. Nothing is saved, so download before you leave.
        </p>
      </div>
    </div>
  );
}
