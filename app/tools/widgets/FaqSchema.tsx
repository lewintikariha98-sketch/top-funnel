"use client";

import { useMemo, useRef, useState } from "react";
import { CopyButton, useToolUse } from "./shared";

type Row = { id: number; q: string; a: string };

export default function FaqSchema() {
  const touch = useToolUse("faq-schema-generator");
  const nextId = useRef(4);
  const [rows, setRows] = useState<Row[]>([
    { id: 1, q: "Do I need marketing experience to join?", a: "No. The course starts from the basics and every module has a worked example." },
    { id: 2, q: "How long is the course?", a: "Six weeks, with two live sessions a week and recordings if you miss one." },
    { id: 3, q: "Will I get a certificate?", a: "Yes. You get a certificate after you submit the final project." },
  ]);
  const set = (id: number, k: "q" | "a") => (val: string) => { touch(); setRows((p) => p.map((r) => (r.id === id ? { ...r, [k]: val } : r))); };
  const add = () => { touch(); setRows((p) => [...p, { id: nextId.current++, q: "", a: "" }]); };
  const remove = (id: number) => { touch(); setRows((p) => p.filter((r) => r.id !== id)); };

  const out = useMemo(() => {
    const warn: string[] = [];
    const full = rows.filter((r) => r.q.trim() && r.a.trim());
    rows.forEach((r, i) => {
      if (r.q.trim() && !r.a.trim()) warn.push(`Question ${i + 1} has no answer, so it is left out.`);
      if (!r.q.trim() && r.a.trim()) warn.push(`Answer ${i + 1} has no question, so it is left out.`);
    });
    const seen = new Set<string>();
    for (const r of full) {
      const k = r.q.trim().toLowerCase();
      if (seen.has(k)) warn.push(`"${r.q.trim()}" appears more than once. Each question should be unique.`);
      seen.add(k);
    }
    const data = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: full.map((r) => ({
        "@type": "Question",
        name: r.q.trim().replace(/\s+/g, " "),
        acceptedAnswer: { "@type": "Answer", text: r.a.trim() },
      })),
    };
    // Escaping "<" keeps answer text from closing the script tag early.
    const json = JSON.stringify(data, null, 2).replace(/</g, "\\u003c");
    return { count: full.length, warn, html: full.length ? `<script type="application/ld+json">\n${json}\n</script>` : "" };
  }, [rows]);

  return (
    <div className="tl-tool card">
      {rows.map((r, i) => (
        <div key={r.id} className="tl-rowcard" role="group" aria-labelledby={`faq-row-${r.id}`}>
          <div className="tl-rowcard-top">
            <span id={`faq-row-${r.id}`}>Question {i + 1}</span>
            {rows.length > 1 && (
              <button type="button" className="btn soft sm" onClick={() => remove(r.id)} aria-label={`Remove question ${i + 1}`}>Remove</button>
            )}
          </div>
          <label>
            Question
            <input value={r.q} onChange={(e) => set(r.id, "q")(e.target.value)} />
          </label>
          <label>
            Answer
            <textarea value={r.a} style={{ minHeight: 80 }} onChange={(e) => set(r.id, "a")(e.target.value)} />
          </label>
        </div>
      ))}
      <div className="row">
        <button type="button" className="btn soft sm" onClick={add}>Add a question</button>
      </div>

      <div className="tl-out" aria-live="polite">
        <h3>Your FAQ schema</h3>
        {out.count === 0 ? (
          <p className="note err" style={{ margin: 0 }}>Add at least one question with an answer to build the markup.</p>
        ) : (
          <>
            <p className="muted" style={{ margin: 0 }}>{out.count} {out.count === 1 ? "question" : "questions"} included.</p>
            <pre className="tl-code" tabIndex={0} aria-label="Generated JSON-LD"><code>{out.html}</code></pre>
            <div className="row">
              <CopyButton text={out.html} label="Copy script tag" />
            </div>
          </>
        )}
        {out.warn.length > 0 && (
          <ul className="tl-warn">
            {out.warn.map((w) => <li key={w}>{w}</li>)}
          </ul>
        )}
        <ul className="tl-warn">
          <li className="info">Google shows FAQ rich results for few sites; the markup still helps describe the page. Only mark up questions and answers that people can see on the page.</li>
        </ul>
        <p className="tl-formula" style={{ margin: 0 }}>
          Paste the script tag anywhere in the page&apos;s HTML, then check it with Google&apos;s Rich Results Test or the Schema Markup Validator.
        </p>
      </div>
    </div>
  );
}
