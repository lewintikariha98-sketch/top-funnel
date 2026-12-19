"use client";

import Link from "next/link";
import { useState } from "react";

export type CaseItem = { slug: string; title: string; role: string; difficulty: string; time: string; summary: string };

export default function CaseFilter({ items, roles, levels }: { items: CaseItem[]; roles: readonly string[]; levels: readonly string[] }) {
  const [role, setRole] = useState("All");
  const [level, setLevel] = useState("All");
  const shown = items.filter((c) => (role === "All" || c.role === role) && (level === "All" || c.difficulty === level));

  return (
    <>
      <div className="lr-filter">
        <div className="lr-chips" role="group" aria-label="Filter by role">
          {["All", ...roles].map((r) => (
            <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)}>
              {r === "All" ? "All roles" : r}
            </button>
          ))}
        </div>
        <div className="lr-chips" role="group" aria-label="Filter by difficulty">
          {["All", ...levels].map((l) => (
            <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)}>
              {l === "All" ? "Any level" : l}
            </button>
          ))}
        </div>
      </div>
      <p className="muted" aria-live="polite">
        {shown.length === items.length ? `${items.length} cases` : `${shown.length} of ${items.length} cases`}
      </p>
      {shown.length === 0 ? (
        <p className="note">No cases match both filters yet. Try another level or role.</p>
      ) : (
        <ul className="lr-cases">
          {shown.map((c) => (
            <li key={c.slug} className="lr-case">
              <div className="lr-meta">
                <span className="tag">{c.role}</span>
                <span className={`tag lr-lvl-${c.difficulty}`}>{c.difficulty}</span>
                <span className="tag">{c.time}</span>
              </div>
              <h3><Link href={`/practice/${c.slug}`}>{c.title}</Link></h3>
              <p className="muted" style={{ margin: 0 }}>{c.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
