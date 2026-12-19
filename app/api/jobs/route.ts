import { createClient } from "@supabase/supabase-js";
import { supabaseKey, supabaseReady, supabaseUrl } from "@/lib/supabase";
import { ago, type Job } from "@/lib/jobs";
import { jobPath } from "@/lib/seo";

export const revalidate = 60;

/** Approved jobs in the shape the site's job cards already use. */
export async function GET() {
  if (!supabaseReady) return Response.json({ live: false, jobs: [] });
  const db = createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false } });
  const { data, error } = await db
    .from("jobs")
    .select("id,title,company,location,remote,salary,category,level,description,apply_url,color,created_at")
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .limit(400);
  if (error) return Response.json({ live: false, jobs: [], error: "Could not load jobs" }, { status: 502 });
  const jobs = (data as Job[]).map((j) => ({
    id: "db-" + j.id,
    t: j.title,
    c: j.company,
    l: j.location,
    r: j.remote,
    s: j.salary,
    k: j.category,
    lv: j.level,
    col: j.color,
    d: ago(j.created_at),
    desc: j.description,
    url: j.apply_url,
    p: jobPath(j),
  }));
  return Response.json({ live: true, jobs });
}
