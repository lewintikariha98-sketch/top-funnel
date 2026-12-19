import { clip, requestClient } from "@/lib/server";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const PHONE = /^\+?\d[\d\s-]{8,16}\d$/;
const EXPERIENCE = ["", "Student", "Fresher", "0–1 yrs", "1–3 yrs", "3+ yrs"];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Saves one person's application for a job. Only admins can read them. */
export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return Response.json({ error: "Bad request" }, { status: 400 }); }
  const jobRef = clip(b.job_ref, 80);
  const dbId = jobRef.startsWith("db-") ? jobRef.slice(3) : "";
  const cv = clip(b.cv_url, 500);
  const row = {
    job_ref: jobRef,
    job_id: UUID.test(dbId) ? dbId : null,
    job_title: clip(b.job_title, 160),
    company: clip(b.company, 120),
    apply_url: clip(b.apply_url, 1000) || null,
    name: clip(b.name, 80),
    email: clip(b.email, 120).toLowerCase(),
    phone: clip(b.phone, 20),
    city: clip(b.city, 60),
    experience: EXPERIENCE.includes(String(b.experience ?? "")) ? String(b.experience ?? "") : "",
    cv_url: /^https:\/\//i.test(cv) ? cv : "",
    note: clip(b.note, 500),
    visitor: clip(b.visitor, 64) || null,
  };
  if (!row.job_ref || !row.job_title || !row.company) return Response.json({ error: "Which job is this for?" }, { status: 400 });
  if (!row.name) return Response.json({ error: "Add your name." }, { status: 400 });
  if (!EMAIL.test(row.email)) return Response.json({ error: "Add a valid email address." }, { status: 400 });
  if (row.phone && !PHONE.test(row.phone)) return Response.json({ error: "Check your phone number, or leave it empty." }, { status: 400 });
  if (cv && !row.cv_url) return Response.json({ error: "Your CV link should start with https://" }, { status: 400 });

  const db = await requestClient();
  if (!db) return Response.json({ error: "Applications aren't set up yet." }, { status: 503 });
  const { data: u } = await db.auth.getUser();
  const { error } = await db.from("applications").insert({ ...row, user_id: u.user?.id ?? null });
  if (error?.code === "23505") return Response.json({ ok: true, already: true });
  if (error) return Response.json({ error: "Couldn't save your application. Please try again." }, { status: 502 });
  return Response.json({ ok: true }, { status: 201 });
}
