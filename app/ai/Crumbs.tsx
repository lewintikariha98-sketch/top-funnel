import Link from "next/link";

/** Visible breadcrumb trail. The last item is the current page. */
export function Crumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="ai-crumbs">
        <li><Link href="/">Home</Link></li>
        {trail.map((c, i) =>
          i === trail.length - 1 ? (
            <li key={c.path} aria-current="page">{c.name}</li>
          ) : (
            <li key={c.path}><Link href={c.path}>{c.name}</Link></li>
          ),
        )}
      </ol>
    </nav>
  );
}
