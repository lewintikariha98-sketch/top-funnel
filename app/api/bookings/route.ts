import { clip, requestClient } from "@/lib/server";

const CONTACT = /^(\+?\d[\d\s-]{8,15}\d|[^@\s]+@[^@\s]+\.[^@\s]+)$/;

/** Saves a "Book a call" request. Only admins can read them. */
export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return Response.json({ error: "Bad request" }, { status: 400 }); }
  const row = {
    name: clip(b.name, 60),
    contact: clip(b.contact, 80),
    topic: clip(b.topic, 40),
    day: clip(b.day, 40),
    time: clip(b.time, 20),
    note: clip(b.note, 300),
    visitor: clip(b.visitor, 64) || null,
  };
  if (!row.name) return Response.json({ error: "Add your name." }, { status: 400 });
  if (!CONTACT.test(row.contact)) return Response.json({ error: "Add a WhatsApp number or an email address." }, { status: 400 });
  if (row.topic.length < 2 || row.day.length < 2 || row.time.length < 2) return Response.json({ error: "Pick a topic, day and time." }, { status: 400 });

  const db = await requestClient();
  if (!db) return Response.json({ error: "Bookings aren't set up yet." }, { status: 503 });
  const { data: u } = await db.auth.getUser();
  const { error } = await db.from("bookings").insert({ ...row, user_id: u.user?.id ?? null });
  if (error) return Response.json({ error: "Couldn't save your request. Please try again." }, { status: 502 });
  return Response.json({ ok: true }, { status: 201 });
}
