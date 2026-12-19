/**
 * Use cases: who Top Funnel is for (audience pages) and step-by-step playbooks
 * for concrete jobs to be done. Every href points at a real page on the site.
 * Picks are slugs that are resolved against the live data at render time, so a
 * slug that disappears simply drops out instead of making a broken link.
 */

export type UcLink = { label: string; href: string };
export type UcStep = { title: string; body: string; links?: UcLink[] };
export type UcFaq = { q: string; a: string };
export type UcPicks = {
  tools?: string[];
  glossary?: string[];
  practice?: string[];
  resources?: string[];
  blog?: string[];
  careers?: string[];
  cv?: string[];
};

export type Audience = {
  slug: string;
  /** Short label for cards, e.g. "College students". */
  name: string;
  /** Who exactly, one line. */
  who: string;
  title: string;
  description: string;
  hero: string;
  problems: string[];
  plan: UcStep[];
  picks: UcPicks;
  playbooks: string[];
  faqs: UcFaq[];
  cta: { title: string; body: string; primary: UcLink; secondary?: UcLink };
};

export const PLAYBOOK_GROUPS = ["Get hired", "Learn", "Do real marketing", "For colleges and employers"] as const;
export type PlaybookGroup = (typeof PLAYBOOK_GROUPS)[number];

export type Playbook = {
  slug: string;
  group: PlaybookGroup;
  title: string;
  short: string;
  description: string;
  who: string;
  time: string;
  outcome: string;
  steps: UcStep[];
  picks: UcPicks;
  mistakes: string[];
  faqs: UcFaq[];
  related: string[];
};

/* Fixed pages, written once so the wording stays the same everywhere. */
const P = {
  jobs: { label: "Browse jobs and internships", href: "/jobs" },
  portfolio: { label: "Build your portfolio", href: "/portfolio" },
  talent: { label: "Browse open-to-work talent", href: "/talent" },
  postJob: { label: "Post a job for free", href: "/post-job" },
  cv: { label: "Free CV templates", href: "/cv-templates" },
  careers: { label: "Career guides", href: "/careers" },
  tools: { label: "Free marketing tools", href: "/tools" },
  resources: { label: "Free resources", href: "/resources" },
  glossary: { label: "Marketing glossary", href: "/glossary" },
  practice: { label: "Practice cases", href: "/practice" },
  blog: { label: "Blog", href: "/blog" },
  login: { label: "Sign in", href: "/login" },
  learn: { label: "Take the skill check", href: "/#learn" },
  read: { label: "Case studies and news", href: "/#read" },
  book: { label: "Book a call from the homepage", href: "/" },
} satisfies Record<string, UcLink>;

const tool = (slug: string, label: string): UcLink => ({ label, href: `/tools/${slug}` });
const term = (slug: string, label: string): UcLink => ({ label, href: `/glossary/${slug}` });
const kase = (slug: string, label: string): UcLink => ({ label, href: `/practice/${slug}` });
const res = (slug: string, label: string): UcLink => ({ label, href: `/resources/${slug}` });
const post = (slug: string, label: string): UcLink => ({ label, href: `/blog/${slug}` });
const role = (slug: string, label: string): UcLink => ({ label, href: `/careers/${slug}` });
const cvt = (slug: string, label: string): UcLink => ({ label, href: `/cv-templates/${slug}` });

/* ------------------------------------------------------------------ */
/* Audiences                                                           */
/* ------------------------------------------------------------------ */

