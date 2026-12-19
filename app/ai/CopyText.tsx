"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/track";

/** Copy button that also records an analytics event. */
export function CopyText({
  text,
  event,
  params = {},
  label = "Copy prompt",
  className = "btn sm",
}: {
  text: string;
  event: string;
  params?: Record<string, string>;
  label?: string;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "done" | "fail">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);
  return (
    <button
      type="button"
      className={className}
      disabled={!text}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setState("done");
          track(event, params);
        } catch {
          setState("fail");
        }
      }}
    >
      <span aria-live="polite">{state === "done" ? "Copied" : state === "fail" ? "Copy failed, select the text instead" : label}</span>
    </button>
  );
}
