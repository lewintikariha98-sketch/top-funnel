"use client";
import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { AdminShell, downloadCsv, when, type Ev } from "../AdminShell";
import { daysAgo, eventsSince } from "../data";

function Applies({ db }: { db: SupabaseClient }) {
  const [days, setDays] = useState(30);
  const [rows, setRows] = useState<Ev[] | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    setRows(null);
    eventsSince(db, daysAgo(days), ["apply_click"]).then((r) => { setRows(r.rows); setErr(r.error ?? ""); });
  }, [db, days]);

  const csv = () => downloadCsv(`top-funnel-applies-${days}d.csv`, ["When (IST)", "Job", "Company", "Category", "Level", "Method", "Listing", "Visitor"],
    (rows ?? []).map((e) => [when(e.created_at), e.params.job_title, e.params.company, e.params.job_category, e.params.job_level, e.params.method, e.params.listing_type, e.visitor]));

  return (
    <>
      <div className="row" style={{ gap: 10, alignItems: "center" }}>
        <select className="sel" value={days} onChange={(e) => setDays(Number(e.target.value))} aria-label="Period">
          <option value={7}>Last 7 days</option><option value={30}>Last 30 days</option><option value={90}>Last 90 days</option><option value={400}>Everything</option>
        </select>
        <button className="btn sm soft" onClick={csv} disabled={!rows?.length}>Download CSV</button>
        <span className="muted">{rows ? `${rows.length} applies` : "Loading…"}</span>
      </div>
      <p className="muted" style={{ margin: 0 }}>An apply is a click on Apply. The application itself happens on the employer's site or email, so Top Funnel can't see whether it was finished.</p>
      {err && <div className="note err">{err}</div>}
      <div className="tblw">
        <table className="tbl">
          <thead><tr><th>When (IST)</th><th>Job</th><th>Company</th><th>Level</th><th>How</th><th>Visitor</th></tr></thead>
          <tbody>
            {rows?.length ? rows.map((e) => (
              <tr key={e.id}>
                <td>{when(e.created_at)}</td><td>{e.params.job_title ?? "—"}</td><td>{e.params.company ?? "—"}</td>
                <td>{e.params.job_level ?? ""}</td><td>{e.params.method ?? ""}{e.params.listing_type === "sample" ? " (sample job)" : ""}</td>
                <td className="muted">{(e.visitor ?? "").slice(0, 6)}</td>
              </tr>
            )) : <tr><td colSpan={6} className="muted">{rows ? "No applies in this period." : "Loading…"}</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function Page() {
  return <AdminShell title="Applies" intro="Every click on Apply, newest first.">{(db) => <Applies db={db} />}</AdminShell>;
}
