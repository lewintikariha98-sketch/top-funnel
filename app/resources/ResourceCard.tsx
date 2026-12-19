"use client";

import Link from "next/link";
import { isInternal, type Resource } from "@/lib/resources";
import { track } from "@/lib/track";

const host = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

export function ResourceCard({ r, category }: { r: Resource; category: string }) {
  const onClick = () => track("resource_click", { name: r.name, category });
  const internal = isInternal(r.url);
  return (
    <li className="rs-card">
      <h3>
        {internal ? (
          <Link href={r.url} onClick={onClick}>
            {r.name}
          </Link>
        ) : (
          <a href={r.url} target="_blank" rel="noopener" onClick={onClick}>
            {r.name}
            <span className="rs-ext" aria-hidden="true">↗</span>
            <span className="rs-sr"> (opens in a new tab)</span>
          </a>
        )}
      </h3>
      <p>{r.what}</p>
      <div className="rs-meta">
        {r.tags.map((t) => (
          <span className={`tag rs-t-${t.toLowerCase().replace(/\s+/g, "-")}`} key={t}>
            {t}
          </span>
        ))}
        {r.level && <span className="tag rs-lvl">{r.level}</span>}
        <span className="rs-host">{internal ? "Top Funnel" : host(r.url)}</span>
      </div>
    </li>
  );
}