export const AUDIENCES: Audience[] = [
  {
    slug: "for-college-students",
    name: "College students",
    who: "1st to 3rd year, any degree",
    title: "Top Funnel for college students: start marketing early, for free",
    description:
      "A free plan for 1st to 3rd year college students in India who are curious about marketing: find your role, learn the basics, practise on real briefs and build proof before placements.",
    hero: "You have time on your side. Use it to try marketing, learn the words, and collect small proof of work before placement season arrives.",
    problems: [
      "You like marketing but do not know which kind, or what the jobs are actually called.",
      "Your syllabus is theory heavy and you have nothing practical to show.",
      "Senior students talk about internships and you are not sure when or how to start.",
      "Paid courses look expensive and you cannot tell which ones are worth it.",
    ],
    plan: [
      {
        title: "Find out which marketing roles fit you",
        body: "Take the free skill check on the homepage, then read two or three career guides. Each guide explains the work, the six core skills and a 16-week roadmap.",
        links: [P.learn, P.careers],
      },
      {
        title: "Learn the vocabulary in short bursts",
        body: "Spend ten minutes a day in the glossary. Start with the funnel, target audience and positioning, then the metrics people use in interviews.",
        links: [term("marketing-funnel", "Marketing funnel"), term("target-audience", "Target audience"), P.glossary],
      },
      {
        title: "Do one practice case a month",
        body: "Practice cases are short, realistic briefs with hints and an answer outline. Write your answer in a doc and keep it. Each one becomes a portfolio piece later.",
        links: [kase("instagram-audit-local-cafe", "Instagram audit for a local cafe"), P.practice],
      },
      {
        title: "Try the tools marketers use every day",
        body: "Build a UTM link, check a caption, or preview how a page looks on Google. All tools run in your browser and nothing you type is stored.",
        links: [tool("utm-builder", "UTM builder"), tool("social-post-checker", "Social post checker"), P.tools],
      },
      {
        title: "Start a free portfolio and keep adding to it",
        body: "Sign in, create your one-page portfolio and add each case or project as you finish it. You can keep it private until it feels ready.",
        links: [P.login, P.portfolio],
      },
      {
        title: "Apply for your first internship in your 2nd or 3rd year",
        body: "Filter the jobs board for internships. Every listing shows the stipend or salary, so you know what to expect before you apply.",
        links: [P.jobs, cvt("digital-marketing-executive", "Digital marketing CV template")],
      },
    ],
    picks: {
      tools: ["utm-builder", "social-post-checker", "hashtag-and-caption-formatter", "campaign-brief-generator", "content-calendar-generator", "engagement-rate-calculator"],
      glossary: ["marketing-funnel", "target-audience", "positioning", "ctr", "engagement-rate", "content-calendar"],
      practice: ["instagram-audit-local-cafe", "brand-name-and-tagline", "diwali-campaign-sweets"],
      resources: ["free-courses-certifications", "newsletters-blogs", "podcasts-youtube"],
      blog: ["seo-vs-performance-marketing-vs-content-for-freshers", "build-marketing-portfolio-with-no-experience", "digital-marketing-projects-for-students", "marketing-job-titles-india-explained"],
      careers: ["social-media-manager", "content-marketer", "growth-marketer"],
    },
    playbooks: ["choose-your-first-marketing-role", "build-a-portfolio-in-a-weekend", "instagram-campaign-for-college-fest", "start-a-marketing-newsletter"],
    faqs: [
      {
        q: "Is 1st year too early to start with marketing?",
        a: "No. You do not need to apply for jobs yet. Use the first year to learn the basics from the glossary and career guides, and do a practice case or two. That gives you a head start without any pressure.",
      },
      {
        q: "Do I need a marketing or BBA degree to use Top Funnel?",
        a: "No. Everything is free and open to students from any stream. Many marketing roles hire on skills and proof of work, which you can build here alongside any degree.",
      },
      {
        q: "Does Top Funnel cost anything?",
        a: "No. The jobs board, CV templates, tools, glossary, practice cases, career guides and portfolio are all free. You only need to sign in to save a portfolio.",
      },
    ],
    cta: {
      title: "Start with the skill check",
      body: "Five minutes, no sign-up, and you will know which marketing roles to read about first.",
      primary: P.learn,
      secondary: P.careers,
    },
  },
  {
    slug: "for-final-year-students",
    name: "Final-year students and fresh graduates",
    who: "Placement season or just graduated",
    title: "Top Funnel for final-year students and fresh graduates: get your first marketing job",
    description:
      "A free, step-by-step plan for final-year students and fresh graduates in India to land a first marketing job: pick a role, fix your CV, build a portfolio, apply with salaries shown and prepare for interviews.",
    hero: "You need a job, not another course. Here is the shortest route from where you are to a first marketing offer.",
    problems: [
      "You are applying everywhere and hearing back from almost no one.",
      "Your CV lists college events but nothing that looks like marketing work.",
      "You are not sure if a role pays a fair amount until the final round.",
      "Interview questions on metrics and campaigns make you freeze.",
    ],
    plan: [
      {
        title: "Pick one or two target roles",
        body: "Applying for every marketing job dilutes your CV. Read the career guides and choose the roles that match your strengths.",
        links: [P.careers, post("seo-vs-performance-marketing-vs-content-for-freshers", "SEO vs performance vs content")],
      },
      {
        title: "Rewrite your CV for that role",
        body: "Open the fresher template for your target role and rewrite your projects as marketing outcomes. Use the role keywords listed on the page.",
        links: [P.cv, post("digital-marketing-fresher-resume-no-experience", "Fresher CV with no experience")],
      },
      {
        title: "Build proof in one weekend",
        body: "Do two practice cases for your role and put them in your free portfolio. Add the link to your CV and LinkedIn.",
        links: [P.practice, P.portfolio],
      },
      {
        title: "Apply to roles with the salary shown",
        body: "The jobs board shows the salary or stipend on every card, so you can skip roles that do not fit. Apply to a few good matches every day.",
        links: [P.jobs],
      },
      {
        title: "Mark yourself open to work",
        body: "Turn on open to work in your portfolio so employers who browse talent can find you.",
        links: [P.talent],
      },
      {
        title: "Prepare for interviews with real questions",
        body: "Read the interview questions guide, revise the metrics in the glossary and practise one case out loud.",
        links: [post("marketing-interview-questions-for-freshers", "Marketing interview questions for freshers"), term("roas", "ROAS"), term("ctr", "CTR")],
      },
    ],
    picks: {
      tools: ["ad-metrics-calculator", "utm-builder", "campaign-brief-generator", "serp-preview"],
      glossary: ["ctr", "roas", "cac", "conversion-rate", "kpi", "campaign-brief"],
      practice: ["ctr-drop-diagnosis", "roas-budget-split", "blog-content-strategy-fintech"],
      resources: ["free-courses-certifications", "communities-events"],
      blog: ["how-to-get-digital-marketing-job-as-fresher-india", "marketing-interview-questions-for-freshers", "linkedin-profile-for-marketing-freshers", "marketing-internship-cold-email-templates", "tell-me-about-a-campaign-you-ran-no-experience"],
      cv: ["digital-marketing-executive", "social-media-executive", "content-marketing-executive"],
    },
    playbooks: ["first-marketing-internship-in-30-days", "write-a-fresher-marketing-cv", "linkedin-for-a-marketing-job-search", "performance-marketing-interview-in-7-days", "content-marketing-interview-prep"],
    faqs: [
      {
        q: "I graduated a few months ago with no internship. Is it too late?",
        a: "No. Many freshers start their first marketing job months after graduating. Focus on a clear target role, two or three pieces of proof in a portfolio and steady applications.",
      },
      {
        q: "How many jobs should I apply to each day?",
        a: "Quality matters more than volume. A few well-matched applications with a tailored CV and a portfolio link usually do better than dozens of generic ones.",
      },
      {
        q: "Are the salaries on the jobs board real?",
        a: "Each listing shows the salary or stipend that the employer or source listed. Treat it as a guide and confirm the final number in your offer letter.",
      },
    ],
    cta: {
      title: "Start applying today",
      body: "Open the jobs board, filter for fresher roles and see the salary before you click apply.",
      primary: P.jobs,
      secondary: P.cv,
    },
  },
  {
    slug: "for-interns",
    name: "Interns aiming for a PPO",
    who: "In an internship now and want a pre-placement offer",
    title: "Top Funnel for interns: turn your marketing internship into a full-time offer",
    description:
      "A free plan for marketing interns in India who want a pre-placement offer: learn the language your team uses, track your results, document your work and ask for the offer with confidence.",
    hero: "An internship is a long interview. Here is how to make your work visible and give your manager easy reasons to say yes.",
    problems: [
      "Your team uses words like CAC, ROAS and attribution and you nod along.",
      "You are doing a lot of work but cannot point to results.",
      "You do not know how or when to ask about a full-time role.",
    ],
    plan: [
      {
        title: "Learn the words your team uses",
        body: "Keep the glossary open in a tab. Look up every new term the day you hear it.",
        links: [P.glossary, term("cac", "CAC"), term("attribution-model", "Attribution model")],
      },
      {
        title: "Track your own work properly",
        body: "Tag every link you share with UTM parameters, and use the ad metrics calculator to report results in the same terms as your manager.",
        links: [tool("utm-builder", "UTM builder"), tool("ad-metrics-calculator", "Ad metrics calculator")],
      },
      {
        title: "Write a short weekly update",
        body: "Three lines: what you shipped, what it did, what you will do next. Keep it factual and link to the numbers.",
      },
      {
        title: "Turn your work into portfolio pieces",
        body: "Add a short case for each project to your portfolio, leaving out anything confidential.",
        links: [P.portfolio],
      },
      {
        title: "Ask for the offer at the right time",
        body: "Read the guide on converting an internship, then ask your manager what a full-time role would need from you, ideally a few weeks before the end date.",
        links: [post("convert-marketing-internship-to-full-time-job", "Convert an internship into a full-time job")],
      },
    ],
    picks: {
      tools: ["utm-builder", "ad-metrics-calculator", "funnel-calculator", "ab-test-significance", "cac-ltv-calculator", "nps-calculator"],
      glossary: ["cac", "ltv", "attribution-model", "utm-parameters", "kpi", "okr"],
      practice: ["ctr-drop-diagnosis", "measure-brand-campaign", "reduce-app-churn"],
      resources: ["analytics-seo-tools", "ai-tools-for-marketers"],
      blog: ["convert-marketing-internship-to-full-time-job", "what-is-utm-tracking-for-freshers"],
    },
    playbooks: ["internship-to-full-time-offer", "utm-tracking-for-small-business", "learn-marketing-metrics-in-a-weekend", "write-a-campaign-brief"],
    faqs: [
      {
        q: "When should I ask about a pre-placement offer?",
        a: "A few weeks before your internship ends is common, after you have shipped work you can point to. Ask what a full-time role would need rather than asking for a yes or no.",
      },
      {
        q: "Can I put internship work in my public portfolio?",
        a: "Only what your company is comfortable sharing. Describe the problem, your approach and the type of result, and leave out confidential numbers or ask your manager first.",
      },
      {
        q: "What if I do not get the PPO?",
        a: "You still leave with real experience and portfolio pieces. Update your CV, mark yourself open to work and apply on the jobs board.",
      },
    ],
    cta: {
      title: "Make your work visible",
      body: "Add your internship projects to a free portfolio you can share with your manager and future employers.",
      primary: P.portfolio,
      secondary: { label: "Read the PPO guide", href: "/blog/convert-marketing-internship-to-full-time-job" },
    },
  },
  {
    slug: "for-mba-students",
    name: "MBA students",
    who: "Marketing majors and summer interns",
    title: "Top Funnel for MBA students: prepare for marketing summers and finals",
    description:
      "A free toolkit for MBA marketing students in India: brush up frameworks and metrics, practise brand, growth and product marketing cases, and build a portfolio for summer and final placements.",
    hero: "Frameworks get you through the case round. Numbers and proof of work get you the offer. Use Top Funnel for both.",
    problems: [
      "You know the 4Ps and STP but freeze when asked to compute ROAS or CAC.",
      "Case interviews for brand and product marketing feel unpredictable.",
      "Your CV is strong on leadership but thin on hands-on marketing work.",
    ],
    plan: [
      {
        title: "Refresh frameworks and pair them with numbers",
        body: "Revise STP, positioning and the marketing mix, then the unit economics terms that come up in growth and PM interviews.",
        links: [term("stp-model", "STP model"), term("ltv-cac-ratio", "LTV to CAC ratio"), term("go-to-market", "Go to market")],
      },
      {
        title: "Practise one case every two days",
        body: "Pick brand, growth and product marketing cases. Time yourself and compare your answer with the outline.",
        links: [kase("gtm-b2b-hr-tool", "GTM for a B2B HR tool"), kase("pricing-freemium-saas", "Freemium pricing for SaaS"), P.practice],
      },
      {
        title: "Read role guides for brand and product marketing",
        body: "Understand what the day-to-day work looks like before your summer interview.",
        links: [role("brand-manager", "Brand manager"), role("product-marketing-manager", "Product marketing manager")],
      },
      {
        title: "Write one sharp campaign brief",
        body: "Use the campaign brief generator to structure a brief for a real brand. It is a strong talking point in interviews.",
        links: [tool("campaign-brief-generator", "Campaign brief generator")],
      },
      {
        title: "Publish a portfolio with your best cases",
        body: "Add live projects and case competition entries to your portfolio and share the link with recruiters.",
        links: [P.portfolio],
      },
    ],
    picks: {
      tools: ["campaign-brief-generator", "cac-ltv-calculator", "marketing-budget-planner", "survey-sample-size-calculator", "nps-calculator", "roas-break-even"],
      glossary: ["stp-model", "positioning", "brand-equity", "ltv-cac-ratio", "go-to-market", "pricing-strategy"],
      practice: ["gtm-b2b-hr-tool", "pricing-freemium-saas", "launch-protein-bar-pune", "measure-brand-campaign"],
      resources: ["newsletters-blogs", "swipe-files-inspiration", "podcasts-youtube"],
      careers: ["brand-manager", "product-marketing-manager", "growth-marketer"],
      blog: ["marketing-case-study-interview-round-preparation"],
    },
    playbooks: ["write-a-campaign-brief", "run-a-customer-survey", "audit-a-brands-social-media", "learn-marketing-metrics-in-a-weekend"],
    faqs: [
      {
        q: "Are the practice cases useful for MBA case interviews?",
        a: "Yes, as practice. They are realistic briefs with hints, a framework and an answer outline. They are not taken from any company's actual interview, so use them to build structure and speed.",
      },
      {
        q: "Should an MBA student build a portfolio?",
        a: "It helps, especially for growth, digital and product marketing roles. A link to two or three well-written cases shows how you think beyond your CV.",
      },
      {
        q: "Does Top Funnel list MBA-level jobs?",
        a: "The jobs board focuses on freshers and early-career roles. Filter by level to see what fits, and use the rest of the site to prepare for any marketing interview.",
      },
    ],
    cta: {
      title: "Practise your next case",
      body: "Pick a brand, growth or product marketing brief and answer it in 45 minutes.",
      primary: P.practice,
      secondary: P.careers,
    },
  },
  {
    slug: "for-engineers-and-non-marketing-graduates",
    name: "Engineers and non-marketing graduates",
    who: "B.Tech, B.Sc, B.Com, BA and others",
    title: "Top Funnel for engineers and non-marketing graduates: move into marketing",
    description:
      "A free plan for engineers and graduates from other streams in India who want a marketing job: pick roles that value your skills, learn the basics fast and build proof that beats a marketing degree.",
    hero: "You do not need a marketing degree. Analytical, technical and writing skills are in demand in marketing. You just need to show them in marketing terms.",
    problems: [
      "Recruiters ask why someone from your stream wants marketing.",
      "You do not know which marketing roles value analytical or technical skills.",
      "You have no marketing internship or coursework to point to.",
    ],
    plan: [
      {
        title: "Start with roles that reward your background",
        body: "Engineers and science graduates often fit performance marketing, SEO, growth and marketing analytics. Commerce graduates often fit performance and CRM. Read the guides to compare.",
        links: [role("performance-marketer", "Performance marketer"), role("seo-specialist", "SEO specialist"), role("marketing-analyst", "Marketing analyst")],
      },
      {
        title: "Learn the core vocabulary in a week",
        body: "Go through the metrics and funnel terms in the glossary. Many will feel familiar if you are comfortable with numbers.",
        links: [P.glossary, term("funnel-analysis", "Funnel analysis"), term("statistical-significance", "Statistical significance")],
      },
      {
        title: "Do two cases that use your strengths",
        body: "Pick analytical cases first. Your structured answers become your best portfolio pieces.",
        links: [kase("ctr-drop-diagnosis", "Diagnose a CTR drop"), kase("roas-budget-split", "Split a budget by ROAS")],
      },
      {
        title: "Write a CV that translates your projects",
        body: "Rewrite your final-year project, internships or side projects in marketing terms: audience, goal, what you did, result.",
        links: [cvt("marketing-analyst", "Marketing analyst CV template"), cvt("seo-executive", "SEO executive CV template")],
      },
      {
        title: "Publish a portfolio and apply",
        body: "Put your cases in your portfolio, add the link to your CV and apply to fresher roles.",
        links: [P.portfolio, P.jobs],
      },
    ],
    picks: {
      tools: ["ab-test-significance", "funnel-calculator", "serp-preview", "meta-tag-generator", "faq-schema-generator", "cac-ltv-calculator"],
      glossary: ["web-analytics", "event-tracking", "technical-seo", "ab-testing", "attribution-model", "cohort-analysis"],
      practice: ["ctr-drop-diagnosis", "roas-budget-split", "seo-plan-coaching-institute", "reduce-app-churn"],
      resources: ["analytics-seo-tools", "free-courses-certifications", "ai-tools-for-marketers"],
      careers: ["performance-marketer", "seo-specialist", "marketing-analyst", "growth-marketer"],
      cv: ["marketing-analyst", "seo-executive", "growth-marketing-executive"],
      blog: ["marketing-job-from-non-marketing-degree", "ab-testing-explained-for-marketing-freshers"],
    },
    playbooks: ["switch-to-marketing-from-engineering", "learn-seo-basics-in-a-month", "performance-marketing-interview-in-7-days"],
    faqs: [
      {
        q: "How do I answer why I want marketing after engineering?",
        a: "Connect it to something real: a project where you cared about users, growth or data, plus the proof of work you have since built. A short, specific story works better than a general passion statement.",
      },
      {
        q: "Will I need to learn coding for marketing?",
        a: "Not for most roles. Basic spreadsheet skills, analytics tools and clear writing matter more. Technical skills are a bonus in SEO, growth and marketing analytics.",
      },
      {
        q: "Should I do a paid certification first?",
        a: "Usually not before you have tried the work. Start with free courses and practice cases. The blog post on certifications explains which ones are worth it for freshers.",
      },
    ],
    cta: {
      title: "See which role fits your background",
      body: "Compare ten marketing roles, the skills each one needs and a free roadmap.",
      primary: P.careers,
      secondary: P.learn,
    },
  },
  {
    slug: "for-career-switchers",
    name: "Working professionals switching careers",
    who: "Sales, operations, teaching, support, IT and more",
    title: "Top Funnel for career switchers: move into marketing from another job",
    description:
      "A free plan for working professionals in India switching into marketing: map your existing skills, learn on evenings and weekends, build a portfolio and apply for roles that value experience.",
    hero: "You already have work experience. The job is to translate it into marketing and add a little proof, not to start from zero.",
    problems: [
      "You can only learn in the evenings and on weekends.",
      "Fresher jobs feel like a step back, but you lack marketing experience.",
      "You are not sure which of your current skills count in marketing.",
    ],
    plan: [
      {
        title: "Map your current work to a marketing role",
        body: "Sales maps well to growth and product marketing, customer support to lifecycle and community, teaching to content, IT to analytics and SEO. Read the guides for the closest fit.",
        links: [role("lifecycle-crm-manager", "Lifecycle and CRM manager"), role("community-manager", "Community manager"), P.careers],
      },
      {
        title: "Follow the 16-week roadmap at your own pace",
        body: "Each career guide has a free roadmap with YouTube searches in English and Hindi. One hour a day is enough to make progress.",
        links: [P.careers, res("free-courses-certifications", "Free courses and certifications")],
      },
      {
        title: "Do a project inside your current job",
        body: "Offer to help your company's marketing team, write a customer email sequence or analyse a funnel. Real work beats coursework.",
        links: [kase("email-welcome-flow-d2c", "Email welcome flow case"), tool("funnel-calculator", "Funnel calculator")],
      },
      {
        title: "Build a portfolio with old and new work",
        body: "Include relevant work from your current job, framed with the problem, your action and the result.",
        links: [P.portfolio],
      },
      {
        title: "Apply and talk to people",
        body: "Apply to roles on the jobs board and book a call if you want a second opinion on your plan.",
        links: [P.jobs, P.book],
      },
    ],
    picks: {
      tools: ["funnel-calculator", "email-subject-tester", "campaign-brief-generator", "nps-calculator", "cac-ltv-calculator"],
      glossary: ["customer-journey", "crm", "lead-nurturing", "customer-segmentation", "retention-rate", "b2b-marketing"],
      practice: ["email-welcome-flow-d2c", "gtm-b2b-hr-tool", "linkedin-thought-leadership"],
      resources: ["free-courses-certifications", "communities-events", "email-crm-tools"],
      careers: ["lifecycle-crm-manager", "product-marketing-manager", "community-manager"],
      blog: ["marketing-job-from-non-marketing-degree", "linkedin-profile-for-marketing-freshers"],
    },
    playbooks: ["switch-to-marketing-from-engineering", "choose-your-first-marketing-role", "linkedin-for-a-marketing-job-search", "start-a-marketing-newsletter"],
    faqs: [
      {
        q: "Will I have to start at a fresher salary?",
        a: "Sometimes, but not always. Roles that value your past experience, like product marketing for ex-sales or CRM for ex-support, may count it. Check the salary on each listing before applying.",
      },
      {
        q: "How long does a switch usually take?",
        a: "It varies a lot with your background and time available. The career guides use a 16-week roadmap as a structure, which you can stretch to fit your schedule.",
      },
      {
        q: "Can I learn in Hindi?",
        a: "Yes. Each career roadmap step links to YouTube searches in both English and Hindi.",
      },
    ],
    cta: {
      title: "Map your skills to a marketing role",
      body: "Read the guides and pick the role closest to the work you already do.",
      primary: P.careers,
      secondary: P.book,
    },
  },
  {
    slug: "for-freelancers-and-creators",
    name: "Freelancers and creators",
    who: "Social media freelancers, writers, designers, creators",
    title: "Top Funnel for freelancers and creators: package your work and win clients",
    description:
      "Free tools and a portfolio for marketing freelancers and creators in India: format captions, track links, report results in client language and show your work on one page.",
    hero: "Clients pay for results they can see. Use free tools to measure your work and a portfolio to show it.",
    problems: [
      "Clients ask what results you got and you only have follower counts.",
      "Your work lives across Instagram, Drive and WhatsApp with no single link.",
      "You quote prices without a clear way to show return on spend.",
    ],
    plan: [
      {
        title: "Put your best work on one page",
        body: "Create a free portfolio with three to five projects, each with the brief, what you made and what happened.",
        links: [P.portfolio],
      },
      {
        title: "Track every link you share for clients",
        body: "Add UTM parameters to bio links and campaign links so the client can see results in their analytics.",
        links: [tool("utm-builder", "UTM builder"), term("utm-parameters", "UTM parameters")],
      },
      {
        title: "Report in numbers clients understand",
        body: "Use the ad metrics calculator to turn spend, clicks and sales into CTR, CPC and ROAS for monthly reports.",
        links: [tool("ad-metrics-calculator", "Ad metrics calculator"), tool("engagement-rate-calculator", "Engagement rate calculator"), term("vanity-metrics", "Vanity metrics")],
      },
      {
        title: "Polish posts before they go out",
        body: "Check length and formatting with the social post checker and the caption formatter.",
        links: [tool("social-post-checker", "Social post checker"), tool("hashtag-and-caption-formatter", "Caption formatter")],
      },
      {
        title: "Find steady work",
        body: "Browse the jobs board for remote and part-time marketing roles, and mark yourself open to work.",
        links: [P.jobs, post("remote-marketing-jobs-from-india", "Remote marketing jobs from India")],
      },
    ],
    picks: {
      tools: ["hashtag-and-caption-formatter", "social-post-checker", "engagement-rate-calculator", "headline-hook-checker", "content-calendar-generator", "whatsapp-link-generator", "utm-builder", "ad-metrics-calculator"],
      glossary: ["engagement-rate", "reach", "ugc", "influencer-marketing", "brand-voice", "content-pillars"],
      practice: ["instagram-audit-local-cafe", "influencer-plan-skincare", "linkedin-thought-leadership"],
      resources: ["design-video-tools", "social-content-tools", "swipe-files-inspiration", "ai-tools-for-marketers"],
      careers: ["social-media-manager", "content-marketer"],
    },
    playbooks: ["audit-a-brands-social-media", "plan-a-diwali-sale-for-a-d2c-brand", "utm-tracking-for-small-business", "start-a-marketing-newsletter"],
    faqs: [
      {
        q: "Can freelancers use the portfolio page?",
        a: "Yes. It is a free one-page portfolio for anyone in marketing. Add client projects you are allowed to share and send the link with proposals.",
      },
      {
        q: "Are the tools free for client work?",
        a: "Yes. The tools are free, need no sign-up and run in your browser. Nothing you type is stored.",
      },
      {
        q: "Does the jobs board list freelance roles?",
        a: "It focuses on internships and early-career jobs, including remote ones. Check each listing for the type of work.",
      },
    ],
    cta: {
      title: "Build a portfolio clients can scan in a minute",
      body: "One link with your best work, results and skills.",
      primary: P.portfolio,
      secondary: P.tools,
    },
  },
  {
    slug: "for-colleges-and-professors",
    name: "Placement cells and professors",
    who: "Training and placement officers, faculty, student clubs",
    title: "Top Funnel for colleges and professors: free marketing practice for your students",
    description:
      "Free resources for placement cells, professors and marketing clubs in India: practice cases for class, tools for assignments, a glossary for revision and CV templates for placement prep.",
    hero: "Give students practical marketing work without buying software. Everything here is free and works in a browser.",
    problems: [
      "Students know theory but struggle with practical questions in placement interviews.",
      "Assignments need real data or tools that the college does not pay for.",
      "Placement prep is rushed and CVs all look the same.",
    ],
    plan: [
      {
        title: "Use practice cases as class exercises",
        body: "Each case has a brief, the task, hints, a framework and an answer outline. Assign one per week or use it in a 45-minute session.",
        links: [P.practice, kase("launch-protein-bar-pune", "Launch a protein bar in Pune")],
      },
      {
        title: "Run assignments with free tools",
        body: "Students can calculate ad metrics, test significance or draft a campaign brief without installing anything.",
        links: [P.tools, tool("campaign-brief-generator", "Campaign brief generator")],
      },
      {
        title: "Share the glossary for revision",
        body: "Each term has a plain definition, examples and related terms. Useful before exams and interviews.",
        links: [P.glossary],
      },
      {
        title: "Run a CV and portfolio week before placements",
        body: "Point students to the fresher CV templates and ask each one to publish a portfolio with two cases.",
        links: [P.cv, P.portfolio],
      },
      {
        title: "Share live openings",
        body: "Share the jobs board with students. Every listing shows the salary or stipend.",
        links: [P.jobs],
      },
    ],
    picks: {
      tools: ["campaign-brief-generator", "ad-metrics-calculator", "ab-test-significance", "survey-sample-size-calculator", "nps-calculator", "funnel-calculator"],
      glossary: ["marketing-mix", "stp-model", "customer-journey", "aida-model", "campaign-brief", "kpi"],
      practice: ["launch-protein-bar-pune", "diwali-campaign-sweets", "brand-name-and-tagline", "quick-commerce-launch-snacks"],
      resources: ["free-courses-certifications", "swipe-files-inspiration", "on-top-funnel"],
      blog: ["free-marketing-tools-for-students", "digital-marketing-projects-for-students"],
      cv: ["digital-marketing-executive", "brand-marketing-executive"],
    },
    playbooks: ["teach-a-marketing-class-with-free-tools", "run-a-placement-prep-week", "write-a-campaign-brief"],
    faqs: [
      {
        q: "Can I use the practice cases in my classroom?",
        a: "Yes, they are free to use for teaching. Link students to the case page so they always see the latest version.",
      },
      {
        q: "Do students need accounts?",
        a: "No. Students only need to sign in if they want to save a portfolio. Cases, tools, glossary and CV templates work without an account.",
      },
      {
        q: "Can a college post internship openings?",
        a: "Employers can post marketing jobs and internships for free. If your college has recruiter partners, share the post-job page with them.",
      },
    ],
    cta: {
      title: "Pick a case for your next class",
      body: "Briefs with hints and answer outlines, ready to use.",
      primary: P.practice,
      secondary: { label: "Teaching playbook", href: "/use-cases/teach-a-marketing-class-with-free-tools" },
    },
  },
  {
    slug: "for-employers-and-startups",
    name: "Startups and recruiters",
    who: "Hiring marketing freshers and interns",
    title: "Top Funnel for employers: hire marketing freshers and interns for free",
    description:
      "Hire marketing freshers and interns in India for free: post a job with the salary shown, browse portfolios of students open to work and use practice cases as fair take-home tasks.",
    hero: "Find freshers who can show their work, not just list it. Posting is free and every listing shows the salary.",
    problems: [
      "Job portals send hundreds of applications with nothing to tell them apart.",
      "You want to see real work before the first call.",
      "You need a fair, short assignment that tests marketing thinking.",
    ],
    plan: [
      {
        title: "Post the role with the salary",
        body: "Posting is free. Every listing is reviewed and shows the salary, which helps the right people apply.",
        links: [P.postJob],
      },
      {
        title: "Browse portfolios of people open to work",
        body: "Filter talent by area and experience, read their work and reach out through their links.",
        links: [P.talent],
      },
      {
        title: "Use a practice case as a take-home task",
        body: "Pick a case close to the job and ask candidates for a short answer. The briefs are public, so judge the thinking, not just the format.",
        links: [P.practice, kase("instagram-audit-local-cafe", "Instagram audit for a local cafe")],
      },
      {
        title: "Write a clear job description",
        body: "Use the career guides to describe the skills that matter for the role and the CV pages to see the keywords candidates use.",
        links: [P.careers, P.cv],
      },
    ],
    picks: {
      practice: ["instagram-audit-local-cafe", "ctr-drop-diagnosis", "blog-content-strategy-fintech", "email-welcome-flow-d2c"],
      careers: ["performance-marketer", "social-media-manager", "content-marketer", "growth-marketer"],
      glossary: ["campaign-brief", "kpi", "engagement-rate", "roas"],
    },
    playbooks: ["hire-a-marketing-fresher", "teach-a-marketing-class-with-free-tools"],
    faqs: [
      {
        q: "Is posting a job really free?",
        a: "Yes. Posting is free. Each listing is reviewed before it goes live and must include the salary or stipend.",
      },
      {
        q: "Can I contact candidates directly from the talent page?",
        a: "The talent page lists portfolios of people who marked themselves open to work. You reach out through the links they choose to share.",
      },
      {
        q: "Can I use the practice cases as assignments?",
        a: "Yes. Keep the task short and paid if it is long, and tell candidates how you will evaluate it.",
      },
    ],
    cta: {
      title: "Post your marketing role",
      body: "Free, reviewed and shown with the salary to students and freshers across India.",
      primary: P.postJob,
      secondary: P.talent,
    },
  },
  {
    slug: "for-small-business-owners",
    name: "Small business owners and D2C founders",
    who: "Shops, cafes, coaching centres, D2C brands",
    title: "Top Funnel for small business owners: learn practical marketing for free",
    description:
      "Free marketing tools and simple guides for small business owners and D2C founders in India: track your links, plan a small ad test, read your numbers and hire a marketing fresher when you are ready.",
    hero: "You do not need an agency to start. Learn the basics, measure what works and hire help when it is worth it.",
    problems: [
      "You spend on ads or influencers and cannot tell what worked.",
      "Marketing advice online is either too basic or too technical.",
      "You want to hire someone but are not sure what role you need.",
    ],
    plan: [
      {
        title: "Learn the five numbers that matter",
        body: "Start with CAC, ROAS, conversion rate, AOV and repeat purchase. The glossary explains each in plain English with examples.",
        links: [term("cac", "CAC"), term("roas", "ROAS"), term("aov", "AOV"), term("conversion-rate", "Conversion rate")],
      },
      {
        title: "Tag every link you share",
        body: "Use UTM links on Instagram, WhatsApp and Google listings so you can see which channel brings visitors and orders.",
        links: [tool("utm-builder", "UTM builder"), tool("whatsapp-link-generator", "WhatsApp link generator")],
      },
      {
        title: "Know your break-even before you spend",
        body: "Use the break-even ROAS calculator with your margin to see what your ads must return to make money.",
        links: [tool("roas-break-even", "Break-even ROAS calculator"), tool("discount-margin-calculator", "Discount and margin calculator")],
      },
      {
        title: "Run a small, planned test",
        body: "Follow the playbook for a small ad test with a clear question, budget and stop rule.",
        links: [{ label: "Small ad test playbook", href: "/use-cases/plan-a-small-ad-test-for-a-local-business" }],
      },
      {
        title: "Hire a fresher when you are ready",
        body: "Post a role for free, or browse portfolios of marketing freshers who are open to work.",
        links: [P.postJob, P.talent],
      },
    ],
    picks: {
      tools: ["roas-break-even", "discount-margin-calculator", "marketing-budget-planner", "cac-ltv-calculator", "whatsapp-link-generator", "utm-builder", "nps-calculator"],
      glossary: ["cac", "aov", "d2c", "whatsapp-marketing", "local-seo", "retargeting"],
      practice: ["diwali-campaign-sweets", "email-welcome-flow-d2c", "quick-commerce-launch-snacks"],
      resources: ["ads-platforms-libraries", "email-crm-tools", "design-video-tools"],
    },
    playbooks: ["plan-a-small-ad-test-for-a-local-business", "plan-a-diwali-sale-for-a-d2c-brand", "utm-tracking-for-small-business", "run-a-customer-survey", "hire-a-marketing-fresher"],
    faqs: [
      {
        q: "Is Top Funnel a marketing agency?",
        a: "No. It is a free site with tools, guides and a jobs board. You can learn and measure on your own, or hire a fresher through the jobs board.",
      },
      {
        q: "Do the tools connect to my ad accounts?",
        a: "No. You type in your own numbers and the tool does the maths in your browser. Nothing is stored or connected.",
      },
      {
        q: "What should a first marketing hire do?",
        a: "It depends on where your customers come from. If it is Instagram, a social media executive. If it is search or ads, a performance or SEO fresher. The career guides describe each role.",
      },
    ],
    cta: {
      title: "Find your break-even before you spend",
      body: "Enter your price and margin and see the ROAS your ads need.",
      primary: tool("roas-break-even", "Open the break-even calculator"),
      secondary: P.postJob,
    },
  },
];

