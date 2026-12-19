"use client";
import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { AdminShell, type Ev } from "./AdminShell";
import { daysAgo, eventsSince, istDay, lastDays } from "./data";

type Counts = { pendingJobs: number; liveJobs: number; callsWaiting: number; calls30: number; signups30: number; signupsAll: number };

function Overview({ db }: { db: SupabaseClient }) {
  const [ev, setEv] = useState<Ev[] | null>(null);
  const [c, setC] = useState<Counts | null>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      const r = await eventsSince(db, daysAgo(30));
      if (r.error) setErr(r.error);
      setEv(r.rows);
      const head = { count: "exact" as const, head: true };
      const [pj, lj, cw, c30, users] = await Promise.all([
        db.from("jobs").select("id", head).eq("status", "pending"),
        db.from("jobs").select("id", head).eq("status", "approved"),
        db.from("bookings").select("id", head).eq("status", "Requested"),
        db.from("bookings").select("id", head).gte("created_at", daysAgo(30)),
        db.rpc("admin_users"),
      ]);
      const u = (users.data as { created_at: string }[] | null) ?? [];
      setC({
        pendingJobs: pj.count ?? 0,
        liveJobs: lj.count ?? 0,
        callsWaiting: cw.count ?? 0,
        calls30: c30.count ?? 0,
        signups30: u.filter((x) => x.created_at >= daysAgo(30)).length,
        signupsAll: u.length,
      });
    })();
  }, [db]);

  if (!ev || !c) return <p className="muted">Loading the last 30 days…</p>;

  const since7 = daysAgo(7);
  const in7 = ev.filter((e) => e.created_at >= since7);
  const visitors = (rows: Ev[]) => new Set(rows.map((e) => e.visitor).filter(Boolean)).size;
  const count = (rows: Ev[], name: string) => rows.filter((e) => e.name === name).length;

  const days = lastDays(30);
  const perDay = (pick: (e: Ev) => boolean, unique = false) =>
    days.map((d) => {
      const r = ev.filter((e) => istDay(e.created_at) === d && pick(e));
      return unique ? visitors(r) : r.length;
    });
  const visitorsByDay = perDay(() => true, true);
  const appliesByDay = perDay((e) => e.name === "apply_click");

  const byJob = new Map<string, number>();
  for (const e of ev) if (e.name === "apply_click") {
    const k = `${e.params.job_title ?? "Unknown job"} · ${e.params.company ?? ""}`;
    byJob.set(k, (byJob.get(k) ?? 0) + 1);
  }
  const topJobs = [...byJob].sort((a, b) => b[1] - a[1]).slice(0, 10);

  const names = new Map<string, [number, number]>();
  for (const e of ev) {
    const v = names.get(e.name) ?? [0, 0];
    v[1]++;
    if (e.created_at >= since7) v[0]++;
    names.set(e.name, v);
  }
  const eventRows = [...names].sort((a, b) => b[1][1] - a[1][1]);

  const tiles: [string, number, string, string?][] = [
    ["Visitors", visitors(in7), `${visitors(ev)} in 30 days`],
    ["Job views", count(in7, "job_view"), `${count(ev, "job_view")} in 30 days`],
    ["Applications", count(in7, "application_submit"), `${count(ev, "application_submit")} in 30 days`, "/admin/applicants"],
    ["Apply clicks", count(in7, "apply_click"), `${count(ev, "apply_click")} in 30 days`, "/admin/applies"],
    ["CV downloads", count(in7, "cv_template_download"), `${count(ev, "cv_template_download")} in 30 days`],
    ["Calls waiting", c.callsWaiting, `${c.calls30} requested in 30 days`, "/admin/bookings"],
    ["Sign-ups", c.signups30, `in 30 days, ${c.signupsAll} total`, "/admin/users"],
    ["Jobs to review", c.pendingJobs, `${c.liveJobs} live now`, "/admin/jobs"],
  ];

  return (
    <>
      {err && <div className="note err">{err}</div>}
      <p className="muted" style={{ margin: 0 }}>Big numbers are the last 7 days, except calls waiting, sign-ups and jobs.</p>
      <div className="stats">
        {tiles.map(([label, n, sub, href]) => {
          const body = (<><span>{label}</span><b>{n.toLocaleString("en-IN")}</b><span>{sub}</span></>);
          return href ? <a key={label} className="stat" href={href} style={{ color: "inherit", textDecoration: "none" }}>{body}</a> : <div key={label} className="stat">{body}</div>;
        })}
      </div>

      <div className="stats" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        <Bars title="Visitors per day" values={visitorsByDay} days={days} />
        <Bars title="Applies per day" values={appliesByDay} days={days} />
      </div>

      <h2 style={{ margin: "8px 0 0" }}>Most applied-to jobs, last 30 days</h2>
      <div className="tblw">
        <table className="tbl">
          <thead><tr><th>Job</th><th className="n">Applies</th></tr></thead>
          <tbody>
            {topJobs.length ? topJobs.map(([k, n]) => <tr key={k}><td>{k}</td><td className="n">{n}</td></tr>) : <tr><td colSpan={2} className="muted">No applies yet.</td></tr>}
          </tbody>
        </table>
      </div>

      <h2 style={{ margin: "8px 0 0" }}>Every tracked action</h2>
      <div className="tblw">
        <table className="tbl">
          <thead><tr><th>Action</th><th className="n">7 days</th><th className="n">30 days</th></tr></thead>
          <tbody>
            {eventRows.length ? eventRows.map(([k, [a, b]]) => <tr key={k}><td><a href={`/admin/activity?name=${k}`}>{k}</a></td><td className="n">{a}</td><td className="n">{b}</td></tr>) : <tr><td colSpan={3} className="muted">Nothing tracked yet. Actions start showing once the site is used.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Bars({ title, values, days }: { title: string; values: number[]; days: string[] }) {
  const max = Math.max(1, ...values);
  const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
  return (
    <div className="stat">
      <span>{title}, last 30 days</span>
      <b style={{ fontSize: 22 }}>{values.reduce((a, b) => a + b, 0).toLocaleString("en-IN")}</b>
      <div className="bars" role="img" aria-label={`${title}: ${values.join(", ")}`}>
        {values.map((v, i) => <i key={days[i]} style={{ height: `${(v / max) * 100}%` }} data-t={`${fmt(days[i])}: ${v}`} />)}
      </div>
      <span style={{ display: "flex", justifyContent: "space-between" }}><span>{fmt(days[0])}</span><span>{fmt(days[days.length - 1])}</span></span>
    </div>
  );
}

export default function Page() {
  return <AdminShell title="Overview" intro="What visitors did on Top Funnel.">{(db) => <Overview db={db} />}</AdminShell>;
}
