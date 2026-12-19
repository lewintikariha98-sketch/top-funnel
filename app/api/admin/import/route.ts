import { adminClient } from "@/lib/server";
import { importJobs } from "@/lib/import/jobs";
import { importArticles } from "@/lib/import/articles";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

/** "Import now" on the admin page. Runs as the signed-in admin. */
export async function POST(req: Request) {
  const db = await adminClient();
  if (!db) return Response.json({ error: "Admins only. Sign in again if you are one." }, { status: 403 });
  const { kind } = (await req.json().catch(() => ({}))) as { kind?: string };
  try {
    if (kind === "articles") return Response.json({ articles: await importArticles(db) });
    return Response.json({ jobs: await importJobs(db) });
  } catch (e) {
    return Response.json({ error: e instanceof Error ? e.message : "Import failed" }, { status: 500 });
  }
}
