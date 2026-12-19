"use client";

import Link from "next/link";
import { useState } from "react";

export type PlaybookItem = { slug: string; group: string; title: string; short: string; time: string };

export default function PlaybookFilter({ items, groups }: { items: PlaybookItem[]; groups: readonly string[] }) {
  const [group, setGroup] = useState("All");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const shown = items.filter(
    (p) => (group === "All" || p.group === group) && (!needle || `${p.title} ${p.short}`.toLowerCase().includes(needle)),
  );
  const visibleGroups = groups.filter((g) => shown.some((p) => p.group === g));

  return (
    <>
      <div className="uc-filter">
        <label className="uc-search">
          <span className="muted">Search playbooks</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try interview, SEO, Instagram" />
        </label>
        <div className="uc-tabs" role="group" aria-label="Filter playbooks by goal">
          {["All", ...groups].map((g) => (
            <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)}>
              {g === "All" ? "All goals" : g}
            </button>
          ))}
        </div>
      </div>
      <p className="muted" aria-live="polite">
        {shown.length === items.length ? `${items.length} playbooks` : `${shown.length} of ${items.length} playbooks`}
      </p>
      {shown.length === 0 && <p className="note">No playbook matches that yet. Try a shorter word or another goal.</p>}
      {visibleGroups.map((g) => {
        const id = `uc-g-${g.toLowerCase().replace(/[^a-z]+/g, "-")}`;
        return (
          <section key={g} className="uc-group" aria-labelledby={id}>
            <h3 id={id}>{g}</h3>
            <ul className="uc-cards">
              {shown
                .filter((p) => p.group === g)
                .map((p) => (
                  <li key={p.slug}>
                    <Link className="uc-card" href={`/use-cases/${p.slug}`}>
                      <b>{p.title}</b>
                      <span>{p.short}</span>
                      <em>{p.time}</em>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
