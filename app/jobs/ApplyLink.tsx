"use client";
import { track } from "@/lib/track";

export function ApplyLink(p: { href: string; job: Record<string, string> }) {
  const email = p.href.startsWith("mailto:");
  return (
    <a
      className="btn"
      href={p.href}
      target="_blank"
      rel="nofollow noopener noreferrer"
      onClick={() => track("apply_click", { ...p.job, method: email ? "email" : "website", listing_type: "live" })}
    >
      {email ? "Apply by email" : "Apply on their site"}
    </a>
  );
}
