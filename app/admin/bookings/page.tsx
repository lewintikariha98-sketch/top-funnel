"use client";
import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { AdminShell, downloadCsv, when } from "../AdminShell";

type B = { id: string; name: string; contact: string; topic: string; day: string; time: string; note: string; status: string; created_at: string };
const ST = ["Requested", "Confirmed", "Done", "Declined"];

function contactLink(c: string) {
  if (/@/.test(c)) return { href: `mailto:${c}`, label: "Email" };
  let d = c.replace(/\D/g, "");
  if (d.length === 10) d = "91" + d;
  return d.length >= 11 && d.length <= 13 ? { href: `https://wa.me/${d}`, label: "WhatsApp" } : null;
}

function Calls({ db }: { db: SupabaseClient }) {
  const [rows, setRows] = useState<B[] | null>(null);
  const [filter, setFilter] = useState("open");
  const [msg, setMsg] = useState("");
  const load = useCallback(async () => {
    let q = db.from("bookings").select("*").order("created_at", { ascending: false }).limit(1000);
    if (filter === "open") q = q.in("status", ["Requested", "Confirmed"]);
    const { data, error } = await q;
    if (error) setMsg(error.message); else setRows((data as B[]) ?? []);
  }, [db, filter]);
  useEffect(() => { load(); }, [load]);

  async function setStatus(id: string, status: string) {
    const { error } = await db.from("bookings").update({ status }).eq("id", id);
    setMsg(error ? error.message : `Marked ${status}.`);
    if (!error) load();
  }

  return (
    <>
      <div className="row" style={{ gap: 10, alignItems: "center" }}>
        <select className="sel" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Show">
          <option value="open">Waiting or confirmed</option><option value="all">All requests</option>
        </select>
        <button className="btn sm soft" disabled={!rows?.length} onClick={() => downloadCsv("top-funnel-call-requests.csv", ["Requested at (IST)", "Name", "Contact", "Topic", "Day", "Time (IST)", "Status", "Note"], (rows ?? []).map((r) => [when(r.created_at), r.name, r.contact, r.topic, r.day, r.time, r.status, r.note]))}>Download CSV</button>
      </div>
      {msg && <div className="note">{msg}</div>}
      {rows?.length === 0 && <p className="muted">No call requests here.</p>}
      {!rows && <p className="muted">Loading…</p>}
      {rows?.map((r) => {
        const l = contactLink(r.contact);
        return (
          <article className="job" key={r.id}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <h3>{r.name}</h3>
              <select className="sel" value={r.status} onChange={(e) => setStatus(r.id, e.target.value)} aria-label={`Status for ${r.name}`}>
                {ST.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="row"><span className="tag">{r.topic}</span><span className="tag">{r.day}, {r.time} IST</span></div>
            <p style={{ margin: 0 }}>{r.contact}</p>
            {r.note && <p className="muted" style={{ margin: 0 }}>“{r.note}”</p>}
            <div className="row" style={{ alignItems: "center" }}>
              {l && <a className="btn sm" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>}
              <span className="muted">Asked {when(r.created_at)}</span>
            </div>
          </article>
        );
      })}
    </>
  );
}

export default function Page() {
  return <AdminShell title="Call requests" intro="People who booked a call with you from the site.">{(db) => <Calls db={db} />}</AdminShell>;
}
