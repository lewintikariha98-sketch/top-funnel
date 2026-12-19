// AI and automation for marketers: shared data for the /ai section.
import { SITE, SITE_NAME } from "./seo";

export { PROMPTS, PROMPT_CATEGORIES, promptBySlug, promptPath } from "./ai-prompts";
export { PLAYBOOKS, playbookBySlug, playbookPath } from "./ai-automations";

export const AI_KICKER = "AI for marketers";

/** schema.org BreadcrumbList from Home through the given trail. */
export function crumbsLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: SITE_NAME, path: "/" }, ...trail].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: SITE + c.path,
    })),
  };
}

export function faqLd(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export const AI_GOOD = [
  { h: "First drafts and options", p: "Ten headline ideas, three angles for a post, an outline for a blog. You pick and rewrite the best." },
  { h: "Summarising what you already have", p: "Reviews, survey answers, comments, meeting notes and long reports, turned into themes you can check." },
  { h: "Formulas, queries and scripts", p: "Sheets formulas, SQL and small Apps Script snippets, explained line by line so you learn while you build." },
  { h: "Practice and feedback", p: "Mock interviews, critiques of your copy, and questions that test your thinking." },
];

export const AI_BAD = [
  { h: "Facts, numbers and sources", p: "AI tools can state wrong facts confidently and invent statistics, quotes and links. Check every claim against a source you open yourself." },
  { h: "Your brand's real voice", p: "Without examples it writes generic copy. Give it real published samples and still edit the output by hand." },
  { h: "Customer data and privacy", p: "Never paste names, phone numbers, emails or order details into an AI tool your company has not approved. India's DPDP Act covers personal data." },
  { h: "Judgment and accountability", p: "It does not know your budget, your customers or what was tried last year. The decision and the responsibility stay with you." },
];

export const AI_RULES = [
  "Check every fact, number and link before it goes anywhere public.",
  "Remove personal and confidential data before pasting anything.",
  "Follow your company's AI policy and the platform's rules on AI content and disclosure.",
  "Keep a human review step in every automation that publishes or messages people.",
  "Be honest in interviews about what AI did and what you did.",
];

export type Week = { n: number; title: string; goal: string; tasks: string[]; links: { href: string; label: string }[]; proof: string };

export const LEARNING_PATH: Week[] = [
  {
    n: 1,
    title: "Prompting basics",
    goal: "Learn to give an AI tool a role, context, a clear task and a format, and to check what comes back.",
    tasks: [
      "Use the prompt builder to write five prompts for tasks you already do in college or an internship.",
      "Run the same prompt in two different assistants and compare the answers.",
      "Ask the AI to critique its own answer, then improve your prompt.",
      "Write down three mistakes the AI made and how you caught them.",
    ],
    links: [
      { href: "/ai/prompt-builder", label: "Prompt builder" },
      { href: "/ai/tools", label: "AI tools for marketers" },
    ],
    proof: "A one-page note: your best prompt, before and after, and what you changed.",
  },
  {
    n: 2,
    title: "Content and research",
    goal: "Use AI for research summaries and first drafts, then edit them into something worth publishing.",
    tasks: [
      "Collect 30 real reviews of a brand you like and find themes with the review prompt.",
      "Draft a carousel and three LinkedIn posts from those insights, then rewrite them yourself.",
      "Adapt one post for Hinglish or your regional language and get a native speaker to check it.",
      "Check every fact in your drafts against a source.",
    ],
    links: [
      { href: "/ai/prompts/customer-review-themes", label: "Prompt: review themes" },
      { href: "/ai/prompts/instagram-carousel-outline", label: "Prompt: carousel outline" },
      { href: "/tools/social-post-checker", label: "Social post checker" },
    ],
    proof: "Review themes, the AI draft and your final edit shown side by side.",
  },
  {
    n: 3,
    title: "Analysis and reporting",
    goal: "Use AI to understand data, write formulas and explain results, while checking the maths yourself.",
    tasks: [
      "Get access to Google's GA4 demo account and explain one report in plain English.",
      "Use the formula prompt to build a small campaign sheet with CTR, CPC and CPA.",
      "Recalculate the AI's numbers in the sheet and note any differences.",
      "Write a 150 word weekly summary for an imaginary manager.",
    ],
    links: [
      { href: "/ai/prompts/explain-ga4-report", label: "Prompt: explain a GA4 report" },
      { href: "/ai/prompts/sheets-formula-helper", label: "Prompt: sheets formulas" },
      { href: "/tools/ad-metrics-calculator", label: "Ad metrics calculator" },
    ],
    proof: "A sheet with working formulas and a short written insight.",
  },
  {
    n: 4,
    title: "Automation",
    goal: "Build one no-code workflow end to end, with a human check, and document it for your portfolio.",
    tasks: [
      "Pick one playbook marked Beginner and build it with test data.",
      "Draw the flow as a simple diagram.",
      "Break it on purpose (change a form field, expire a connection) and see what happens.",
      "Record a two minute screen video showing it working.",
    ],
    links: [
      { href: "/ai/automations", label: "Automation playbooks" },
      { href: "/ai/automations/form-lead-to-sheet-and-email-alert", label: "Playbook: form lead to sheet" },
      { href: "/portfolio", label: "Add it to your portfolio" },
    ],
    proof: "A portfolio case study with the diagram, video and what you would improve.",
  },
];

export const AI_FAQ = [
  {
    q: "Do marketing employers in India expect freshers to know AI tools?",
    a: "Many job posts now mention AI tools or automation, but what matters most is judgment: can you use them to work faster and still produce accurate, on-brand work? Showing a real project with your checks and edits is stronger than listing tool names.",
  },
  {
    q: "Is it okay to use AI for my portfolio and job applications?",
    a: "Yes for ideas, outlines, feedback and practice. Do the real thinking yourself, check every fact, and never add skills or results you do not have. Interviewers will ask you to explain your work.",
  },
  {
    q: "Which AI tool should a marketing student start with?",
    a: "Start with one general assistant such as ChatGPT, Claude, Gemini or Microsoft Copilot, and one research tool that shows sources, such as Perplexity or NotebookLM. They overlap a lot, so pick what you find easiest.",
  },
  {
    q: "Can I paste customer data into ChatGPT or other AI tools?",
    a: "Not unless your company has approved that tool for that data. Remove names, phone numbers, emails and order details, or use made-up data with the same structure. India's Digital Personal Data Protection Act applies to personal data.",
  },
  {
    q: "Do I need to code to build marketing automations?",
    a: "No. Tools like Zapier, Make and n8n let you connect apps visually, and email tools like Brevo, Mailchimp and HubSpot have built-in automation. Google Apps Script needs a little JavaScript, which AI assistants can help you learn.",
  },
  {
    q: "Should I disclose that content was made with AI?",
    a: "Follow your company's policy and each platform's rules. Some platforms ask creators to label realistic AI-generated or altered media. When in doubt, be transparent, and never use AI to create fake reviews, testimonials or endorsements.",
  },
];

export type AiTool = {
  name: string;
  url: string;
  kind: "Assistant" | "Research" | "Design and docs" | "Automation" | "Email and CRM" | "Reporting";
  use: string;
  tip: string;
};

export const AI_TOOLS: AiTool[] = [
  { name: "ChatGPT", url: "https://chatgpt.com/", kind: "Assistant", use: "Brainstorming, first drafts, summaries and help with spreadsheets and data files.", tip: "Save your brand voice rules and paste them at the start of each chat." },
  { name: "Claude", url: "https://claude.ai/", kind: "Assistant", use: "Long documents, careful writing and editing, and working through files you upload.", tip: "Good for critiquing your own drafts. Ask it what a sceptical reader would object to." },
  { name: "Gemini", url: "https://gemini.google.com/", kind: "Assistant", use: "Google's assistant, useful if your work lives in Gmail, Docs and Sheets.", tip: "Check whether your college or company account has it turned on in Workspace." },
  { name: "Microsoft Copilot", url: "https://copilot.microsoft.com/", kind: "Assistant", use: "Research and drafts, and AI features inside Microsoft Office apps where available.", tip: "Many Indian companies run on Microsoft 365, so it is worth knowing." },
  { name: "Perplexity", url: "https://www.perplexity.ai/", kind: "Research", use: "Search-style answers with links to sources, handy for desk research.", tip: "Open every source it cites. A link existing does not mean it says what the answer claims." },
  { name: "NotebookLM", url: "https://notebooklm.google.com/", kind: "Research", use: "Upload reports, notes or transcripts and ask questions answered from those sources.", tip: "Great for studying long industry reports before a case interview." },
  { name: "Canva", url: "https://www.canva.com/", kind: "Design and docs", use: "Social posts, carousels and presentations, with built-in AI features for text and images.", tip: "Check AI images for odd details and make sure you have rights for commercial use." },
  { name: "Notion", url: "https://www.notion.com/", kind: "Design and docs", use: "Content calendars, notes and wikis, with Notion AI for summaries and drafts inside your pages.", tip: "Build your content calendar and review queue here." },
  { name: "Zapier", url: "https://zapier.com/", kind: "Automation", use: "Connect apps without code: a form to a sheet, a sheet to an email, and many more.", tip: "Start with a two-step workflow before building anything bigger." },
  { name: "Make", url: "https://www.make.com/", kind: "Automation", use: "Visual automation with branches and data transformation, popular with agencies.", tip: "The visual canvas makes a good screenshot for your portfolio." },
  { name: "n8n", url: "https://n8n.io/", kind: "Automation", use: "Workflow automation you can use in the cloud or host yourself, with AI steps.", tip: "Good if you want to learn how automation works under the hood." },
  { name: "Google Apps Script", url: "https://developers.google.com/apps-script", kind: "Automation", use: "Small scripts that automate Google Sheets, Forms and Gmail.", tip: "Ask an AI assistant to explain each line of a script before you run it." },
  { name: "Looker Studio", url: "https://lookerstudio.google.com/", kind: "Reporting", use: "Dashboards from GA4, Sheets and other sources, with scheduled email delivery.", tip: "Build a demo dashboard with Google's GA4 demo account for your portfolio." },
  { name: "Brevo", url: "https://www.brevo.com/", kind: "Email and CRM", use: "Email and SMS campaigns, automation flows and a simple CRM.", tip: "Set up a welcome sequence for a small newsletter of your own." },
  { name: "HubSpot", url: "https://www.hubspot.com/", kind: "Email and CRM", use: "CRM, email marketing, forms and automation used by many B2B teams.", tip: "HubSpot Academy courses pair well with practice in the tool." },
];

export const AI_RESOURCES_PATH = "/resources/ai-tools-for-marketers";
