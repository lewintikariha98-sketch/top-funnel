"use client";

import { useMemo, useState } from "react";
import { CopyText } from "../CopyText";

const TASKS: { id: string; label: string; role: string; task: string }[] = [
  { id: "social", label: "Write social media posts", role: "an experienced social media copywriter", task: "Write social media posts about the topic below." },
  { id: "ads", label: "Write ad copy variants", role: "a performance marketing copywriter", task: "Write ad copy variants, each using a different angle, for the product below." },
  { id: "email", label: "Write an email or subject lines", role: "an email marketing specialist", task: "Write a marketing email with subject line and preview text options." },
  { id: "blog", label: "Outline a blog post or article", role: "a content editor who writes for search and for people", task: "Create a detailed outline for a blog post on the topic below." },
  { id: "video", label: "Script a reel or short video", role: "a short-form video scriptwriter", task: "Write a short video script with a strong hook." },
  { id: "seo", label: "SEO titles, meta descriptions or FAQs", role: "an SEO specialist", task: "Write SEO elements for the page described below." },
  { id: "research", label: "Summarise research or reviews", role: "a customer insights analyst", task: "Summarise the material I paste below into clear themes, with supporting quotes." },
  { id: "analysis", label: "Analyse campaign or website data", role: "a marketing analyst", task: "Analyse the data I paste below and explain what it shows." },
  { id: "formula", label: "Write a spreadsheet formula or SQL", role: "a patient spreadsheet and SQL tutor", task: "Write the formula or query I need, and explain each part simply." },
  { id: "strategy", label: "Plan a campaign or strategy", role: "a senior marketing strategist", task: "Create a practical campaign plan for the situation below." },
  { id: "brief", label: "Write a creative or campaign brief", role: "a brand manager", task: "Write a one-page brief for the campaign below." },
  { id: "job", label: "Job hunt: CV, cover note or interview prep", role: "a career coach for marketing freshers in India", task: "Help me with my job application as described below." },
];

const AUDIENCES = [
  "College students in India",
  "Working professionals in metro cities",
  "Parents of school children",
  "Small business owners",
  "Shoppers in tier 2 and tier 3 cities",
  "B2B decision makers",
  "Gen Z on Instagram",
  "Recruiters and hiring managers",
];
const VOICES = ["Friendly and simple", "Witty and playful", "Professional and clear", "Warm and caring", "Bold and direct", "Premium and calm", "Match the examples I paste"];
const CHANNELS = ["Instagram", "LinkedIn", "YouTube", "Facebook", "X (Twitter)", "WhatsApp (opted-in users)", "Email", "Google search", "Website or blog", "Internal report", "Not channel specific"];
const FORMATS = ["Bullet points", "Numbered steps", "A table", "Short paragraphs", "Several options to choose from", "Headings with notes under each", "Script with timings"];
const LENGTHS = ["Very short (under 50 words each)", "Short (50 to 150 words)", "Medium (150 to 400 words)", "Long (400+ words)", "As long as needed, no filler"];
const CONSTRAINTS = [
  "Do not invent facts, numbers, quotes or sources",
  "Mark anything you are unsure about",
  "Use simple English an Indian student understands",
  "No jargon or cliches",
  "Use sentence case",
  "Include a clear call to action",
  "Ask me questions first if anything is unclear",
  "Give 3 options, then recommend one",
];

const CHECKS: Record<string, string> = {
  social: "Check character limits and that every claim is true.",
  ads: "Check claims against what the brand can prove, and character limits for the platform.",
  email: "Check the subject matches the email content and avoids spammy wording.",
  blog: "List the facts that need a cited source.",
  video: "Check the script fits the time when read aloud.",
  seo: "Show character counts so I can verify them.",
  research: "Only use the material provided, and show counts for each theme.",
  analysis: "Show the formulas you used so I can recalculate in a sheet.",
  formula: "Tell me what could make the formula break and how to test it.",
  strategy: "List the assumptions you made and the biggest risks.",
  brief: "Mark any section where you need more information.",
  job: "Do not add any skill, tool or result I have not mentioned.",
};

