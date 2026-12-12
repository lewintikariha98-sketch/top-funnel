"use client";
import { useCallback, useEffect, useState } from "react";
import { browserClient } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import { ago, type Job } from "@/lib/jobs";
import { NotConfigured } from "../NotConfigured";
import { track } from "@/lib/track";

type Row = Job & { job_contacts: { contact_name: string; contact_email: string } | null };
type Tab = "pending" | "approved" | "rejected";

export default function Admin() {
  const db = browserClient();
  const user = useUser();
  const [isAdmin, setIsAdmin] = useState<boolean | undefined>(undefined);
  const [tab, setTab] = useState<Tab>("pending");
  const [rows, setRows] = useState<Row[]>([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!db || !user) return;
    db.from("admins").select("user_id").eq("user_id", user.id).maybeSingle().then(({ data }) => setIsAdmin(Boolean(data)));
  }, [db, user]);

  const load = useCallback(async () => {
    if (!db || !isAdmin) return;
    const { data, error } = await db.from("jobs").select("*, job_contacts(contact_name, contact_email)").eq("status", tab).order("created_at", { ascending: tab === "pending" });
    if (error) setMsg(error.message); else setRows((data as Row[]) ?? []);
  }, [db, isAdmin, tab]);
  useEffect(() => { load(); }, [load]);

  if (!db) return <NotConfigured />;
  if (user === undefined || (user && isAdmin === undefined)) return <p className="muted">Loading…</p>;
  if (user === null) return <div className="card"><h1>Admin</h1><p className="lede">Sign in to review job posts.</p><a className="btn" href="/login?next=/admin">Sign in</a></div>;
  if (!isAdmin) return <div className="card"><h1>Admin</h1><p className="lede">{user.email} isn't an admin. Add this account in Supabase (see the README), then reload.</p></div>;

  async function review(id: string, status: Tab) {
    const { error } = await db!.from("jobs").update({ status, reviewed_at: new Date().toISOString() }).eq("id", id);
    if (error) setMsg(error.message); else { track("job_review", { review_status: status }); setMsg(status === "approved" ? "Approved. It's live on the site within a minute." : "Moved."); load(); }
  }

  return (
    <div className="grid" style={{ gap: 20 }}>
      <div>
        <h1>Review jobs</h1>
        <p className="lede" style={{ marginBottom: 0 }}>Approve roles that are real, paid and open to the level they claim.</p>
      </div>
      <div className="tabs" role="group" aria-label="Status">
        {(["pending", "approved", "rejected"] as Tab[]).map((t) => (
          <button key={t} aria-pressed={tab === t} onClick={() => { setTab(t); setMsg(""); }}>
            {t === "pending" ? "In review" : t === "approved" ? "Live" : "Rejected"}
          </button>
        ))}
      </div>
      {msg && <div className="note">{msg}</div>}
      {rows.length === 0 && <p className="muted">Nothing here.</p>}
      {rows.map((j) => (
        <article className="job rise" key={j.id}>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <h3>{j.title} · {j.company}</h3>
            <span className="muted">{ago(j.created_at)} ago</span>
          </div>
          <div className="row">
            <span className="tag">{j.level}</span><span className="tag">{j.category}</span>
            <span className="tag">{j.location}{j.remote ? " · Remote" : ""}</span><span className="tag">{j.salary}</span>
          </div>
          <p>{j.description}</p>
          <div className="muted">
            Apply: <a href={j.apply_url} target="_blank" rel="noopener noreferrer">{j.apply_url.replace(/^mailto:/, "")}</a>
            {j.job_contacts && <> · Posted by {j.job_contacts.contact_name} (<a href={`mailto:${j.job_contacts.contact_email}`}>{j.job_contacts.contact_email}</a>)</>}
          </div>
          <div className="row">
            {j.status !== "approved" && <button className="btn ok" onClick={() => review(j.id, "approved")}>Approve</button>}
            {j.status !== "rejected" && <button className="btn bad" onClick={() => review(j.id, "rejected")}>Reject</button>}
            {j.status !== "pending" && <button className="btn soft" onClick={() => review(j.id, "pending")}>Back to review</button>}
          </div>
        </article>
      ))}
    </div>
  );
}
