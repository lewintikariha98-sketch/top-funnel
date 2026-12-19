"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { RESOURCE_TAGS, type ResourceCategory, type ResourceTag } from "@/lib/resources";
import { ResourceCard } from "./ResourceCard";

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");

export function Filter({ categories }: { categories: ResourceCategory[] }) {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState<ResourceTag | "">("");
  const query = norm(useDeferredValue(q).trim());

  const shown = useMemo(
    () =>
      categories
        .map((c) => ({
          ...c,
          items: c.items.filter(
            (r) =>
              (!tag || r.tags.includes(tag)) &&
              (!query || norm(`${r.name} ${r.what} ${r.tags.join(" ")} ${r.level ?? ""} ${c.name}`).includes(query)),
          ),
        }))
        .filter((c) => c.items.length > 0),
    [categories, query, tag],
  );
  const count = shown.reduce((n, c) => n + c.items.length, 0);
  const filtering = Boolean(query || tag);

  return (
    <>
      <nav className="rs-jump" aria-label="Jump to a category">
        <ul>
          {shown.map((c) => (
            <li key={c.slug}>
              <a href={`#${c.slug}`}>{c.short}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="rs-filter" role="search">
        <label>
          <span className="rs-sr">Search resources</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search tools, courses, newsletters…"
            autoComplete="off"
          />
        </label>
        <div className="rs-tags" role="group" aria-label="Filter by tag">
          <button type="button" aria-pressed={tag === ""} onClick={() => setTag("")}>
            All
          </button>
          {RESOURCE_TAGS.map((t) => (
            <button type="button" key={t} aria-pressed={tag === t} onClick={() => setTag(tag === t ? "" : t)}>
              {t}
            </button>
          ))}
        </div>
        <p className="muted rs-count" aria-live="polite">
          {filtering ? `${count} ${count === 1 ? "resource" : "resources"} match` : `${count} resources in ${shown.length} categories`}
        </p>
      </div>

      {shown.length === 0 && (
        <p className="note">
          Nothing matches that yet.{" "}
          <button type="button" className="rs-link" onClick={() => { setQ(""); setTag(""); }}>
            Clear the filters
          </button>
        </p>
      )}

      {shown.map((c) => (
        <section className="rs-sec" id={c.slug} key={c.slug} aria-labelledby={`h-${c.slug}`}>
          <div className="rs-sec-head">
            <h2 id={`h-${c.slug}`}>{c.name}</h2>
            <Link href={`/resources/${c.slug}`} className="rs-more">
              Guide and FAQ<span className="rs-sr"> for {c.name}</span> →
            </Link>
          </div>
          <ul className="rs-list">
            {c.items.map((r) => (
              <ResourceCard r={r} category={c.slug} key={r.name} />
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
