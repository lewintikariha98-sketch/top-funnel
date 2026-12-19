import Link from "next/link";
import type { Playbook, UcFaq, UcPicks, UcStep } from "@/lib/use-cases";
import { useCasePath } from "@/lib/use-cases";
import { SITE, SITE_NAME } from "@/lib/seo";
import { okLinks, resolvePicks } from "./resolve";

/** Hash links into the single-page homepage need a plain anchor, not a client-side route. */
export function UcA({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return href === "/" || href.startsWith("/#") ? (
    <a href={href} className={className}>{children}</a>
  ) : (
    <Link href={href} className={className}>{children}</Link>
  );
}

export function Crumbs({ here }: { here?: string }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="uc-crumbs">
        <li><a href="/">Home</a></li>
        {here ? <li><Link href="/use-cases">Use cases</Link></li> : <li aria-current="page">Use cases</li>}
        {here && <li aria-current="page">{here}</li>}
      </ol>
    </nav>
  );
}

export function crumbLd(name?: string, slug?: string) {
  const items = [
    { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE + "/" },
    { "@type": "ListItem", position: 2, name: "Use cases", item: SITE + "/use-cases" },
  ];
  if (name && slug) items.push({ "@type": "ListItem", position: 3, name, item: SITE + useCasePath(slug) });
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items };
}

export function faqLd(faqs: UcFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function Steps({ steps, id }: { steps: UcStep[]; id: string }) {
  return (
    <ol className="uc-steps" aria-labelledby={id}>
      {steps.map((s, i) => {
        const links = okLinks(s.links);
        return (
          <li key={s.title} className="uc-step">
            <span className="uc-num" aria-hidden="true">{i + 1}</span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              {links.length > 0 && (
                <ul className="uc-links">
                  {links.map((l) => (
                    <li key={l.href}>
                      <UcA href={l.href}>{l.label} <span aria-hidden="true">→</span></UcA>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function Picks({ picks, title }: { picks: UcPicks; title: string }) {
  const groups = resolvePicks(picks);
  if (!groups.length) return null;
  return (
    <section className="uc-sec" aria-labelledby="uc-picks">
      <h2 id="uc-picks">{title}</h2>
      {groups.map((g) => (
        <div key={g.key} className="uc-pickgroup">
          <div className="uc-pickhead">
            <h3>{g.heading}</h3>
            <Link href={g.more.href} className="uc-more">{g.more.label} <span aria-hidden="true">→</span></Link>
          </div>
          <ul className="uc-picks">
            {g.items.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className="uc-pick">
                  <b>{it.label}</b>
                  <span>{it.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export function Faqs({ faqs }: { faqs: UcFaq[] }) {
  return (
    <section className="uc-sec" aria-labelledby="uc-faq">
      <h2 id="uc-faq">Questions people ask</h2>
      <div className="uc-qa">
        {faqs.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PlaybookCards({ items }: { items: Playbook[] }) {
  return (
    <ul className="uc-cards">
      {items.map((p) => (
        <li key={p.slug}>
          <Link className="uc-card" href={useCasePath(p.slug)}>
            <span className="uc-kicker">{p.group}</span>
            <b>{p.title}</b>
            <span>{p.short}</span>
            <em>{p.time}</em>
          </Link>
        </li>
      ))}
    </ul>
  );
}
