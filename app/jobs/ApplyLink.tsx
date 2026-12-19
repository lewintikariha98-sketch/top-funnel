"use client";
import { useEffect, useState } from "react";
import { track, visitorId } from "@/lib/track";

type Me = { name: string; email: string; phone: string; city: string; experience: string; cv_url: string };
const BLANK: Me = { name: "", email: "", phone: "", city: "", experience: "", cv_url: "" };
const KEY = "tf-applicant"; // the visitor's own details, kept on their device to fill the form next time

/** Apply button: a short form saves who is applying, then hands them the company's own apply link. */
export function ApplyLink(p: { href: string; job: Record<string, string> }) {
  const email = p.href.startsWith("mailto:");
  const [open, setOpen] = useState(false);
  const [me, setMe] = useState<Me>(BLANK);
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    try { const v = JSON.parse(localStorage.getItem(KEY) || "null"); if (v && typeof v === "object") setMe({ ...BLANK, ...v }); } catch { /* none saved */ }
  }, []);

  const set = (k: keyof Me) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setMe({ ...me, [k]: e.target.value });

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setState("saving");
    try {
      const r = await fetch("/api/applications", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...me, note, job_ref: p.job.job_id, job_title: p.job.job_title, company: p.job.company, apply_url: p.href, visitor: visitorId() }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Couldn't save your application.");
      try { localStorage.setItem(KEY, JSON.stringify(me)); } catch { /* storage off */ }
      track("application_submit", { ...p.job, experience: me.experience || "not given", has_cv: me.cv_url ? "yes" : "no" });
      setState("done");
    } catch (x) {
      setMsg(x instanceof Error ? x.message : "Couldn't save your application.");
      setState("error");
    }
  }

  const goLabel = email ? "Email your application" : `Continue to ${p.job.company}'s site`;
  const go = (
    <a
      className="btn"
      href={p.href}
      target="_blank"
      rel="nofollow noopener noreferrer"
      onClick={() => track("apply_click", { ...p.job, method: email ? "email" : "website", listing_type: "live" })}
    >
      {goLabel}
    </a>
  );

  if (!open)
    return (
      <button className="btn" type="button" onClick={() => { setOpen(true); track("apply_form_open", p.job); }}>
        Apply
      </button>
    );

  if (state === "done")
    return (
      <div className="card" style={{ width: "100%" }}>
        <b>Saved. One more step.</b>
        <p className="muted" style={{ margin: "6px 0 14px" }}>{p.job.company} takes applications on their own site. Finish there so they get your CV.</p>
        {go}
      </div>
    );

  return (
    <form className="card grid" style={{ width: "100%" }} onSubmit={send}>
      <b>Apply for {p.job.job_title}</b>
      <div className="grid two">
        <label>Full name<input required maxLength={80} autoComplete="name" value={me.name} onChange={set("name")} /></label>
        <label>Email<input required type="email" maxLength={120} autoComplete="email" value={me.email} onChange={set("email")} /></label>
        <label>WhatsApp number <span className="muted">(optional)</span><input type="tel" maxLength={20} autoComplete="tel" value={me.phone} onChange={set("phone")} placeholder="+91 98765 43210" /></label>
        <label>City <span className="muted">(optional)</span><input maxLength={60} autoComplete="address-level2" value={me.city} onChange={set("city")} /></label>
        <label>Experience
          <select value={me.experience} onChange={set("experience")}>
            <option value="">Choose one</option>
            <option>Student</option><option>Fresher</option><option>0–1 yrs</option><option>1–3 yrs</option><option>3+ yrs</option>
          </select>
        </label>
        <label>Link to your CV <span className="muted">(optional)</span><input type="url" maxLength={500} value={me.cv_url} onChange={set("cv_url")} placeholder="https://drive.google.com/…" /></label>
      </div>
      <label>Anything to add? <span className="muted">(optional)</span><input maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} /></label>
      <p className="muted" style={{ margin: 0 }}>Top Funnel keeps these details to help you with this and similar roles. We don&apos;t sell them or share them with anyone else.</p>
      {state === "error" && <div className="note err">{msg}</div>}
      <div className="row" style={{ alignItems: "center" }}>
        <button className="btn" disabled={state === "saving"}>{state === "saving" ? "Saving…" : "Save and continue"}</button>
        <a className="linkish" href={p.href} target="_blank" rel="nofollow noopener noreferrer"
          onClick={() => track("apply_click", { ...p.job, method: email ? "email" : "website", listing_type: "live", skipped_form: "yes" })}>
          Skip, go straight to {email ? "email" : "their site"}
        </a>
      </div>
    </form>
  );
}
