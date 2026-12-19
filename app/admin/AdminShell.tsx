"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import { browserClient } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import { NotConfigured } from "../NotConfigured";

const NAV = [
  ["/admin", "Overview"],
  ["/admin/applicants", "Applicants"],
  ["/admin/applies", "Applies"],
  ["/admin/bookings", "Calls"],
  ["/admin/activity", "All activity"],
  ["/admin/users", "Sign-ups"],
  ["/admin/jobs", "Jobs"],
  ["/admin/imports", "Imports"],
] as const;

/** Shows children only to signed-in admins, with the admin menu above. */
export function AdminShell(p: { title: string; intro?: string; children: (db: SupabaseClient) => React.ReactNode }) {
  const db = browserClient();
  const user = useUser();
  const path = usePathname();
  const [isAdmin, setIsAdmin] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    if (!db || !user) return;
    db.rpc("is_admin").then(({ data }) => setIsAdmin(data === true));
  }, [db, user]);

  if (!db) return <NotConfigured />;
  if (user === undefined || (user && isAdmin === undefined)) return <p className="muted">Loading…</p>;
  if (user === null)
    return (
      <div className="card rise">
        <h1>Admin</h1>
        <p className="lede">Sign in to see applies, call requests, sign-ups and job posts.</p>
        <a className="btn" href={`/login?next=${encodeURIComponent(path || "/admin")}`}>Sign in</a>
      </div>
    );
  if (!isAdmin)
    return (
      <div className="card rise">
        <h1>Admin</h1>
        <p className="lede">{user.email} isn't an admin yet. An existing admin can add this account in Supabase (see the README), then reload.</p>
      </div>
    );

  return (
    <div className="awide grid" style={{ gap: 18 }}>
      <nav className="anav" aria-label="Admin">
        {NAV.map(([href, label]) => (
          <a key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</a>
        ))}
      </nav>
      <div>
        <h1 style={{ marginBottom: 4 }}>{p.title}</h1>
        {p.intro && <p className="lede" style={{ margin: 0 }}>{p.intro}</p>}
      </div>
      {p.children(db)}
    </div>
  );
}

export const when = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

/** Downloads rows as a CSV file. Cells that start like a formula are made safe for spreadsheets. */
export function downloadCsv(filename: string, header: string[], rows: (string | number | null | undefined)[][]) {
  const cell = (v: unknown) => {
    let s = String(v ?? "");
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  };
  const csv = [header, ...rows].map((r) => r.map(cell).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export type Ev = { id: string; name: string; params: Record<string, string | number>; path: string | null; visitor: string | null; user_id: string | null; created_at: string };
