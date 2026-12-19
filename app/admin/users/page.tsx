"use client";
import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { AdminShell, downloadCsv, when } from "../AdminShell";

type S = { id: string; email: string; status: string; created_at: string };
type U = { id: string; email: string; provider: string; created_at: string; last_sign_in_at: string | null; is_admin: boolean };

function Users({ db }: { db: SupabaseClient }) {
  const [rows, setRows] = useState<U[] | null>(null);
  const [err, setErr] = useState("");
  const [subs, setSubs] = useState<S[] | null>(null);
  useEffect(() => { db.rpc("admin_users").then(({ data, error }) => { if (error) setErr(error.message); setRows((data as U[]) ?? []); }); }, [db]);
  useEffect(() => { db.from("newsletter_signups").select("id,email,status,created_at").order("created_at", { ascending: false }).limit(5000).then(({ data, error }) => { if (error) setErr(error.message); setSubs((data as S[]) ?? []); }); }, [db]);
  return (
    <>
      <div className="row" style={{ gap: 10, alignItems: "center" }}>
        <button className="btn sm soft" disabled={!rows?.length} onClick={() => downloadCsv("top-funnel-sign-ups.csv", ["Email", "Signed up (IST)", "Last sign-in (IST)", "Method", "Admin"], (rows ?? []).map((u) => [u.email, when(u.created_at), u.last_sign_in_at ? when(u.last_sign_in_at) : "", u.provider, u.is_admin ? "yes" : ""]))}>Download CSV</button>
        <span className="muted">{rows ? `${rows.length} accounts` : "Loading…"}</span>
      </div>
      {err && <div className="note err">{err}</div>}
      <div className="tblw">
        <table className="tbl">
          <thead><tr><th>Email</th><th>Signed up</th><th>Last sign-in</th><th>Method</th><th></th></tr></thead>
          <tbody>
            {rows?.length ? rows.map((u) => (
              <tr key={u.id}><td>{u.email}</td><td>{when(u.created_at)}</td><td>{u.last_sign_in_at ? when(u.last_sign_in_at) : "Never"}</td><td>{u.provider}</td><td>{u.is_admin && <span className="tag">Admin</span>}</td></tr>
            )) : <tr><td colSpan={5} className="muted">{rows ? "No accounts yet." : "Loading…"}</td></tr>}
          </tbody>
        </table>
      </div>

      <div className="row" style={{ gap: 10, alignItems: "center", marginTop: 12 }}>
        <h2 style={{ margin: 0 }}>Newsletter sign-ups</h2>
        <button className="btn sm soft" disabled={!subs?.length} onClick={() => downloadCsv("top-funnel-newsletter.csv", ["Email", "Signed up (IST)", "Status"], (subs ?? []).map((x) => [x.email, when(x.created_at), x.status]))}>Download CSV</button>
        <span className="muted">{subs ? `${subs.filter((x) => x.status === "subscribed").length} subscribed` : ""}</span>
      </div>
      <div className="tblw">
        <table className="tbl">
          <thead><tr><th>Email</th><th>Signed up</th><th>Status</th></tr></thead>
          <tbody>
            {subs?.length ? subs.map((x) => <tr key={x.id}><td>{x.email}</td><td>{when(x.created_at)}</td><td>{x.status}</td></tr>)
              : <tr><td colSpan={3} className="muted">{subs ? "No newsletter sign-ups yet." : "Loading…"}</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function Page() {
  return <AdminShell title="Sign-ups" intro="Everyone who has made an account, and everyone on the Sunday Funnel newsletter list.">{(db) => <Users db={db} />}</AdminShell>;
}
