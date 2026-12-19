import { clip, requestClient } from "@/lib/server";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/** Adds an email to "The Sunday Funnel" newsletter list. Only admins can read the list. */
export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return Response.json({ error: "Bad request" }, { status: 400 }); }
  const email = clip(b.email, 120).toLowerCase();
  if (!EMAIL.test(email)) return Response.json({ error: "Add a valid email address." }, { status: 400 });
  const db = await requestClient();
  if (!db) return Response.json({ error: "Sign-ups aren't set up yet." }, { status: 503 });
  const { data: u } = await db.auth.getUser();
  const { error } = await db.from("newsletter_signups").insert({ email, visitor: clip(b.visitor, 64) || null, user_id: u.user?.id ?? null });
  if (error?.code === "23505") return Response.json({ ok: true, already: true });
  if (error) return Response.json({ error: "Couldn't sign you up. Please try again." }, { status: 502 });
  return Response.json({ ok: true }, { status: 201 });
}