/* ------------------------------------------------------------------ */
/* Playbooks                                                           */
/* ------------------------------------------------------------------ */

export const PLAYBOOKS: Playbook[] = [
  /* ---------------- Get hired ---------------- */
  {
    slug: "build-a-portfolio-in-a-weekend",
    group: "Get hired",
    title: "Build a marketing portfolio in one weekend",
    short: "Two practice cases, one page, one link for your CV.",
    description: "A step-by-step weekend plan to build a marketing portfolio with no experience: pick two cases, write them up, publish a free one-page portfolio and add it to your CV and LinkedIn.",
    who: "Students and freshers with no marketing work to show yet.",
    time: "About 8 to 10 hours over a weekend",
    outcome: "A public portfolio link with two marketing cases, your skills and contact links.",
    steps: [
      {
        title: "Friday evening: pick your target role",
        body: "Choose one role so your portfolio tells one story. Read its career guide and note the core skills.",
        links: [P.careers, P.learn],
      },
      {
        title: "Saturday morning: do the first case",
        body: "Pick a starter practice case for your role. Spend two to three hours writing a structured answer.",
        links: [kase("instagram-audit-local-cafe", "Instagram audit for a local cafe"), kase("seo-plan-coaching-institute", "SEO plan for a coaching institute"), P.practice],
      },
      {
        title: "Saturday afternoon: do a second, different case",
        body: "Pick one that shows a different skill, such as a numbers case if the first was creative.",
        links: [kase("roas-budget-split", "Split a budget by ROAS"), kase("brand-name-and-tagline", "Brand name and tagline")],
      },
      {
        title: "Sunday morning: write each case as a short story",
        body: "Use four parts: the problem, your approach, what you would do, how you would measure it. Add one visual made in a free design tool.",
        links: [res("design-video-tools", "Free design and video tools"), post("build-marketing-portfolio-with-no-experience", "Portfolio with no experience")],
      },
      {
        title: "Sunday afternoon: publish your portfolio",
        body: "Sign in, fill in your headline, skills and links, and add both cases. Turn on open to work if you are job hunting.",
        links: [P.login, P.portfolio],
      },
      {
        title: "Sunday evening: share it",
        body: "Add the link to your CV, LinkedIn featured section and email signature.",
        links: [P.cv],
      },
    ],
    picks: {
      practice: ["instagram-audit-local-cafe", "seo-plan-coaching-institute", "roas-budget-split", "brand-name-and-tagline"],
      tools: ["campaign-brief-generator", "social-post-checker"],
      resources: ["design-video-tools", "swipe-files-inspiration"],
      blog: ["build-marketing-portfolio-with-no-experience", "marketing-portfolio-website-for-free", "digital-marketing-projects-for-students"],
    },
    mistakes: [
      "Adding ten half-finished pieces instead of two strong ones.",
      "Describing what you did without saying how you would measure success.",
      "Copying a brand's real campaign and presenting it as your own work.",
      "Forgetting to add the portfolio link to your CV.",
    ],
    faqs: [
      { q: "Can practice cases count as portfolio work?", a: "Yes, as long as you label them as practice or self-initiated projects. Recruiters mainly want to see how you think." },
      { q: "Do I need a website or domain?", a: "No. The free portfolio gives you a shareable page. You can add any other links you already have." },
    ],
    related: ["write-a-fresher-marketing-cv", "first-marketing-internship-in-30-days", "start-a-marketing-newsletter"],
  },
  {
    slug: "first-marketing-internship-in-30-days",
    group: "Get hired",
    title: "Land your first marketing internship in 30 days",
    short: "A four-week plan: role, CV, proof, applications.",
    description: "A 30-day plan for students in India to land a first marketing internship: choose a role, write a fresher CV, build two portfolio pieces and apply to internships with the stipend shown.",
    who: "Students looking for a first marketing internship.",
    time: "30 days, about one hour a day",
    outcome: "A focused CV, a portfolio, and a steady stream of applications to relevant internships.",
    steps: [
      {
        title: "Days 1 to 3: choose a role",
        body: "Take the skill check and read two career guides. Pick the one you would enjoy doing every day.",
        links: [P.learn, P.careers],
      },
      {
        title: "Days 4 to 7: write your CV",
        body: "Start from the fresher template for your role. Turn college projects, clubs and events into marketing outcomes.",
        links: [P.cv, post("digital-marketing-fresher-resume-no-experience", "Fresher CV with no experience")],
      },
      {
        title: "Days 8 to 14: build two pieces of proof",
        body: "Do two practice cases and publish them in your portfolio.",
        links: [P.practice, P.portfolio],
      },
      {
        title: "Days 15 to 30: apply every day",
        body: "Filter the jobs board for internships. Apply to a few good matches each day with your portfolio link.",
        links: [P.jobs, post("marketing-internship-cold-email-templates", "Cold email templates for internships"), post("how-to-get-digital-marketing-job-as-fresher-india", "Getting a first marketing job")],
      },
      {
        title: "Every weekend: learn and prepare",
        body: "Revise common interview questions and the terms that come up in your role.",
        links: [post("marketing-interview-questions-for-freshers", "Interview questions for freshers"), P.glossary],
      },
    ],
    picks: {
      cv: ["digital-marketing-executive", "social-media-executive", "content-marketing-executive"],
      practice: ["instagram-audit-local-cafe", "blog-content-strategy-fintech"],
      blog: ["marketing-internship-cold-email-templates", "linkedin-profile-for-marketing-freshers", "how-to-get-digital-marketing-job-as-fresher-india", "digital-marketing-fresher-resume-no-experience"],
      resources: ["free-courses-certifications", "communities-events"],
    },
    mistakes: [
      "Sending the same generic CV to every role.",
      "Waiting to finish a course before applying.",
      "Ignoring the stipend until the offer stage.",
      "Not following up after an interview.",
    ],
    faqs: [
      { q: "Is 30 days enough to get an internship?", a: "It is enough to get ready and start applying well. How fast you get an offer depends on the market, your city and your fit, so keep the routine going after day 30." },
      { q: "Should I take an unpaid internship?", a: "That is your call. The jobs board shows the stipend on every listing so you can compare options before you apply." },
    ],
    related: ["build-a-portfolio-in-a-weekend", "write-a-fresher-marketing-cv", "choose-your-first-marketing-role"],
  },
  {
    slug: "performance-marketing-interview-in-7-days",
    group: "Get hired",
    title: "Prepare for a performance marketing interview in 7 days",
    short: "Metrics, diagnosis cases and a mock answer, day by day.",
    description: "A 7-day plan to prepare for a fresher performance marketing interview in India: learn the metrics, practise calculations, solve diagnosis cases and prepare stories for your CV.",
    who: "Freshers and interns with a performance marketing interview coming up.",
    time: "7 days, 1 to 2 hours a day",
    outcome: "Confidence with ad metrics, two practised cases and clear answers about your own work.",
    steps: [
      {
        title: "Day 1: read the role guide",
        body: "Understand what a performance marketer does day to day and which skills matter.",
        links: [role("performance-marketer", "Performance marketer guide")],
      },
      {
        title: "Day 2: learn the core metrics",
        body: "CTR, CPC, CPM, CPA, conversion rate and ROAS. Learn the formula and one example for each.",
        links: [term("ctr", "CTR"), term("cpc", "CPC"), term("cpm", "CPM"), term("cpa", "CPA"), term("roas", "ROAS")],
      },
      {
        title: "Day 3: practise calculations",
        body: "Make up a few campaigns and calculate their metrics, then check yourself with the calculators.",
        links: [tool("ad-metrics-calculator", "Ad metrics calculator"), tool("roas-break-even", "Break-even ROAS")],
      },
      {
        title: "Day 4: solve a diagnosis case",
        body: "Interviewers love asking why a metric dropped. Work through the CTR drop case out loud.",
        links: [kase("ctr-drop-diagnosis", "Diagnose a CTR drop")],
      },
      {
        title: "Day 5: solve a budget case",
        body: "Practise splitting budget across channels using ROAS and explaining the trade-offs.",
        links: [kase("roas-budget-split", "Split a budget by ROAS")],
      },
      {
        title: "Day 6: learn tracking and testing",
        body: "Understand UTMs, attribution and A/B tests well enough to explain them simply.",
        links: [term("attribution-model", "Attribution model"), tool("utm-builder", "UTM builder"), tool("ab-test-significance", "A/B test calculator")],
      },
      {
        title: "Day 7: mock interview",
        body: "Go through the interview questions post and answer each out loud. Prepare two stories from your CV or portfolio.",
        links: [post("marketing-interview-questions-for-freshers", "Interview questions for freshers")],
      },
    ],
    picks: {
      tools: ["ad-metrics-calculator", "roas-break-even", "cac-ltv-calculator", "ab-test-significance", "utm-builder"],
      glossary: ["ctr", "cpc", "cpm", "cpa", "roas", "quality-score", "retargeting", "creative-fatigue"],
      practice: ["ctr-drop-diagnosis", "roas-budget-split", "landing-page-critique-edtech"],
      resources: ["ads-platforms-libraries"],
      cv: ["digital-marketing-executive", "growth-marketing-executive"],
      blog: ["performance-marketing-metrics-for-beginners", "marketing-case-study-interview-round-preparation"],
    },
    mistakes: [
      "Memorising formulas without being able to explain what a number means for the business.",
      "Jumping to answers in a diagnosis question instead of asking clarifying questions.",
      "Saying ROAS is the only metric that matters.",
    ],
    faqs: [
      { q: "Will they ask me to calculate in the interview?", a: "Often, yes, with simple numbers. Practise without a calculator and explain each step as you go." },
      { q: "Do I need ad account experience?", a: "It helps, but freshers are often hired on understanding. The ad libraries in the resources section let you study real ads for free." },
    ],
    related: ["content-marketing-interview-prep", "audit-a-brands-social-media", "plan-a-small-ad-test-for-a-local-business"],
  },
  {
    slug: "content-marketing-interview-prep",
    group: "Get hired",
    title: "Prepare for a content marketing interview",
    short: "Writing samples, SEO basics and a content strategy case.",
    description: "How to prepare for a fresher content marketing interview in India: prepare writing samples, learn SEO and content basics, practise a content strategy case and talk about results.",
    who: "Freshers applying for content, copywriting or social content roles.",
    time: "About 5 days, 1 to 2 hours a day",
    outcome: "Two writing samples, a content strategy answer and clear talking points on measuring content.",
    steps: [
      {
        title: "Read the content marketer guide",
        body: "Understand the skills employers look for and the tools content teams use.",
        links: [role("content-marketer", "Content marketer guide")],
      },
      {
        title: "Learn the language",
        body: "Content pillars, calendars, search intent, hooks and CTAs come up in most interviews.",
        links: [term("content-pillars", "Content pillars"), term("content-calendar", "Content calendar"), term("search-intent", "Search intent"), term("hook", "Hook")],
      },
      {
        title: "Prepare two writing samples",
        body: "One long piece, like a blog post, and one short piece, like a post or email. Check headlines and subject lines with the free tools.",
        links: [tool("word-counter-readability", "Readability checker"), tool("headline-hook-checker", "Headline and hook checker"), tool("serp-preview", "SERP preview")],
      },
      {
        title: "Practise a content strategy case",
        body: "Plan topics, formats and distribution for a brand, then say how you would measure success.",
        links: [kase("blog-content-strategy-fintech", "Blog strategy for a fintech"), kase("linkedin-thought-leadership", "LinkedIn thought leadership")],
      },
      {
        title: "Put samples in your portfolio",
        body: "Recruiters want a link they can open before the call.",
        links: [P.portfolio, cvt("content-marketing-executive", "Content marketing CV template")],
      },
    ],
    picks: {
      tools: ["word-counter-readability", "headline-hook-checker", "content-calendar-generator", "serp-preview", "email-subject-tester"],
      glossary: ["content-marketing", "content-pillars", "copywriting", "search-intent", "seo", "cta"],
      practice: ["blog-content-strategy-fintech", "linkedin-thought-leadership"],
      resources: ["newsletters-blogs", "swipe-files-inspiration"],
      careers: ["content-marketer", "seo-specialist"],
      blog: ["content-marketing-vs-social-media-marketing-career"],
    },
    mistakes: [
      "Sharing only creative writing with no business goal.",
      "Not knowing how content is measured beyond likes.",
      "Sending samples as attachments instead of a link.",
    ],
    faqs: [
      { q: "What if I have never been published?", a: "Write samples for a brand you like and label them as self-initiated. A newsletter or blog you run yourself also counts." },
      { q: "Do content roles need SEO?", a: "Most written content roles expect basic SEO: search intent, keywords, titles and meta descriptions." },
    ],
    related: ["start-a-marketing-newsletter", "learn-seo-basics-in-a-month", "build-a-portfolio-in-a-weekend"],
  },
  {
    slug: "write-a-fresher-marketing-cv",
    group: "Get hired",
    title: "Write a fresher marketing CV that gets shortlisted",
    short: "Pick a role template, rewrite projects as outcomes, add proof.",
    description: "How to write a fresher marketing CV in India with no experience: pick a role-specific template, rewrite projects as marketing outcomes, use the right keywords and link your portfolio.",
    who: "Students and freshers applying for marketing roles.",
    time: "2 to 3 hours",
    outcome: "A one-page CV tailored to one marketing role, with a portfolio link.",
    steps: [
      {
        title: "Choose the template for your target role",
        body: "Each CV page has a fresher version, the keywords for that role and what to include.",
        links: [P.cv, cvt("digital-marketing-executive", "Digital marketing executive")],
      },
      {
        title: "Rewrite each project as an outcome",
        body: "Use the pattern: what you did, for whom, and what changed. Keep any numbers honest.",
        links: [post("digital-marketing-fresher-resume-no-experience", "Fresher CV with no experience")],
      },
      {
        title: "Add skills you can prove",
        body: "List tools and skills you have actually used. If a free tool helped you in a project, name the skill rather than the website.",
        links: [P.tools],
      },
      {
        title: "Link your portfolio",
        body: "Put your portfolio link near your name at the top.",
        links: [P.portfolio],
      },
      {
        title: "Tailor it for every application",
        body: "Mirror two or three words from the job listing in your summary.",
        links: [P.jobs],
      },
    ],
    picks: {
      cv: ["digital-marketing-executive", "social-media-executive", "content-marketing-executive", "seo-executive", "marketing-analyst"],
      blog: ["digital-marketing-fresher-resume-no-experience", "marketing-certifications-worth-it-for-freshers"],
    },
    mistakes: [
      "Two pages of college activities with no marketing angle.",
      "Listing every tool you have heard of.",
      "Adding made-up metrics that fall apart in the interview.",
    ],
    faqs: [
      { q: "Should a fresher CV be one page?", a: "Yes, one page is the norm for freshers. Keep only what supports the role you are applying for." },
      { q: "Should I list certifications?", a: "List the relevant ones briefly. The blog post on certifications covers which are worth the time." },
    ],
    related: ["build-a-portfolio-in-a-weekend", "first-marketing-internship-in-30-days", "choose-your-first-marketing-role"],
  },
  {
    slug: "audit-a-brands-social-media",
    group: "Get hired",
    title: "Audit a brand's social media for an interview task",
    short: "A simple structure for a social audit assignment.",
    description: "How to complete a social media audit assignment for a marketing interview: set the goal, review content and engagement, compare with competitors and present clear recommendations.",
    who: "Candidates for social media, content and brand roles who got an audit as a take-home task.",
    time: "3 to 5 hours",
    outcome: "A short, structured audit with findings and three to five recommendations.",
    steps: [
      {
        title: "Define the goal and the audience",
        body: "Start with what the brand wants from social and who it is talking to.",
        links: [term("target-audience", "Target audience"), term("brand-voice", "Brand voice")],
      },
      {
        title: "Review the last 20 to 30 posts",
        body: "Note format, topic, hook and CTA for each. Group them into content pillars.",
        links: [term("content-pillars", "Content pillars"), term("hook", "Hook")],
      },
      {
        title: "Look at engagement, not just followers",
        body: "Estimate engagement rate per post type from public numbers and spot patterns.",
        links: [tool("engagement-rate-calculator", "Engagement rate calculator"), term("engagement-rate", "Engagement rate"), term("vanity-metrics", "Vanity metrics")],
      },
      {
        title: "Compare with two competitors",
        body: "Look at what they post and how often. Ad libraries show their running ads.",
        links: [res("ads-platforms-libraries", "Ad platforms and libraries"), term("share-of-voice", "Share of voice")],
      },
      {
        title: "Write recommendations and a sample post",
        body: "Give three to five specific changes and one example post checked with the free tools.",
        links: [tool("social-post-checker", "Social post checker"), tool("hashtag-and-caption-formatter", "Caption formatter")],
      },
      {
        title: "Practise with a case first",
        body: "If you have time, do the cafe audit case to rehearse the structure.",
        links: [kase("instagram-audit-local-cafe", "Instagram audit for a local cafe")],
      },
    ],
    picks: {
      tools: ["engagement-rate-calculator", "social-post-checker", "headline-hook-checker", "hashtag-and-caption-formatter"],
      glossary: ["engagement-rate", "content-pillars", "brand-voice", "social-listening", "share-of-voice", "ugc"],
      practice: ["instagram-audit-local-cafe", "influencer-plan-skincare"],
      resources: ["social-content-tools", "swipe-files-inspiration"],
      careers: ["social-media-manager"],
    },
    mistakes: [
      "Only listing what is wrong without saying what to do.",
      "Judging by follower count instead of engagement and fit with goals.",
      "Inventing private numbers you cannot know.",
      "Sending a 30-slide deck when 8 clear slides would do.",
    ],
    faqs: [
      { q: "How long should the audit be?", a: "Follow the brief. If there is no limit, a short deck or document that can be read in ten minutes is usually right." },
      { q: "Can I add this to my portfolio?", a: "Yes, once the hiring process is over, unless the company asked you not to share it." },
    ],
    related: ["build-a-portfolio-in-a-weekend", "content-marketing-interview-prep", "instagram-campaign-for-college-fest"],
  },
  {
    slug: "choose-your-first-marketing-role",
    group: "Get hired",
    title: "Choose your first marketing role",
    short: "Compare ten roles, try one small task each, decide.",
    description: "How to choose your first marketing role as a student or fresher in India: take the skill check, compare ten career guides, try one small task per role and pick based on evidence.",
    who: "Anyone unsure whether to go into SEO, content, social, performance, brand or growth.",
    time: "1 to 2 weeks",
    outcome: "One clear target role and a first project in it.",
    steps: [
      {
        title: "Take the skill check",
        body: "It points you to the roles that match how you like to work.",
        links: [P.learn],
      },
      {
        title: "Read three career guides",
        body: "Compare what each role does, the skills and how easy it is to break in as a fresher.",
        links: [P.careers, post("seo-vs-performance-marketing-vs-content-for-freshers", "SEO vs performance vs content")],
      },
      {
        title: "Try one small task for each",
        body: "A SERP preview for SEO, a metrics calculation for performance, a caption for social. Notice what you enjoy.",
        links: [tool("serp-preview", "SERP preview"), tool("ad-metrics-calculator", "Ad metrics calculator"), tool("social-post-checker", "Social post checker")],
      },
      {
        title: "Do one practice case in your favourite",
        body: "A longer task tells you whether you would enjoy the work every day.",
        links: [P.practice],
      },
      {
        title: "Look at real listings",
        body: "Check how many openings there are for the role and what they pay.",
        links: [P.jobs],
      },
    ],
    picks: {
      careers: ["growth-marketer", "performance-marketer", "seo-specialist", "content-marketer", "brand-manager", "social-media-manager", "marketing-analyst"],
      blog: ["seo-vs-performance-marketing-vs-content-for-freshers", "marketing-job-titles-india-explained", "content-marketing-vs-social-media-marketing-career"],
      tools: ["serp-preview", "ad-metrics-calculator", "social-post-checker"],
    },
    mistakes: [
      "Choosing a role only because it sounds senior.",
      "Deciding without trying any of the actual work.",
      "Staying undecided for months. You can switch later.",
    ],
    faqs: [
      { q: "Can I change roles later?", a: "Yes. Many marketers move between content, SEO, social and performance. Skills like writing and analytics carry over." },
      { q: "Which role is easiest for freshers?", a: "Each career guide shows how easy it is to break in as a fresher. Social, content and SEO often have more entry-level openings, but check the jobs board for your city." },
    ],
    related: ["first-marketing-internship-in-30-days", "switch-to-marketing-from-engineering", "build-a-portfolio-in-a-weekend"],
  },
  {
    slug: "switch-to-marketing-from-engineering",
    group: "Get hired",
    title: "Switch to marketing from engineering",
    short: "Use analytical strengths to break into growth, SEO or performance.",
    description: "How engineers and B.Tech graduates in India can switch to marketing: pick roles that reward analytical skills, learn the basics, build two data-led cases and explain the switch in interviews.",
    who: "Engineering students and graduates interested in marketing.",
    time: "4 to 8 weeks",
    outcome: "A target role, two analytical portfolio pieces and a clear switch story.",
    steps: [
      {
        title: "Shortlist analytical roles",
        body: "Growth, performance, SEO and marketing analytics value structured thinking and comfort with data.",
        links: [role("growth-marketer", "Growth marketer"), role("marketing-analyst", "Marketing analyst"), role("seo-specialist", "SEO specialist")],
      },
      {
        title: "Learn the metrics and models",
        body: "Funnels, cohorts, A/B tests and attribution will feel familiar. Learn the marketing names for them.",
        links: [term("funnel-analysis", "Funnel analysis"), term("cohort-analysis", "Cohort analysis"), term("ab-testing", "A/B testing"), term("aarrr-framework", "AARRR framework")],
      },
      {
        title: "Do two data-led cases",
        body: "Pick cases where structure and numbers matter.",
        links: [kase("reduce-app-churn", "Reduce app churn"), kase("ctr-drop-diagnosis", "Diagnose a CTR drop")],
      },
      {
        title: "Use the tools to show your work",
        body: "Include a funnel model or test calculation in your cases.",
        links: [tool("funnel-calculator", "Funnel calculator"), tool("ab-test-significance", "A/B test calculator")],
      },
      {
        title: "Write the switch story into your CV",
        body: "Frame engineering projects in terms of users and outcomes. Add your portfolio link.",
        links: [cvt("growth-marketing-executive", "Growth marketing CV template"), P.portfolio],
      },
      {
        title: "Apply and get feedback",
        body: "Apply to fresher roles and book a call if you want a second opinion.",
        links: [P.jobs, P.book],
      },
    ],
    picks: {
      tools: ["funnel-calculator", "ab-test-significance", "serp-preview"],
      glossary: ["growth-hacking", "aarrr-framework", "cohort-analysis", "north-star-metric", "technical-seo", "event-tracking"],
      practice: ["reduce-app-churn", "ctr-drop-diagnosis", "seo-plan-coaching-institute"],
      careers: ["growth-marketer", "marketing-analyst", "seo-specialist", "performance-marketer"],
      cv: ["growth-marketing-executive", "marketing-analyst"],
      blog: ["marketing-job-from-non-marketing-degree", "ab-testing-explained-for-marketing-freshers"],
    },
    mistakes: [
      "Hiding your engineering background instead of using it.",
      "Only learning theory and never shipping a case.",
      "Saying you are switching because engineering is boring.",
    ],
    faqs: [
      { q: "Do engineers get paid less in marketing?", a: "It depends on the role and company. Check the salary on each listing on the jobs board to compare." },
      { q: "Is an MBA required to switch?", a: "No. Many marketing roles hire freshers on skills and proof of work." },
    ],
    related: ["choose-your-first-marketing-role", "learn-seo-basics-in-a-month", "performance-marketing-interview-in-7-days"],
  },
  {
    slug: "internship-to-full-time-offer",
    group: "Get hired",
    title: "Turn a marketing internship into a full-time offer",
    short: "Track results, report weekly, ask early.",
    description: "How to turn a marketing internship into a full-time offer or PPO: learn your team's metrics, track and report your results, document your work and ask the right way at the right time.",
    who: "Marketing interns who want a pre-placement offer.",
    time: "The length of your internship",
    outcome: "Documented results, a strong manager relationship and a clear conversation about a full-time role.",
    steps: [
      {
        title: "Week 1: learn how your team is measured",
        body: "Ask which metrics your manager reports. Look each one up.",
        links: [P.glossary, term("kpi", "KPI"), term("north-star-metric", "North star metric")],
      },
      {
        title: "Track everything you ship",
        body: "Use UTM links and simple metrics so your results are visible.",
        links: [tool("utm-builder", "UTM builder"), tool("ad-metrics-calculator", "Ad metrics calculator")],
      },
      {
        title: "Send a short weekly update",
        body: "What you shipped, what it did and what is next.",
      },
      {
        title: "Mid-internship: ask for feedback",
        body: "Ask what would make you a strong full-time candidate and work on it.",
        links: [post("convert-marketing-internship-to-full-time-job", "Convert an internship to a job")],
      },
      {
        title: "Final weeks: ask about the role",
        body: "Bring your list of results and ask what a full-time position would look like.",
      },
      {
        title: "Either way, update your portfolio",
        body: "Add your internship projects, sharing only what the company allows.",
        links: [P.portfolio, P.jobs],
      },
    ],
    picks: {
      tools: ["utm-builder", "ad-metrics-calculator", "funnel-calculator"],
      glossary: ["kpi", "okr", "north-star-metric", "attribution-model"],
      blog: ["convert-marketing-internship-to-full-time-job"],
    },
    mistakes: [
      "Waiting until the last day to ask.",
      "Doing great work that nobody hears about.",
      "Sharing confidential numbers publicly.",
    ],
    faqs: [
      { q: "What if the company has no headcount?", a: "Ask for a reference and permission to show your work, then use the jobs board to apply elsewhere with real experience on your CV." },
      { q: "How do I report results as an intern?", a: "Keep it simple: what you did, the metric it affected and how you know. Use the same terms your manager uses." },
    ],
    related: ["utm-tracking-for-small-business", "write-a-campaign-brief", "build-a-portfolio-in-a-weekend"],
  },

  {
    slug: "linkedin-for-a-marketing-job-search",
    group: "Get hired",
    title: "Set up LinkedIn for a marketing job search",
    short: "Headline, featured portfolio, posts and outreach.",
    description: "How marketing students and freshers in India can set up LinkedIn for a job search: a clear headline, your portfolio in featured, a few useful posts and polite outreach to hiring managers.",
    who: "Students and freshers applying for marketing internships and jobs.",
    time: "3 hours to set up, then 20 minutes a day",
    outcome: "A LinkedIn profile that matches your CV and portfolio, and a simple outreach routine.",
    steps: [
      {
        title: "Write a headline for your target role",
        body: "Say the role you want and one proof point, not just student.",
        links: [P.careers, post("linkedin-profile-for-marketing-freshers", "LinkedIn profile for marketing freshers")],
      },
      {
        title: "Put your portfolio in featured",
        body: "Add your portfolio link and your best case so visitors see real work first.",
        links: [P.portfolio],
      },
      {
        title: "Post what you learn",
        body: "Share a short takeaway from each practice case or project. Check the hook before posting.",
        links: [tool("headline-hook-checker", "Headline and hook checker"), tool("social-post-checker", "Social post checker"), kase("linkedin-thought-leadership", "LinkedIn thought leadership case")],
      },
      {
        title: "Reach out with a short, specific message",
        body: "Mention the role, one line on why you fit and your portfolio link.",
        links: [post("marketing-internship-cold-email-templates", "Cold email templates")],
      },
      {
        title: "Apply to listed roles too",
        body: "Do not rely on outreach alone. Apply on the jobs board where the salary is shown.",
        links: [P.jobs],
      },
    ],
    picks: {
      tools: ["headline-hook-checker", "social-post-checker", "word-counter-readability"],
      glossary: ["brand-voice", "hook", "social-proof"],
      practice: ["linkedin-thought-leadership"],
      blog: ["linkedin-profile-for-marketing-freshers", "marketing-internship-cold-email-templates", "remote-marketing-jobs-from-india"],
    },
    mistakes: [
      "A headline that only says student at your college.",
      "Copying viral post formats with nothing to say.",
      "Sending long messages with a CV attached and no context.",
    ],
    faqs: [
      { q: "Do I need to post every day?", a: "No. A useful post a week, plus comments on posts in your field, is plenty while job hunting." },
      { q: "Should my LinkedIn match my CV?", a: "Yes, in roles and dates. LinkedIn can carry more detail and your portfolio link." },
    ],
    related: ["build-a-portfolio-in-a-weekend", "first-marketing-internship-in-30-days", "start-a-marketing-newsletter"],
  },

  /* ---------------- Learn ---------------- */
  {
    slug: "learn-seo-basics-in-a-month",
    group: "Learn",
    title: "Learn SEO basics in a month",
    short: "Four weeks: search intent, on-page, technical, a real plan.",
    description: "A four-week plan to learn SEO basics for free: search intent and keywords, on-page SEO, technical basics and links, then a practice SEO plan for your portfolio.",
    who: "Students and freshers who want to understand or work in SEO.",
    time: "4 weeks, about 45 minutes a day",
    outcome: "A working understanding of SEO and a practice SEO plan in your portfolio.",
    steps: [
      {
        title: "Week 1: how search works and search intent",
        body: "Learn what SEO is, how results pages work and why intent matters more than keywords.",
        links: [term("seo", "SEO"), term("serp", "SERP"), term("search-intent", "Search intent"), term("keyword-research", "Keyword research")],
      },
      {
        title: "Week 2: on-page SEO",
        body: "Practise writing title tags and meta descriptions and see how they look in results.",
        links: [term("on-page-seo", "On-page SEO"), term("title-tag", "Title tag"), tool("serp-preview", "SERP preview"), tool("meta-tag-generator", "Meta tag generator")],
      },
      {
        title: "Week 3: technical basics and links",
        body: "Learn about crawling, internal links, schema and backlinks at a basic level.",
        links: [term("technical-seo", "Technical SEO"), term("internal-linking", "Internal linking"), term("schema-markup", "Schema markup"), tool("faq-schema-generator", "FAQ schema generator")],
      },
      {
        title: "Week 4: build an SEO plan",
        body: "Do the coaching institute SEO case and publish it in your portfolio.",
        links: [kase("seo-plan-coaching-institute", "SEO plan for a coaching institute"), P.portfolio],
      },
      {
        title: "Keep going with the roadmap",
        body: "The SEO specialist guide has a longer roadmap and the free tools SEOs use.",
        links: [role("seo-specialist", "SEO specialist guide"), res("analytics-seo-tools", "Analytics and SEO tools")],
      },
    ],
    picks: {
      tools: ["serp-preview", "meta-tag-generator", "faq-schema-generator", "word-counter-readability"],
      glossary: ["seo", "search-intent", "keyword-research", "long-tail-keyword", "on-page-seo", "technical-seo", "backlink", "eeat", "aeo", "local-seo"],
      practice: ["seo-plan-coaching-institute", "blog-content-strategy-fintech"],
      resources: ["analytics-seo-tools", "free-courses-certifications"],
      careers: ["seo-specialist"],
      cv: ["seo-executive"],
      blog: ["seo-for-beginners-india-what-to-learn-first"],
    },
    mistakes: [
      "Chasing high-volume keywords instead of matching intent.",
      "Stuffing keywords into titles.",
      "Spending weeks on tools before understanding the basics.",
    ],
    faqs: [
      { q: "Can I learn SEO for free?", a: "Yes. The glossary, career guide, free courses in the resources section and practice cases are all free." },
      { q: "Is SEO still worth learning with AI search?", a: "Yes. The basics of intent, clear content and technical health still apply, and the glossary covers AEO and GEO for AI answers." },
    ],
    related: ["content-marketing-interview-prep", "start-a-marketing-newsletter", "switch-to-marketing-from-engineering"],
  },
  {
    slug: "write-a-campaign-brief",
    group: "Learn",
    title: "Write a campaign brief for an assignment",
    short: "Goal, audience, message, channels, budget, measurement.",
    description: "How to write a marketing campaign brief for a college assignment or interview: set the goal, define the audience and message, pick channels and decide how you will measure success.",
    who: "Students with a campaign assignment, and freshers preparing for brand or agency interviews.",
    time: "1 to 2 hours",
    outcome: "A one-page brief you can submit, present or add to your portfolio.",
    steps: [
      {
        title: "Understand what a brief is for",
        body: "A brief aligns everyone on the goal before any creative work starts.",
        links: [term("campaign-brief", "Campaign brief")],
      },
      {
        title: "Set one clear goal",
        body: "Awareness, consideration or sales. Tie it to one main KPI.",
        links: [term("marketing-funnel", "Marketing funnel"), term("kpi", "KPI")],
      },
      {
        title: "Define audience and message",
        body: "Who you are talking to, what they believe now and the one thing you want them to remember.",
        links: [term("buyer-persona", "Buyer persona"), term("value-proposition", "Value proposition")],
      },
      {
        title: "Fill in the brief generator",
        body: "The free generator gives you a clean structure you can copy into your assignment.",
        links: [tool("campaign-brief-generator", "Campaign brief generator")],
      },
      {
        title: "Pick channels and a measurement plan",
        body: "Say where the campaign runs and how you will track it.",
        links: [term("paid-owned-earned-media", "Paid, owned and earned media"), tool("utm-builder", "UTM builder")],
      },
      {
        title: "Practise on a ready case",
        body: "The Diwali sweets case is a good brief to try first.",
        links: [kase("diwali-campaign-sweets", "Diwali campaign for a sweets brand")],
      },
    ],
    picks: {
      tools: ["campaign-brief-generator", "utm-builder", "funnel-calculator"],
      glossary: ["campaign-brief", "target-audience", "positioning", "aida-model", "festive-marketing", "brand-awareness"],
      practice: ["diwali-campaign-sweets", "launch-protein-bar-pune", "measure-brand-campaign"],
      resources: ["swipe-files-inspiration"],
    },
    mistakes: [
      "Three goals in one brief.",
      "An audience of everyone aged 18 to 45.",
      "No plan for how success will be measured.",
    ],
    faqs: [
      { q: "How long should a campaign brief be?", a: "One page is usually enough. If it takes longer to read than to understand, cut it." },
      { q: "Should I include a budget?", a: "Include one if the assignment asks for it. Label any amounts as assumptions." },
    ],
    related: ["instagram-campaign-for-college-fest", "plan-a-small-ad-test-for-a-local-business", "teach-a-marketing-class-with-free-tools"],
  },
  {
    slug: "start-a-marketing-newsletter",
    group: "Learn",
    title: "Start a marketing newsletter as proof of work",
    short: "Pick a niche, publish weekly, track opens and clicks.",
    description: "How to start a free marketing newsletter as a student or fresher to build proof of work: pick a niche, set a format, write subject lines that get opened and track what readers click.",
    who: "Students and freshers who want writing and audience-building proof.",
    time: "2 hours to set up, then 2 to 3 hours a week",
    outcome: "A running newsletter with a few issues you can show in interviews.",
    steps: [
      {
        title: "Pick a narrow topic",
        body: "For example, D2C brands in India or marketing for local businesses. Narrow is easier to write and easier to explain.",
        links: [term("d2c", "D2C"), term("content-pillars", "Content pillars")],
      },
      {
        title: "Choose a free email tool",
        body: "The resources section lists email tools with free plans.",
        links: [res("email-crm-tools", "Email and CRM tools"), res("newsletters-blogs", "Newsletters to learn from")],
      },
      {
        title: "Write subject lines that get opened",
        body: "Test a few versions before you send each issue.",
        links: [tool("email-subject-tester", "Email subject line tester"), term("open-rate", "Open rate")],
      },
      {
        title: "Track links and learn from clicks",
        body: "Tag links with UTMs and look at click-to-open rate over time.",
        links: [tool("utm-builder", "UTM builder"), term("click-to-open-rate", "Click-to-open rate")],
      },
      {
        title: "Show it off",
        body: "Add the newsletter and two best issues to your portfolio and CV.",
        links: [P.portfolio],
      },
    ],
    picks: {
      tools: ["email-subject-tester", "headline-hook-checker", "word-counter-readability", "utm-builder"],
      glossary: ["open-rate", "click-to-open-rate", "email-deliverability", "lead-magnet", "copywriting", "unsubscribe-rate"],
      practice: ["email-welcome-flow-d2c", "linkedin-thought-leadership"],
      resources: ["email-crm-tools", "newsletters-blogs"],
      careers: ["content-marketer", "lifecycle-crm-manager"],
    },
    mistakes: [
      "Starting too broad and running out of ideas.",
      "Stopping after three issues.",
      "Only counting subscribers and ignoring what people click.",
    ],
    faqs: [
      { q: "How many subscribers do I need for it to count?", a: "None in particular. Consistency, clear writing and what you learned from your numbers matter more in an interview." },
      { q: "Can I write it on LinkedIn instead?", a: "Yes. The same steps apply. Track clicks with UTM links either way." },
    ],
    related: ["content-marketing-interview-prep", "build-a-portfolio-in-a-weekend", "learn-seo-basics-in-a-month"],
  },
  {
    slug: "learn-marketing-metrics-in-a-weekend",
    group: "Learn",
    title: "Learn marketing metrics in a weekend",
    short: "Funnel, ads, email and business metrics with worked examples.",
    description: "Learn the marketing metrics that come up in every interview in one weekend: funnel and ad metrics, email metrics and business metrics like CAC and LTV, with free calculators to practise.",
    who: "Anyone who gets lost when people talk about CTR, ROAS or CAC.",
    time: "About 6 hours over a weekend",
    outcome: "You can explain and calculate the core marketing metrics.",
    steps: [
      {
        title: "Start with the funnel",
        body: "Every metric sits at a stage of the funnel. Learn the stages first.",
        links: [term("marketing-funnel", "Marketing funnel"), tool("funnel-calculator", "Funnel calculator")],
      },
      {
        title: "Ad metrics",
        body: "Impressions, reach, CTR, CPC, CPM, CPA and ROAS. Calculate each with your own numbers.",
        links: [term("impressions", "Impressions"), term("ctr", "CTR"), term("roas", "ROAS"), tool("ad-metrics-calculator", "Ad metrics calculator")],
      },
      {
        title: "Email and social metrics",
        body: "Open rate, click-to-open rate and engagement rate.",
        links: [term("open-rate", "Open rate"), term("engagement-rate", "Engagement rate")],
      },
      {
        title: "Business metrics",
        body: "CAC, LTV, AOV, churn and payback period connect marketing to money.",
        links: [term("cac", "CAC"), term("ltv", "LTV"), term("churn-rate", "Churn rate"), tool("cac-ltv-calculator", "CAC and LTV calculator")],
      },
      {
        title: "Test yourself",
        body: "Solve a numbers case and check your break-even ROAS for a made-up product.",
        links: [kase("roas-budget-split", "Split a budget by ROAS"), tool("roas-break-even", "Break-even ROAS")],
      },
    ],
    picks: {
      tools: ["ad-metrics-calculator", "roas-break-even", "cac-ltv-calculator", "engagement-rate-calculator", "nps-calculator", "funnel-calculator"],
      glossary: ["ctr", "cpc", "cpm", "roas", "cac", "ltv", "aov", "churn-rate", "conversion-rate"],
      practice: ["roas-budget-split", "ctr-drop-diagnosis", "reduce-app-churn"],
      blog: ["performance-marketing-metrics-for-beginners"],
    },
    mistakes: [
      "Confusing reach with impressions.",
      "Treating ROAS and ROI as the same thing.",
      "Learning formulas without an example to anchor them.",
    ],
    faqs: [
      { q: "Which metrics do freshers get asked about most?", a: "CTR, CPC, conversion rate, ROAS and CAC come up often. Know the formula and what a change in each would mean." },
      { q: "Do I need Excel for this?", a: "No. The free calculators do the maths, but practising in a spreadsheet is a useful extra skill." },
    ],
    related: ["performance-marketing-interview-in-7-days", "utm-tracking-for-small-business", "plan-a-small-ad-test-for-a-local-business"],
  },

  /* ---------------- Do real marketing ---------------- */
  {
    slug: "instagram-campaign-for-college-fest",
    group: "Do real marketing",
    title: "Run and track an Instagram campaign for a college fest",
    short: "Plan, post, track registrations and report results.",
    description: "How to run an Instagram campaign for a college fest and track it like a marketer: set a goal, plan content, use UTM links for registrations and write a results report for your portfolio.",
    who: "Students running marketing for a college fest, club or event.",
    time: "3 to 4 weeks before the event",
    outcome: "A fest campaign with measured results and a case study for your portfolio.",
    steps: [
      {
        title: "Set one goal and a number",
        body: "For example, a target number of registrations. Write it down before you post anything.",
        links: [term("kpi", "KPI"), tool("campaign-brief-generator", "Campaign brief generator")],
      },
      {
        title: "Plan content pillars and a calendar",
        body: "Mix announcements, behind the scenes, speakers or performers, and reminders.",
        links: [term("content-pillars", "Content pillars"), tool("content-calendar-generator", "Content calendar generator")],
      },
      {
        title: "Write and check every post",
        body: "Strong hook, clear CTA, clean caption formatting.",
        links: [tool("social-post-checker", "Social post checker"), tool("hashtag-and-caption-formatter", "Caption formatter"), term("hook", "Hook")],
      },
      {
        title: "Track registrations by source",
        body: "Make separate UTM links for the bio, stories, WhatsApp groups and partner pages.",
        links: [tool("utm-builder", "UTM builder"), term("utm-parameters", "UTM parameters")],
      },
      {
        title: "Use collaborations and student creators",
        body: "Partner with other clubs and student creators for reach.",
        links: [term("influencer-marketing", "Influencer marketing"), term("ugc", "UGC")],
      },
      {
        title: "Write a results report",
        body: "Goal, what you did, what worked by channel, what you would change. Add it to your portfolio.",
        links: [P.portfolio],
      },
    ],
    picks: {
      tools: ["utm-builder", "content-calendar-generator", "headline-hook-checker", "social-post-checker", "engagement-rate-calculator", "whatsapp-link-generator"],
      glossary: ["content-calendar", "engagement-rate", "reach", "ugc", "cta", "social-media-marketing"],
      practice: ["instagram-audit-local-cafe", "influencer-plan-skincare"],
      resources: ["design-video-tools", "social-content-tools"],
      careers: ["social-media-manager"],
    },
    mistakes: [
      "Posting the poster five times and calling it a campaign.",
      "Using one link everywhere, so you cannot tell what worked.",
      "Reporting likes instead of registrations.",
    ],
    faqs: [
      { q: "Can a college fest campaign go on my CV?", a: "Yes. It is real marketing with a real goal. Describe the goal, your role and the outcome honestly." },
      { q: "How do I track registrations from Instagram?", a: "Use a different UTM link for each placement and check the form or analytics tool for where sign-ups came from." },
    ],
    related: ["audit-a-brands-social-media", "write-a-campaign-brief", "build-a-portfolio-in-a-weekend"],
  },
  {
    slug: "utm-tracking-for-small-business",
    group: "Do real marketing",
    title: "Set up UTM tracking for a small business",
    short: "A naming rule, a link sheet, and a weekly check.",
    description: "How to set up UTM tracking for a small business in India: agree a naming rule, build links for Instagram, WhatsApp and Google listings, keep a link sheet and read the results weekly.",
    who: "Interns, freelancers and owners who want to know which channel brings customers.",
    time: "1 to 2 hours to set up",
    outcome: "Consistent tracked links for every channel and a simple weekly report.",
    steps: [
      {
        title: "Understand UTM parameters",
        body: "Source, medium and campaign are the three you will use most.",
        links: [term("utm-parameters", "UTM parameters"), term("web-analytics", "Web analytics")],
      },
      {
        title: "Agree a naming rule",
        body: "Lowercase, no spaces, the same words every time. For example, instagram, whatsapp, google.",
      },
      {
        title: "Build links for every channel",
        body: "Bio link, stories, WhatsApp broadcasts, Google Business profile, email.",
        links: [tool("utm-builder", "UTM builder"), tool("whatsapp-link-generator", "WhatsApp link generator"), term("whatsapp-marketing", "WhatsApp marketing")],
      },
      {
        title: "Keep a link sheet",
        body: "Record every link, where it is used and when, in a shared sheet.",
      },
      {
        title: "Read results weekly",
        body: "Compare visits and orders by source and calculate simple metrics.",
        links: [tool("ad-metrics-calculator", "Ad metrics calculator"), term("conversion-rate", "Conversion rate"), term("attribution-model", "Attribution model")],
      },
    ],
    picks: {
      tools: ["utm-builder", "whatsapp-link-generator", "ad-metrics-calculator", "funnel-calculator"],
      glossary: ["utm-parameters", "web-analytics", "attribution-model", "session", "bounce-rate", "conversion-rate"],
      resources: ["analytics-seo-tools"],
      careers: ["marketing-analyst", "performance-marketer"],
      blog: ["what-is-utm-tracking-for-freshers"],
    },
    mistakes: [
      "Mixing Instagram, instagram and IG as sources.",
      "Adding UTMs to internal links on your own site.",
      "Building links but never looking at the report.",
    ],
    faqs: [
      { q: "Do UTMs work on WhatsApp?", a: "Yes, when the link opens a website that runs analytics. The parameters travel with the link." },
      { q: "Are UTMs enough for attribution?", a: "They tell you where a visit came from. Full attribution across many touchpoints is harder; the glossary entry on attribution models explains the options." },
    ],
    related: ["plan-a-small-ad-test-for-a-local-business", "instagram-campaign-for-college-fest", "internship-to-full-time-offer"],
  },
  {
    slug: "plan-a-small-ad-test-for-a-local-business",
    group: "Do real marketing",
    title: "Plan a ₹10,000 ad test for a local business (example)",
    short: "A question, a budget, a stop rule and a clean read-out.",
    description: "How to plan a small paid ad test for a local business, using ₹10,000 as an example budget: set the question, work out break-even, split the budget, track it and decide what to do next.",
    who: "Small business owners, freelancers and students helping a local business.",
    time: "2 hours to plan, 1 to 2 weeks to run",
    outcome: "A clear answer to one question, such as which offer or audience works better.",
    steps: [
      {
        title: "Write the one question the test answers",
        body: "For example, does a discount or a free delivery offer bring more orders? One question per test.",
        links: [term("ab-testing", "A/B testing")],
      },
      {
        title: "Work out break-even first",
        body: "Enter your price and margin to see the ROAS you need before ads make money.",
        links: [tool("roas-break-even", "Break-even ROAS calculator"), tool("discount-margin-calculator", "Discount and margin calculator"), term("roas", "ROAS")],
      },
      {
        title: "Split the example budget",
        body: "With an example budget of ₹10,000, you might split it evenly between two versions. Set a stop rule in advance, such as pausing a version that spends a set amount with no orders.",
        links: [tool("marketing-budget-planner", "Marketing budget planner"), kase("roas-budget-split", "Split a budget by ROAS")],
      },
      {
        title: "Tag and launch",
        body: "Use UTM links for each version and send traffic to a page with one clear action.",
        links: [tool("utm-builder", "UTM builder"), term("landing-page", "Landing page")],
      },
      {
        title: "Read the results honestly",
        body: "Calculate CTR, CPC, CPA and ROAS for each version, and check whether the difference is meaningful.",
        links: [tool("ad-metrics-calculator", "Ad metrics calculator"), tool("ab-test-significance", "A/B test calculator")],
      },
      {
        title: "Decide and write it down",
        body: "Keep the winner, plan the next test and note what you learned.",
      },
    ],
    picks: {
      tools: ["roas-break-even", "discount-margin-calculator", "marketing-budget-planner", "ad-metrics-calculator", "ab-test-significance", "utm-builder"],
      glossary: ["roas", "cpa", "cpc", "ab-testing", "statistical-significance", "landing-page", "local-seo"],
      practice: ["roas-budget-split", "landing-page-critique-edtech"],
      resources: ["ads-platforms-libraries"],
      blog: ["ab-testing-explained-for-marketing-freshers"],
    },
    mistakes: [
      "Changing the creative, audience and offer all at once.",
      "Stopping the test after one day.",
      "Judging success on clicks when the goal was orders.",
    ],
    faqs: [
      { q: "Is ₹10,000 the right budget?", a: "It is only an example. The right amount depends on your prices, margins and how many results you need to compare versions. Start with what you can afford to learn from." },
      { q: "Which platform should I test on?", a: "Wherever your customers already spend time. The resources section lists ad platforms and their free ad libraries." },
    ],
    related: ["utm-tracking-for-small-business", "learn-marketing-metrics-in-a-weekend", "performance-marketing-interview-in-7-days"],
  },

  {
    slug: "plan-a-diwali-sale-for-a-d2c-brand",
    group: "Do real marketing",
    title: "Plan a festive sale for a small D2C brand",
    short: "Margins first, then offer, calendar, channels and tracking.",
    description: "How to plan a Diwali or festive sale for a small D2C brand in India: check margins before choosing a discount, plan a content calendar, set a budget, use WhatsApp and Instagram, and track results.",
    who: "D2C founders, marketing interns and freelancers working with small brands.",
    time: "1 to 2 weeks of planning before the festive period",
    outcome: "An offer that still makes money, a posting calendar, tracked links and a simple results sheet.",
    steps: [
      {
        title: "Check what a discount does to your margin",
        body: "Before you choose 10 or 20 percent off, see how much profit is left per order and how many more orders you would need.",
        links: [tool("discount-margin-calculator", "Discount and margin calculator"), term("aov", "AOV")],
      },
      {
        title: "Pick the offer and the message",
        body: "A discount, a gift box, free delivery or a bundle. Match it to what your customers care about during the festival.",
        links: [term("festive-marketing", "Festive marketing"), term("value-proposition", "Value proposition")],
      },
      {
        title: "Plan the calendar",
        body: "Teasers, launch, reminders and a last-day push. Keep it realistic for the time you have.",
        links: [tool("content-calendar-generator", "Content calendar generator")],
      },
      {
        title: "Set the budget and break-even",
        body: "Split your budget across channels and check the ROAS each channel needs to be worth it.",
        links: [tool("marketing-budget-planner", "Marketing budget planner"), tool("roas-break-even", "Break-even ROAS calculator")],
      },
      {
        title: "Use WhatsApp and Instagram with tracked links",
        body: "Make a WhatsApp click-to-chat link and UTM links for each post and broadcast.",
        links: [tool("whatsapp-link-generator", "WhatsApp link generator"), tool("utm-builder", "UTM builder"), term("whatsapp-marketing", "WhatsApp marketing")],
      },
      {
        title: "Practise first, then write the results up",
        body: "Try the Diwali sweets case to rehearse, then record orders, AOV and repeat buyers after the sale.",
        links: [kase("diwali-campaign-sweets", "Diwali campaign for a sweets brand"), P.portfolio],
      },
    ],
    picks: {
      tools: ["discount-margin-calculator", "content-calendar-generator", "marketing-budget-planner", "whatsapp-link-generator", "roas-break-even", "utm-builder"],
      glossary: ["festive-marketing", "d2c", "aov", "whatsapp-marketing", "social-commerce", "cart-abandonment"],
      practice: ["diwali-campaign-sweets", "email-welcome-flow-d2c", "quick-commerce-launch-snacks"],
      resources: ["email-crm-tools", "design-video-tools"],
    },
    mistakes: [
      "Choosing a discount before checking the margin.",
      "Starting promotion two days before the festival.",
      "Sending untracked links, so nobody knows which channel sold.",
      "Forgetting to follow up with first-time buyers after the sale.",
    ],
    faqs: [
      { q: "How big should a festive discount be?", a: "There is no single right number. Use the discount and margin calculator to see what each option leaves you per order, then pick one you can afford." },
      { q: "Is WhatsApp worth using for a small brand?", a: "Often, yes, if customers already message you there. Only message people who opted in, and track clicks with UTM links." },
    ],
    related: ["plan-a-small-ad-test-for-a-local-business", "utm-tracking-for-small-business", "write-a-campaign-brief"],
  },
  {
    slug: "run-a-customer-survey",
    group: "Do real marketing",
    title: "Run a customer survey and measure NPS",
    short: "Pick a sample size, ask a few good questions, read NPS.",
    description: "How to run a simple customer survey for a brand, college project or internship: decide the sample size, write unbiased questions, calculate NPS and turn answers into marketing decisions.",
    who: "Students with research projects, interns and small business owners.",
    time: "1 week",
    outcome: "A short survey, an NPS score and three findings you can act on.",
    steps: [
      {
        title: "Write down what you want to learn",
        body: "One or two decisions the survey should help with, such as which feature to promote or why people do not come back.",
        links: [term("customer-segmentation", "Customer segmentation"), term("buyer-persona", "Buyer persona")],
      },
      {
        title: "Work out how many responses you need",
        body: "Use the sample size calculator so your results are not based on a handful of answers.",
        links: [tool("survey-sample-size-calculator", "Survey sample size calculator")],
      },
      {
        title: "Write short, neutral questions",
        body: "Include the standard NPS question, two or three multiple choice questions and one open question.",
        links: [term("nps", "NPS")],
      },
      {
        title: "Share it with tracked links",
        body: "Send the form by WhatsApp, email or Instagram with a different UTM link for each.",
        links: [tool("whatsapp-link-generator", "WhatsApp link generator"), tool("utm-builder", "UTM builder")],
      },
      {
        title: "Calculate NPS and read the comments",
        body: "Group comments by theme and match them with promoters and detractors.",
        links: [tool("nps-calculator", "NPS calculator")],
      },
      {
        title: "Turn findings into actions",
        body: "Write three findings and what you would change. Add it to your portfolio as a research case.",
        links: [P.portfolio, kase("reduce-app-churn", "Reduce app churn case")],
      },
    ],
    picks: {
      tools: ["survey-sample-size-calculator", "nps-calculator", "whatsapp-link-generator", "utm-builder"],
      glossary: ["nps", "customer-segmentation", "buyer-persona", "brand-loyalty", "retention-rate", "churn-rate"],
      practice: ["reduce-app-churn", "measure-brand-campaign"],
      careers: ["marketing-analyst", "product-marketing-manager"],
    },
    mistakes: [
      "Asking leading questions like how much did you love our product.",
      "Making the survey too long, so people drop off.",
      "Reporting a score with no idea why people gave it.",
    ],
    faqs: [
      { q: "What is a good NPS?", a: "It depends on the industry and the type of customers. Compare your score over time and against your own goals rather than a universal number." },
      { q: "Can I use a free form tool?", a: "Yes. Any free form tool works. What matters is the sample, the questions and how you read the answers." },
    ],
    related: ["learn-marketing-metrics-in-a-weekend", "plan-a-diwali-sale-for-a-d2c-brand", "teach-a-marketing-class-with-free-tools"],
  },

  /* ---------------- For colleges and employers ---------------- */
  {
    slug: "hire-a-marketing-fresher",
    group: "For colleges and employers",
    title: "Hire a marketing fresher",
    short: "Post free, browse portfolios, use a fair task.",
    description: "How startups and small businesses in India can hire a marketing fresher or intern: define the role, post it free with the salary, browse portfolios and use a short, fair assignment.",
    who: "Founders, hiring managers and recruiters hiring entry-level marketers.",
    time: "1 to 3 weeks",
    outcome: "A shortlist of candidates with real work to look at, and a fair way to compare them.",
    steps: [
      {
        title: "Decide what the role really is",
        body: "Social, content, performance, SEO or a generalist. The career guides describe each.",
        links: [P.careers],
      },
      {
        title: "Post the job with the salary",
        body: "Posting is free. Listings are reviewed and show the salary or stipend.",
        links: [P.postJob],
      },
      {
        title: "Browse talent while you wait",
        body: "Look at portfolios of students and freshers who are open to work.",
        links: [P.talent],
      },
      {
        title: "Use a short, fair task",
        body: "Adapt a practice case close to the role. Keep it short and say how you will judge it.",
        links: [P.practice, kase("instagram-audit-local-cafe", "Social audit case"), kase("ctr-drop-diagnosis", "Performance case")],
      },
      {
        title: "Interview on thinking, not jargon",
        body: "Ask candidates to walk through a portfolio piece and what they would do differently.",
      },
    ],
    picks: {
      careers: ["social-media-manager", "content-marketer", "performance-marketer", "seo-specialist", "growth-marketer"],
      practice: ["instagram-audit-local-cafe", "ctr-drop-diagnosis", "blog-content-strategy-fintech", "email-welcome-flow-d2c"],
    },
    mistakes: [
      "A vague job description that asks for every skill.",
      "Long unpaid assignments.",
      "Hiding the salary until the final round.",
    ],
    faqs: [
      { q: "How much does it cost to post?", a: "Nothing. Posting a job on Top Funnel is free." },
      { q: "How long does review take?", a: "Each listing is reviewed before going live. Make sure the salary and description are clear to avoid delays." },
    ],
    related: ["teach-a-marketing-class-with-free-tools", "run-a-placement-prep-week"],
  },
  {
    slug: "teach-a-marketing-class-with-free-tools",
    group: "For colleges and employers",
    title: "Teach a marketing class with free tools",
    short: "Ready cases, browser tools and a glossary for revision.",
    description: "How professors and trainers can teach practical marketing for free: use practice cases as class exercises, run tool-based assignments and share the glossary for revision.",
    who: "Professors, trainers and student club leads.",
    time: "Prep in about an hour per session",
    outcome: "Practical class sessions that need no paid software.",
    steps: [
      {
        title: "Pick a case for the session",
        body: "Choose by topic and difficulty. Each has a brief, task, hints and an outline you can use as a marking guide.",
        links: [P.practice, kase("quick-commerce-launch-snacks", "Quick commerce launch"), kase("gtm-b2b-hr-tool", "B2B go to market")],
      },
      {
        title: "Run a tool exercise",
        body: "For example, give teams campaign numbers and ask them to compute metrics and recommend a budget shift.",
        links: [tool("ad-metrics-calculator", "Ad metrics calculator"), tool("ab-test-significance", "A/B test calculator")],
      },
      {
        title: "Assign a brief",
        body: "Students write a campaign brief using the free generator and present it.",
        links: [tool("campaign-brief-generator", "Campaign brief generator")],
      },
      {
        title: "Share the glossary for revision",
        body: "Point students to specific terms before tests.",
        links: [P.glossary],
      },
      {
        title: "Close with careers",
        body: "Show students the role guides and the jobs board so they see where the skills lead.",
        links: [P.careers, P.jobs],
      },
    ],
    picks: {
      tools: ["ad-metrics-calculator", "campaign-brief-generator", "ab-test-significance", "survey-sample-size-calculator", "nps-calculator", "funnel-calculator", "utm-builder"],
      practice: ["quick-commerce-launch-snacks", "gtm-b2b-hr-tool", "launch-protein-bar-pune", "measure-brand-campaign"],
      glossary: ["marketing-mix", "stp-model", "aida-model", "customer-journey"],
      resources: ["free-courses-certifications", "swipe-files-inspiration"],
    },
    mistakes: [
      "Using only famous global case studies with no Indian context.",
      "Grading format over reasoning.",
      "Skipping the numbers part of marketing.",
    ],
    faqs: [
      { q: "Do students need to sign up?", a: "No. Cases, tools and the glossary work without an account." },
      { q: "Can I project the tools in class?", a: "Yes. They run in any modern browser and nothing typed is stored." },
    ],
    related: ["run-a-placement-prep-week", "write-a-campaign-brief", "hire-a-marketing-fresher"],
  },
  {
    slug: "run-a-placement-prep-week",
    group: "For colleges and employers",
    title: "Run a marketing placement prep week",
    short: "Five days: roles, CVs, portfolios, cases, mock interviews.",
    description: "A five-day marketing placement prep plan for placement cells and student clubs in India: career guides, fresher CVs, portfolios, practice cases and mock interviews, all with free resources.",
    who: "Placement cells, marketing clubs and student coordinators.",
    time: "5 days",
    outcome: "Students with a target role, a tailored CV, a portfolio link and interview practice.",
    steps: [
      {
        title: "Day 1: roles and the skill check",
        body: "Everyone takes the skill check and picks a target role.",
        links: [P.learn, P.careers],
      },
      {
        title: "Day 2: CV clinic",
        body: "Students rewrite CVs using the fresher templates for their role.",
        links: [P.cv],
      },
      {
        title: "Day 3: one practice case each",
        body: "Assign cases by role and review a few answers together.",
        links: [P.practice],
      },
      {
        title: "Day 4: portfolio day",
        body: "Each student publishes a portfolio with their case and marks themselves open to work.",
        links: [P.portfolio, P.talent],
      },
      {
        title: "Day 5: mock interviews",
        body: "Pairs use the interview questions post and the glossary to quiz each other.",
        links: [post("marketing-interview-questions-for-freshers", "Interview questions for freshers"), P.glossary],
      },
    ],
    picks: {
      cv: ["digital-marketing-executive", "social-media-executive", "brand-marketing-executive", "product-marketing-associate"],
      practice: ["instagram-audit-local-cafe", "ctr-drop-diagnosis", "brand-name-and-tagline", "blog-content-strategy-fintech"],
      blog: ["marketing-interview-questions-for-freshers", "how-to-get-digital-marketing-job-as-fresher-india"],
    },
    mistakes: [
      "Generic CV workshops with no role focus.",
      "No proof of work beyond the CV.",
      "Only one mock interview round.",
    ],
    faqs: [
      { q: "Can the week be done online?", a: "Yes. Everything is in the browser, so students can follow along from anywhere." },
      { q: "Can recruiters see our students?", a: "Students who publish a portfolio and turn on open to work appear on the talent page." },
    ],
    related: ["teach-a-marketing-class-with-free-tools", "write-a-fresher-marketing-cv", "build-a-portfolio-in-a-weekend"],
  },
];

export const audienceBySlug = (slug: string) => AUDIENCES.find((a) => a.slug === slug);
export const playbookBySlug = (slug: string) => PLAYBOOKS.find((p) => p.slug === slug);
export const useCasePath = (slug: string) => `/use-cases/${slug}`;
