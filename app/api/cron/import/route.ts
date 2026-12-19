import { serviceClient } from "@/lib/server";
import { importJobs } from "@/lib/import/jobs";
import { importArticles } from "@/lib/import/articles";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

/** Vercel runs this every morning (see vercel.json). Needs CRON_SECRET and SUPABASE_SERVICE_ROLE_KEY set in Vercel. */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return new Response("Unauthorized", { status: 401 });
  const db = serviceClient();
  if (!db) return Response.json({ error: "SUPABASE_SERVICE_ROLE_KEY isn't set in Vercel" }, { status: 503 });
  const [jobs, articles] = await Promise.all([
    importJobs(db).catch((e) => ({ error: String(e) })),
    importArticles(db).catch((e) => ({ error: String(e) })),
  ]);
  return Response.json({ jobs, articles });
}
