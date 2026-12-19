"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { PROMPTS, PROMPT_CATEGORIES, promptPath, type PromptCategory } from "@/lib/ai-prompts";
import { CopyText } from "../CopyText";
import { PromptText } from "../PromptText";

const norm = (s: string) => s.toLowerCase().normalize("NFKD");

export function PromptLibrary() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<PromptCategory | "All">("All");
  const query = useDeferredValue(q);
  const list = useMemo(() => {
    const words = norm(query).split(/\s+/).filter(Boolean);
    return PROMPTS.filter((p) => {
      if (cat !== "All" && p.category !== cat) return false;
      if (!words.length) return true;
      const hay = norm(`${p.title} ${p.when} ${p.category} ${p.prompt}`);
      return words.every((w) => hay.includes(w));
    });
  }, [query, cat]);

  return (
    <>
      <div className="ai-bar">
        <input type="search" aria-label="Search prompts" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search prompts, for example email, GA4, CV" autoComplete="off" />
        <div className="ai-chips" role="group" aria-label="Filter by category">
          {(["All", ...PROMPT_CATEGORIES] as const).map((c) => (
            <button key={c} type="button" className="ai-chip" aria-pressed={cat === c} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
        <p className="muted" aria-live="polite" style={{ margin: 0 }}>
          Showing {list.length} of {PROMPTS.length} prompts
        </p>
      </div>
      {list.length ? (
        <ul className="ai-prompts">
          {list.map((p) => (
            <li className="ai-prompt" key={p.slug}>
              <span className="tag" style={{ justifySelf: "start" }}>{p.category}</span>
              <h3><Link href={promptPath(p.slug)}>{p.title}</Link></h3>
              <p className="muted"><b>When to use it:</b> {p.when}</p>
              <details>
                <summary>Show the prompt</summary>
                <PromptText text={p.prompt} />
              </details>
              <p className="ai-check"><b>Check the output:</b> {p.check}</p>
              <div className="row">
                <CopyText text={p.prompt} event="ai_prompt_copy" params={{ prompt: p.slug }} />
                <Link className="btn soft sm" href={promptPath(p.slug)}>How to adapt it</Link>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="ai-box ai-empty">
          <p style={{ margin: "0 0 10px" }}>No prompts match that search.</p>
          <button type="button" className="btn soft sm" onClick={() => { setQ(""); setCat("All"); }}>Clear search and filter</button>
        </div>
      )}
    </>
  );
}
