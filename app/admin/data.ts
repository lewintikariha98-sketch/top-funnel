"use client";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Ev } from "./AdminShell";

/** Supabase returns at most 1,000 rows a request, so read events in pages. */
export async function eventsSince(db: SupabaseClient, sinceIso: string, names?: string[], max = 20000): Promise<{ rows: Ev[]; error?: string }> {
  const rows: Ev[] = [];
  for (let from = 0; from < max; from += 1000) {
    let q = db.from("events").select("id,name,params,path,visitor,user_id,created_at").gte("created_at", sinceIso).order("created_at", { ascending: false }).range(from, from + 999);
    if (names?.length) q = q.in("name", names);
    const { data, error } = await q;
    if (error) return { rows, error: error.message };
    rows.push(...((data as Ev[]) ?? []));
    if (!data || data.length < 1000) break;
  }
  return { rows };
}

export const daysAgo = (n: number) => new Date(Date.now() - n * 864e5).toISOString();

/** Last n days as YYYY-MM-DD in India time, oldest first. */
export function lastDays(n: number): string[] {
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) out.push(istDay(new Date(Date.now() - i * 864e5).toISOString()));
  return out;
}
export const istDay = (iso: string) => new Date(new Date(iso).getTime() + 5.5 * 36e5).toISOString().slice(0, 10);
