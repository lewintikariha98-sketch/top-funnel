import { clip, requestClient } from "@/lib/server";

/** Saves one tracked action (the same ones sent to Google Analytics) so admins can list them. */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = JSON.parse(await req.text()); } catch { return new Response(null, { status: 400 }); }
  const name = clip(body.name, 40);
  if (!/^[a-z][a-z0-9_]{1,39}$/.test(name)) return new Response(null, { status: 400 });

  const params: Record<string, string | number> = {};
  const raw = body.params && typeof body.params === "object" ? (body.params as Record<string, unknown>) : {};
  for (const [k, v] of Object.entries(raw).slice(0, 15)) {
    if (!/^[a-z][a-z0-9_]{0,39}$/.test(k)) continue;
    params[k] = typeof v === "number" && Number.isFinite(v) ? v : clip(v, 120);
  }

  const db = await requestClient();
  if (!db) return new Response(null, { status: 204 });
  const { data: u } = await db.auth.getUser();
  const { error } = await db.from("events").insert({
    name,
    params,
    path: clip(body.path, 200) || null,
    visitor: clip(body.visitor, 64) || null,
    user_id: u.user?.id ?? null,
  });
  return new Response(null, { status: error ? 502 : 204 });
}
