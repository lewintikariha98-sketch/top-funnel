"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";

export type Item = { slug: string; term: string; aka?: string; category: string; short: string };

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const letterOf = (s: string) => {
  const c = s.trim()[0]?.toUpperCase() ?? "#";
  return /[A-Z]/.test(c) ? c : "#";
};

export default function Filter({ items, categories }: { items: Item[]; categories: readonly string[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const id = useId();

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter(
      (t) =>
        (cat === "All" || t.category === cat) &&
        (!needle || `${t.term} ${t.aka ?? ""} ${t.short}`.toLowerCase().includes(needle)),
    );
  }, [items, q, cat]);

  const groups = useMemo(() => {
    const m = new Map<string, Item[]>();
    for (const t of shown) {
      const L = letterOf(t.term);
      m.set(L, [...(m.get(L) ?? []), t]);
    }
    return [...m.entries()].sort(([a], [b]) => (a === "#" ? 1 : b === "#" ? -1 : a.localeCompare(b)));
  }, [shown]);
  const has = new Set(groups.map(([L]) => L));

  return (
    <>
      <div className="lr-filter">
        <label htmlFor={`${id}-q`}>
          Search the glossary
          <input
            id={`${id}-q`}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Try CTR, ROAS or WhatsApp"
            autoComplete="off"
          />
        </label>
        <div className="lr-chips" role="group" aria-label="Filter by category">
          {["All", ...categories].map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <nav aria-label="Jump to letter">
        <ul className="lr-az">
          {LETTERS.map((L) => (
            <li key={L}>{has.has(L) ? <a href={`#letter-${L}`}>{L}</a> : <span aria-hidden="true">{L}</span>}</li>
          ))}
        </ul>
      </nav>

      <p className="muted" aria-live="polite">
        {shown.length === items.length ? `${items.length} terms` : `${shown.length} of ${items.length} terms`}
      </p>

      {groups.length === 0 && (
        <p className="note">No terms match that search. Try a shorter word, or pick All.</p>
      )}

      {groups.map(([L, list]) => (
        <section key={L} aria-labelledby={`letter-${L}`}>
          <h2 className="lr-letter" id={`letter-${L}`}>{L}</h2>
          <ul className="lr-terms">
            {list.map((t) => (
              <li key={t.slug} className="lr-term">
                <Link href={`/glossary/${t.slug}`}>
                  {t.term}
                  {t.aka ? <span className="muted" style={{ fontWeight: 400 }}> ({t.aka})</span> : null}
                </Link>
                <p>{t.short}</p>
                <span className="tag">{t.category}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
