"use client";
import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { AdminShell, when } from "../AdminShell";

type JobRes = { source: string; found: number; kept: number; added: number; updated: number; closed: number; error?: string };
type FeedRes = { source: string; found: number; added: number; error?: string };
type Art = { id: string; kind: string; source: string; title: string; url: string; status: string; published_at: string | null; created_at: string };

function Imports({ db }: { db: SupabaseClient }) {
  const [busy, setBusy] = useState("");
  const [jobs, setJobs] = useState<JobRes[] | null>(null);
  const [feeds, setFeeds] = useState<FeedRes[] | null>(null);
  const [msg, setMsg] = useState("");
  const [arts, setArts] = useState<Art[] | null>(null);
  const [kind, setKind] = useState("case");

  const loadArts = useCallback(async () => {
    const { data, error } = await db.from("articles").select("id,kind,source,title,url,status,published_at,created_at").eq("kind", kind).order("published_at", { ascending: false, nullsFirst: false }).limit(300);
    if (error) setMsg(error.message); else setArts((data as Art[]) ?? []);
  }, [db, kind]);
  useEffect(() => { loadArts(); }, [loadArts]);

  async function run(k: "jobs" | "articles") {
    setBusy(k); setMsg("");
    try {
      const r = await fetch("/api/admin/import", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind: k }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Import failed");
      if (k === "jobs") setJobs(d.jobs); else { setFeeds(d.articles); loadArts(); }
    } catch (e) { setMsg(e instanceof Error ? e.message : "Import failed"); }
    setBusy("");
  }

  async function toggle(a: Art) {
    const status = a.status === "live" ? "hidden" : "live";
    const { error } = await db.from("articles").update({ status }).eq("id", a.id);
    if (error) setMsg(error.message); else loadArts();
  }

  const sum = (rows: JobRes[], k: keyof JobRes) => rows.reduce((s, r) => s + (Number(r[k]) || 0), 0);

  return (
    <>
      <div className="note">The import runs by itself every morning at 6:00 IST. Use these buttons to run it now. Jobs come from public company job boards and remote job boards; only marketing roles in India or remote roles open to India are kept, and they go live straight away. Hide any that don't fit from the Jobs page.</div>
      <div className="row" style={{ gap: 10 }}>
        <button className="btn sm" disabled={!!busy} onClick={() => run("jobs")}>{busy === "jobs" ? "Importing jobs… (up to a minute)" : "Import jobs now"}</button>
        <button className="btn sm soft" disabled={!!busy} onClick={() => run("articles")}>{busy === "articles" ? "Importing…" : "Import case studies and news now"}</button>
      </div>
      {msg && <div className="note err">{msg}</div>}

      {jobs && (
        <>
          <h2 style={{ margin: "6px 0 0" }}>Job import: {sum(jobs, "added")} new, {sum(jobs, "updated")} refreshed, {sum(jobs, "closed")} closed</h2>
          <div className="tblw">
            <table className="tbl">
              <thead><tr><th>Source</th><th className="n">Jobs on board</th><th className="n">Kept</th><th className="n">New</th><th className="n">Closed</th><th>Problem</th></tr></thead>
              <tbody>{jobs.map((r) => <tr key={r.source}><td>{r.source}</td><td className="n">{r.found}</td><td className="n">{r.kept}</td><td className="n">{r.added}</td><td className="n">{r.closed}</td><td className="muted">{r.error ?? ""}</td></tr>)}</tbody>
            </table>
          </div>
        </>
      )}

      {feeds && (
        <div className="tblw">
          <table className="tbl">
            <thead><tr><th>Feed</th><th className="n">Recent items</th><th className="n">New</th><th>Problem</th></tr></thead>
            <tbody>{feeds.map((r) => <tr key={r.source}><td>{r.source}</td><td className="n">{r.found}</td><td className="n">{r.added}</td><td className="muted">{r.error ?? ""}</td></tr>)}</tbody>
          </table>
        </div>
      )}

      <div className="row" style={{ gap: 10, alignItems: "center", marginTop: 8 }}>
        <h2 style={{ margin: 0 }}>Imported articles</h2>
        <select className="sel" value={kind} onChange={(e) => setKind(e.target.value)} aria-label="Kind">
          <option value="case">Case studies</option><option value="news">News</option>
        </select>
      </div>
      <div className="tblw">
        <table className="tbl">
          <thead><tr><th>Title</th><th>Source</th><th>Published</th><th></th></tr></thead>
          <tbody>
            {arts?.length ? arts.map((a) => (
              <tr key={a.id} style={{ opacity: a.status === "live" ? 1 : 0.5 }}>
                <td><a href={a.url} target="_blank" rel="noopener noreferrer">{a.title}</a></td><td>{a.source}</td>
                <td style={{ whiteSpace: "nowrap" }}>{when(a.published_at ?? a.created_at)}</td>
                <td><button className="btn sm soft" onClick={() => toggle(a)}>{a.status === "live" ? "Hide" : "Show"}</button></td>
              </tr>
            )) : <tr><td colSpan={4} className="muted">{arts ? "Nothing imported yet. Press Import case studies and news now." : "Loading…"}</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function Page() {
  return <AdminShell title="Imports" intro="Jobs and articles pulled in from other sites.">{(db) => <Imports db={db} />}</AdminShell>;
}
