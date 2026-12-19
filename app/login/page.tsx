"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { browserClient } from "@/lib/supabase";
import { NotConfigured } from "../NotConfigured";
import { track } from "@/lib/track";

function safeNext(n: string | null) {
  return n && n.startsWith("/") && !n.startsWith("//") ? n : "/post-job";
}

function Login() {
  const next = safeNext(useSearchParams().get("next"));
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");
  const db = browserClient();
  if (!db) return <NotConfigured />;
  const redirectTo = () => `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

  async function sendLink(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const { error } = await db!.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo() } });
    if (error) { setState("error"); setMsg(error.message); } else { setState("sent"); track("login_link_sent", { method: "email" }); }
  }
  async function google() {
    track("login_start", { method: "google" });
    const { error } = await db!.auth.signInWithOAuth({ provider: "google", options: { redirectTo: redirectTo() } });
    if (error) { setState("error"); setMsg(error.message); }
  }

  return (
    <div className="card rise">
      <h1>Sign in or sign up</h1>
      <p className="lede">New here? The same link creates your account. We'll email you a one-tap sign-in link, no password needed.</p>
      {state === "sent" ? (
        <div className="note ok">Check {email}. The link signs you in on this device.</div>
      ) : (
        <form className="grid" onSubmit={sendLink}>
          <label>Email<input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.in" /></label>
          <div className="row">
            <button className="btn" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Email me a sign-in link"}</button>
            {process.env.NEXT_PUBLIC_GOOGLE_LOGIN === "on" && <button className="btn soft" type="button" onClick={google}>Continue with Google</button>}
          </div>
          {state === "error" && <div className="note err">{msg}</div>}
        </form>
      )}
    </div>
  );
}

export default function Page() {
  return <Suspense><Login /></Suspense>;
}
