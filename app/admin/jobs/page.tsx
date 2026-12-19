"use client";
import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { ago, type Job } from "@/lib/jobs";
import { track } from "@/lib/track";
import { AdminShell } from "../AdminShell";

type Row = Job & { source: string | null; job_contacts: { contact_name: string; contact_email: string } | null };
type Tab = "pending" | "approved" | "rejected" | "closed";
const LABEL: Record<Tab, string> = { pending: "In review", approved: "Live", rejected: "Rejected", closed: "Closed at source" };

function Jobs({ db }: { db: SupabaseClient }) {
  const [tab, setTab] = useState<Tab>("pending");
  const [origin, setOrigin] = useState<"all" | "posted" | "imported">("all");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    let q = db.from("jobs").select("*, job_contacts(contact_name, contact_email)").eq("status", tab).order("created_at", { ascending: tab === "pending" }).limit(500);
    if (origin === "posted") q = q.is("source", null);
    if (origin === "imported") q = q.not("source", "is", null);
    const { data, error } = await q;
    if (error) setMsg(error.message); else setRows((data as Row[]) ?? []);
  }, [db, tab, origin]);
  useEffect(() => { load(); }, [load]);

  async function review(id: string, status: Tab) {
    const { error } = await db.from("jobs").update({ status, reviewed_at: new Date().toISOString() }).eq("id", id);
    if (error) setMsg(error.message);
    else { track("job_review", { review_status: status }); setMsg(status === "approved" ? "Approved. It's live on the site within a minute." : "Moved."); load(); }
  }

  return (
    <>
      <div className="row" style={{ gap: 10, alignItems: "center" }}>
        <div className="tabs" role="group" aria-label="Status" style={{ margin: 0, flexWrap: "wrap" }}>
          {(Object.keys(LABEL) as Tab[]).map((t) => (
            <button key={t} aria-pressed={tab === t} onClick={() => { setTab(t); setMsg(""); }}>{LABEL[t]}</button>
          ))}
        </div>
        <select className="sel" value={origin} onChange={(e) => setOrigin(e.target.value as typeof origin)} aria-label="Where from">
          <option value="all">Posted and imported</option><option value="posted">Posted on Top Funnel</option><option value="imported">Imported</option>
        </select>
        <span className="muted">{rows ? `${rows.length} jobs` : "Loading…"}</span>
      </div>
      {msg && <div className="note">{msg}</div>}
      {rows?.length === 0 && <p className="muted">Nothing here.</p>}
      {rows?.map((j) => (
        <article className="job" key={j.id}>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <h3>{j.title} · {j.company}</h3>
            <span className="muted">{ago(j.created_at)} ago</span>
          </div>
          <div className="row">
            <span className="tag">{j.level}</span><span className="tag">{j.category}</span>
            <span className="tag">{j.location}{j.remote ? " · Remote" : ""}</span><span className="tag">{j.salary}</span>
            <span className="tag">{j.source ? `Imported from ${j.source.split(":")[0]}` : "Posted on Top Funnel"}</span>
          </div>
          <p style={{ whiteSpace: "pre-line", maxHeight: 160, overflow: "auto" }}>{j.description}</p>
          <div className="muted">
            Apply: <a href={j.apply_url} target="_blank" rel="noopener noreferrer">{j.apply_url.replace(/^mailto:/, "")}</a>
            {j.job_contacts && <> · Posted by {j.job_contacts.contact_name} (<a href={`mailto:${j.job_contacts.contact_email}`}>{j.job_contacts.contact_email}</a>)</>}
          </div>
          <div className="row">
            {j.status !== "approved" && <button className="btn ok sm" onClick={() => review(j.id, "approved")}>Approve</button>}
            {j.status !== "rejected" && <button className="btn bad sm" onClick={() => review(j.id, "rejected")}>{j.source ? "Hide" : "Reject"}</button>}
            {j.status !== "pending" && !j.source && <button className="btn soft sm" onClick={() => review(j.id, "pending")}>Back to review</button>}
          </div>
        </article>
      ))}
    </>
  );
}

export default function Page() {
  return <AdminShell title="Jobs" intro="Approve posted roles that are real, paid and open to the level they claim. Imported roles go live on their own; hide any that don't fit.">{(db) => <Jobs db={db} />}</AdminShell>;
}