export function Builder() {
  const [task, setTask] = useState(TASKS[0].id);
  const [topic, setTopic] = useState("");
  const [context, setContext] = useState("");
  const [audience, setAudience] = useState(AUDIENCES[0]);
  const [audienceOther, setAudienceOther] = useState("");
  const [voice, setVoice] = useState(VOICES[0]);
  const [channel, setChannel] = useState(CHANNELS[0]);
  const [format, setFormat] = useState(FORMATS[0]);
  const [length, setLength] = useState(LENGTHS[1]);
  const [cons, setCons] = useState<string[]>(CONSTRAINTS.slice(0, 3));
  const [extra, setExtra] = useState("");

  const t = TASKS.find((x) => x.id === task) ?? TASKS[0];
  const who = audienceOther.trim() || audience;

  const prompt = useMemo(() => {
    const lines = [
      "# Role",
      `You are ${t.role}.`,
      "",
      "# Context",
      context.trim() ? context.trim() : "[Describe the brand or product, what it sells, where, and anything already tried]",
      `Audience: ${who}.`,
      `Channel: ${channel}.`,
      `Brand voice: ${voice}.${voice === "Match the examples I paste" ? "\nExamples of the voice:\n[paste 2 or 3 real examples]" : ""}`,
      "",
      "# Task",
      t.task,
      topic.trim() ? `Topic or details: ${topic.trim()}` : "Topic or details: [what exactly you need]",
      "",
      "# Format",
      `Format: ${format}.`,
      `Length: ${length}.`,
      "",
      "# Rules",
      ...cons.map((c) => `- ${c}.`),
      ...(extra.trim() ? extra.trim().split(/\n+/).map((l) => `- ${l.replace(/^[-*]\s*/, "")}`) : []),
      "",
      "# Checks before you answer",
      `- ${CHECKS[t.id]}`,
      "- Re-read your answer against the rules above and fix anything that breaks them.",
    ];
    return lines.join("\n");
  }, [t, context, who, channel, voice, topic, format, length, cons, extra]);

  const toggle = (c: string) => setCons((xs) => (xs.includes(c) ? xs.filter((x) => x !== c) : [...xs, c]));

  return (
    <div className="ai-builder">
      <div className="ai-box ai-fields">
        <label>
          What do you need?
          <select value={task} onChange={(e) => setTask(e.target.value)}>
            {TASKS.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
          </select>
        </label>
        <label>
          Topic or details <small>What exactly should it be about?</small>
          <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="For example: launch of our new mango flavour, 20% off this weekend" />
        </label>
        <label>
          Context about the brand or situation <small>Leave out personal or confidential data</small>
          <textarea value={context} onChange={(e) => setContext(e.target.value)} rows={4} style={{ minHeight: 110 }} placeholder="For example: a Pune-based D2C snack brand selling healthy namkeen online and on quick commerce apps" />
        </label>
        <div className="ai-fields c2">
          <label>
            Audience
            <select value={audience} onChange={(e) => setAudience(e.target.value)}>
              {AUDIENCES.map((x) => <option key={x}>{x}</option>)}
            </select>
          </label>
          <label>
            Or describe your own audience
            <input value={audienceOther} onChange={(e) => setAudienceOther(e.target.value)} placeholder="For example: first-time investors aged 22 to 28" />
          </label>
          <label>
            Brand voice
            <select value={voice} onChange={(e) => setVoice(e.target.value)}>
              {VOICES.map((x) => <option key={x}>{x}</option>)}
            </select>
          </label>
          <label>
            Channel
            <select value={channel} onChange={(e) => setChannel(e.target.value)}>
              {CHANNELS.map((x) => <option key={x}>{x}</option>)}
            </select>
          </label>
          <label>
            Format
            <select value={format} onChange={(e) => setFormat(e.target.value)}>
              {FORMATS.map((x) => <option key={x}>{x}</option>)}
            </select>
          </label>
          <label>
            Length
            <select value={length} onChange={(e) => setLength(e.target.value)}>
              {LENGTHS.map((x) => <option key={x}>{x}</option>)}
            </select>
          </label>
        </div>
        <fieldset className="ai-set">
          <legend>Rules to include</legend>
          <div className="ai-checks">
            {CONSTRAINTS.map((c) => (
              <label key={c}>
                <input type="checkbox" checked={cons.includes(c)} onChange={() => toggle(c)} />
                {c}
              </label>
            ))}
          </div>
        </fieldset>
        <label>
          Anything else? <small>One rule per line</small>
          <textarea value={extra} onChange={(e) => setExtra(e.target.value)} rows={3} style={{ minHeight: 90 }} placeholder="For example: mention free delivery above ₹499" />
        </label>
      </div>

      <section className="ai-out" aria-labelledby="your-prompt">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <h2 id="your-prompt">Your prompt</h2>
          <CopyText text={prompt} event="ai_builder_copy" />
        </div>
        <pre className="ai-pre" aria-live="polite">{prompt}</pre>
        <p className="muted" style={{ margin: 0 }}>
          Works with ChatGPT, Claude, Gemini, Copilot or any other assistant. Fill any remaining [brackets] before you send it. Nothing you type here is saved or sent anywhere.
        </p>
      </section>
    </div>
  );
}
