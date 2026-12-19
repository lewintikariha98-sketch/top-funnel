/** Prompt text with [placeholders] highlighted. Works in server and client components. */
export function PromptText({ text, id }: { text: string; id?: string }) {
  const parts = text.split(/(\[[^\]\n]+\])/g);
  return (
    <pre className="ai-pre" id={id}>
      {parts.map((p, i) => (p.startsWith("[") && p.endsWith("]") ? <mark className="ai-ph" key={i}>{p}</mark> : p))}
    </pre>
  );
}
