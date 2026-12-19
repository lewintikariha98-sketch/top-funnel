"use client";
import { useState } from "react";
import { track, visitorId } from "@/lib/track";

const TOPICS = ["Feedback", "Report a job", "Report a bug", "My data", "Partnership", "Something else"];

/** Saves the message as a request in the bookings table, so it shows on /admin/bookings. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const r = await fetch("/api/bookings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, contact, topic: `Message: ${topic}`, day: "Any day", time: "Any time", note, visitor: visitorId() }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Couldn't send your message. Please try again.");
      track("contact_submit", { topic });
      setState("done");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Couldn't send your message. Please try again.");
      setState("error");
    }
  }

  if (state === "done") {
    return <div className="note ok" role="status">Thanks, {name.split(" ")[0] || "there"}. Your message is in. We&apos;ll reply on {contact}.</div>;
  }

  return (
    <form className="card grid" onSubmit={send}>
      <div className="grid two">
        <label>Your name<input required maxLength={60} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>Email or WhatsApp number<input required maxLength={80} autoComplete="email" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="you@gmail.com or +91 98765 43210" /></label>
      </div>
      <label>What is it about?
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label>Message <small>Up to 300 characters</small>
        <textarea required maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} style={{ minHeight: 120 }} />
      </label>
      <p className="muted" style={{ margin: 0 }}>We use these details only to reply to you. See the <a href="/privacy">privacy policy</a>.</p>
      {state === "error" && <div className="note err" role="alert">{msg}</div>}
      <div className="row"><button className="btn" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button></div>
    </form>
  );
}
