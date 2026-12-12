"use client";
import { useCallback, useEffect, useState } from "react";
import { browserClient } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import { CATEGORIES, COLORS, LEVELS, ago, type Job } from "@/lib/jobs";
import { NotConfigured } from "../NotConfigured";
import { track } from "@/lib/track";

const EMPTY = {
  title: "", company: "", location: "", remote: false, salary: "",
  category: "Growth", level: "Fresher", description: "", apply_url: "",
  contact_name: "", contact_email: "",
};

export default function PostJob() {
  const db = browserClient();
  const user = useUser();
  const [f, setF] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const [mine, setMine] = useState<Job[]>([]);

  const loadMine = useCallback(async () => {
    if (!db || !user) return;
    const { data } = await db.from("jobs").select("*").eq("posted_by", user.id).order("created_at", { ascending: false });
    setMine((data as Job[]) ?? []);
  }, [db, user]);
  useEffect(() => { loadMine(); }, [loadMine]);
  useEffect(() => { if (user?.email) setF((x) => ({ ...x, contact_email: x.contact_email || user.email! })); }, [user]);

  if (!db) return <NotConfigured />;
  if (user === undefined) return <p className="muted">Loading…</p>;
  if (user === null)
    return (
      <div className="card rise">
        <h1>Hire freshers and early-career marketers</h1>
        <p className="lede">Posting is free. Sign in with your work email, fill in the role, and we review it before it goes live, usually within a day.</p>
        <a className="btn" href="/login?next=/post-job">Sign in to post a job</a>
      </div>
    );

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setErr("");
    let url = f.apply_url.trim();
    if (url.includes("@") && !url.startsWith("mailto:") && !url.startsWith("http")) url = "mailto:" + url;
    if (url.startsWith("http://")) url = "https://" + url.slice(7);
    const { data, error } = await db!.from("jobs").insert({
      title: f.title.trim(), company: f.company.trim(), location: f.location.trim(), remote: f.remote,
      salary: f.salary.trim(), category: f.category, level: f.level, description: f.description.trim(),
      apply_url: url, color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }).select("id").single();
    if (error || !data) { setBusy(false); setErr(friendly(error?.message)); return; }
    const c = await db!.from("job_contacts").insert({ job_id: data.id, contact_name: f.contact_name.trim(), contact_email: f.contact_email.trim() });
    setBusy(false);
    if (c.error) { setErr("The job was saved, but your contact details weren't. " + friendly(c.error.message)); return; }
    track("job_post_submit", { job_category: f.category, job_level: f.level, remote: f.remote ? "yes" : "no" });
    setDone(true); setF({ ...EMPTY, contact_email: user!.email ?? "" }); loadMine();
  }

  return (
    <div className="grid" style={{ gap: 24 }}>
      <div className="card rise">
        <h1>Post a job</h1>
        <p className="lede">Free for now. Every role is reviewed before it appears on Top Funnel. Signed in as {user.email}.{" "}
          <button className="linkish" onClick={() => db.auth.signOut()} style={{ background: "none", border: 0, padding: 0, font: "inherit", textDecoration: "underline", cursor: "pointer", color: "inherit" }}>Sign out</button>
        </p>
        {done && <div className="note ok" style={{ marginBottom: 18 }}>Thanks, it's in the review queue. You'll see its status below.</div>}
        <form className="grid" onSubmit={submit}>
          <div className="grid two">
            <label>Job title<input required minLength={3} maxLength={90} value={f.title} onChange={set("title")} placeholder="Social Media Executive" /></label>
            <label>Company<input required minLength={2} maxLength={60} value={f.company} onChange={set("company")} placeholder="Your company" /></label>
            <label>Location<input required minLength={2} maxLength={60} value={f.location} onChange={set("location")} placeholder="Bengaluru" /></label>
            <label>Salary<input required minLength={2} maxLength={40} value={f.salary} onChange={set("salary")} placeholder="₹3.6–4.8 LPA or ₹25k/month" /></label>
            <label>Area<select value={f.category} onChange={set("category")}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label>Level<select value={f.level} onChange={set("level")}>{LEVELS.map((c) => <option key={c}>{c}</option>)}</select></label>
          </div>
          <label className="check"><input type="checkbox" checked={f.remote} onChange={set("remote")} />Remote role</label>
          <label>About the role <small>What they'll do, who should apply, and anything freshers should know. At least 40 characters.</small>
            <textarea required minLength={40} maxLength={4000} value={f.description} onChange={set("description")} />
          </label>
          <label>How to apply <small>A careers-page link (https://…) or an email address.</small>
            <input required value={f.apply_url} onChange={set("apply_url")} placeholder="https://company.in/careers/role or jobs@company.in" />
          </label>
          <div className="grid two">
            <label>Your name <small>Only our team sees this.</small><input required minLength={2} maxLength={80} value={f.contact_name} onChange={set("contact_name")} /></label>
            <label>Your email <small>For questions about this post.</small><input required type="email" value={f.contact_email} onChange={set("contact_email")} /></label>
          </div>
          {err && <div className="note err">{err}</div>}
          <div><button className="btn" disabled={busy}>{busy ? "Submitting…" : "Submit for review"}</button></div>
        </form>
      </div>

      {mine.length > 0 && (
        <div className="card">
          <h2>Your posts</h2>
          <div className="grid" style={{ marginTop: 14 }}>
            {mine.map((j) => (
              <div className="row" key={j.id} style={{ justifyContent: "space-between", borderTop: "1px solid var(--line)", paddingTop: 12 }}>
                <div><b>{j.title}</b> <span className="muted">· {j.company} · {ago(j.created_at)} ago</span></div>
                <span className="tag" style={{ color: j.status === "approved" ? "var(--ok)" : j.status === "rejected" ? "var(--bad)" : undefined }}>
                  {j.status === "pending" ? "In review" : j.status === "approved" ? "Live" : "Not approved"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function friendly(m?: string) {
  if (!m) return "Something went wrong. Please try again.";
  if (m.includes("apply_url")) return "How to apply must be an https:// link or an email address.";
  if (m.includes("description")) return "Please write at least 40 characters about the role.";
  if (m.includes("row-level security")) return "Your session expired. Sign in again and resubmit.";
  return "Couldn't submit: " + m;
}
