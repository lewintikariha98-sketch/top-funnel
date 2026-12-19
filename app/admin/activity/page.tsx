"use client";
import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { AdminShell, downloadCsv, when, type Ev } from "../AdminShell";
import { daysAgo, eventsSince } from "../data";

function Activity({ db }: { db: SupabaseClient }) {
  const [name, setName] = useState("");
  const [days, setDays] = useState(7);
  const [rows, setRows] = useState<Ev[] | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => { setName(new URLSearchParams(location.search).get("name") ?? ""); }, []);
  useEffect(() => {
    setRows(null);
    eventsSince(db, daysAgo(days), undefined, 10000).then((r) => { setRows(r.rows); setErr(r.error ?? ""); });
  }, [db, days]);

  const names = [...new Set((rows ?? []).map((e) => e.name))].sort();
  const shown = (rows ?? []).filter((e) => !name || e.name === name);
  const detail = (p: Record<string, string | number>) => Object.entries(p).map(([k, v]) => `${k}: ${v}`).join(" · ");

  return (
    <>
      <div className="row" style={{ gap: 10, alignItems: "center" }}>
        <select className="sel" value={days} onChange={(e) => setDays(Number(e.target.value))} aria-label="Period">
          <option value={1}>Last 24 hours</option><option value={7}>Last 7 days</option><option value={30}>Last 30 days</option>
        </select>
        <select className="sel" value={name} onChange={(e) => setName(e.target.value)} aria-label="Action">
          <option value="">All actions</option>
          {[...new Set([...names, ...(name ? [name] : [])])].map((n) => <option key={n}>{n}</option>)}
        </select>
        <button className="btn sm soft" disabled={!shown.length} onClick={() => downloadCsv(`top-funnel-activity-${name || "all"}-${days}d.csv`, ["When (IST)", "Action", "Details", "Page", "Visitor"], shown.map((e) => [when(e.created_at), e.name, detail(e.params), e.path, e.visitor]))}>Download CSV</button>
        <span className="muted">{rows ? `${shown.length} actions` : "Loading…"}</span>
      </div>
      {err && <div className="note err">{err}</div>}
      <div className="tblw">
        <table className="tbl">
          <thead><tr><th>When (IST)</th><th>Action</th><th>Details</th><th>Page</th><th>Visitor</th></tr></thead>
          <tbody>
            {shown.length ? shown.slice(0, 1000).map((e) => (
              <tr key={e.id}><td style={{ whiteSpace: "nowrap" }}>{when(e.created_at)}</td><td>{e.name}</td><td>{detail(e.params)}</td><td className="muted">{e.path}</td><td className="muted">{(e.visitor ?? "").slice(0, 6)}</td></tr>
            )) : <tr><td colSpan={5} className="muted">{rows ? "Nothing in this period." : "Loading…"}</td></tr>}
          </tbody>
        </table>
      </div>
      {shown.length > 1000 && <p className="muted">Showing the newest 1,000. Download the CSV for all {shown.length}.</p>}
    </>
  );
}

export default function Page() {
  return <AdminShell title="All activity" intro="Every action visitors took: views, searches, filters, applies, downloads and bookings.">{(db) => <Activity db={db} />}</AdminShell>;
}
