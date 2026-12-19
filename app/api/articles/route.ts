import { createClient } from "@supabase/supabase-js";
import { supabaseKey, supabaseReady, supabaseUrl } from "@/lib/supabase";

export const revalidate = 600;

type A = { id: string; kind: "case" | "news"; source: string; title: string; url: string; excerpt: string; tag: string | null; published_at: string | null };

const day = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }) : "");

/** Imported case studies and news, in the shape the homepage cards use. */
export async function GET() {
  if (!supabaseReady) return Response.json({ live: false, cases: [], news: [] });
  const db = createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false } });
  const { data, error } = await db.from("articles").select("id,kind,source,title,url,excerpt,tag,published_at").eq("status", "live").order("published_at", { ascending: false, nullsFirst: false }).limit(120);
  if (error) return Response.json({ live: false, cases: [], news: [] });
  const rows = (data ?? []) as A[];
  return Response.json({
    live: rows.length > 0,
    cases: rows.filter((a) => a.kind === "case").slice(0, 40).map((a) => ({ b: a.title, i: a.tag ?? "", d: day(a.published_at), l: a.excerpt, s: a.source, u: a.url })),
    news: rows.filter((a) => a.kind === "news").slice(0, 30).map((a) => ({ h: a.title, f: a.excerpt, d: day(a.published_at), s: a.source, t: a.tag ?? "News", u: a.url })),
  });
}
