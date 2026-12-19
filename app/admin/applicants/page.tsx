"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { AdminShell, downloadCsv, when } from "../AdminShell";

type A = {
  id: string; job_ref: string; job_title: string; company: string; apply_url: string | null; name: string; email: string; phone: string;
  city: string; experience: string; cv_url: string; note: string; status: string; created_at: string;
};
const ST = ["New", "Contacted", "Shortlisted", "Hired", "Not a fit"];

function wa(phone: string) {
  let d = phone.replace(/\D/g, "");
  if (d.length === 10) d = "91" + d;
  return d.length >= 11 && d.length <= 13 ? `https://wa.me/${d}` : null;
}

function Applicants({ db }: { db: SupabaseClient }) {
  const [rows, setRows] = useState<A[] | null>(null);
  const [status, setStatusFilter] = useState("all");
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const all: A[] = [];
    for (let from = 0; ; from += 1000) {
      let req = db.from("applications").select("*").order("created_at", { ascending: false }).range(from, from + 999);
      if (status !== "all") req = req.eq("status", status);
      const { data, error } = await req;
      if (error) { setMsg(error.message); return; }
      all.push(...((data as A[]) ?? []));
      if (!data || data.length < 1000) break;
    }
    setRows(all);
  }, [db, status]);
  useEffect(() => { load(); }, [load]);

  async function setStatus(id: string, s: string) {
    const { error } = await db.from("applications").update({ status: s }).eq("id", id);
    setMsg(error ? error.message : `Marked ${s}.`);
    if (!error) load();
  }

  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return (rows ?? []).filter((r) => !t || [r.name, r.email, r.phone, r.city, r.job_title, r.company].join(" ").toLowerCase().includes(t));
  }, [rows, q]);

  return (
    <>
      <div className="row" style={{ gap: 10, alignItems: "center" }}>
        <input className="sel" placeholder="Search name, email, job or company" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search applicants" />
        <select className="sel" value={status} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Status">
          <option value="all">Every status</option>{ST.map((s) => <option key={s}>{s}</option>)}
        </select>
        <button className="btn sm soft" disabled={!shown.length} onClick={() => downloadCsv("top-funnel-applicants.csv",
          ["Applied at (IST)", "Name", "Email", "Phone", "City", "Experience", "CV link", "Job", "Company", "Status", "Note", "Job link"],
          shown.map((r) => [when(r.created_at), r.name, r.email, r.phone, r.city, r.experience, r.cv_url, r.job_title, r.company, r.status, r.note, r.apply_url ?? ""]))}>Download CSV</button>
        <span className="muted">{rows ? `${shown.length} of ${rows.length}` : ""}</span>
      </div>
      {msg && <div className="note">{msg}</div>}
      <div className="tblw">
        <table className="tbl">
          <thead><tr><th>Applied</th><th>Person</th><th>Contact</th><th>Experience</th><th>Job</th><th>Status</th></tr></thead>
          <tbody>
            {shown.length ? shown.map((r) => {
              const w = r.phone ? wa(r.phone) : null;
              return (
                <tr key={r.id}>
                  <td style={{ whiteSpace: "nowrap" }}>{when(r.created_at)}</td>
                  <td><b>{r.name}</b>{r.city && <div className="muted">{r.city}</div>}{r.note && <div className="muted">“{r.note}”</div>}</td>
                  <td>
                    <a href={`mailto:${r.email}`}>{r.email}</a>
                    {r.phone && <div>{w ? <a href={w} target="_blank" rel="noopener noreferrer">{r.phone}</a> : r.phone}</div>}
                    {r.cv_url && <div><a href={r.cv_url} target="_blank" rel="noopener noreferrer nofollow">CV</a></div>}
                  </td>
                  <td>{r.experience || "—"}</td>
                  <td>{r.job_title}<div className="muted">{r.company}</div></td>
                  <td>
                    <select className="sel" value={r.status} onChange={(e) => setStatus(r.id, e.target.value)} aria-label={`Status for ${r.name}`}>
                      {ST.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              );
            }) : <tr><td colSpan={6} className="muted">{rows ? "No applications yet." : "Loading…"}</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function Page() {
  return <AdminShell title="Applicants" intro="Everyone who filled in the apply form, with their details. Apply clicks without the form are on the Applies page.">{(db) => <Applicants db={db} />}</AdminShell>;
}
