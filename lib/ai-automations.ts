// No-code automation playbooks a marketing student can build and show in a portfolio.
// Each one gets a page at /ai/automations/<slug>. Steps are described generically on purpose:
// tool menus change often, so we describe what to build, not where to click.

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type Playbook = {
  slug: string;
  title: string;
  short: string;
  goal: string;
  difficulty: Difficulty;
  time: string;
  /** Tool options; any one of them is enough. */
  tools: { name: string; note: string }[];
  /** What to have ready before starting. */
  before: string[];
  steps: string[];
  wrong: string[];
  portfolio: string[];
  faq: { q: string; a: string }[];
  /** Glossary slugs. */
  terms: string[];
  links?: { href: string; label: string }[];
};

export const PLAYBOOKS: Playbook[] = [
  {
    slug: "form-lead-to-sheet-and-email-alert",
    title: "Website form lead to Google Sheet with an email alert",
    short: "Every new enquiry lands in a sheet and the sales person gets an email within a minute.",
    goal: "Stop losing leads in an inbox. Every form submission is saved in one sheet with its source, and the right person is alerted so they can reply fast.",
    difficulty: "Beginner",
    time: "1 to 2 hours",
    tools: [
      { name: "Zapier or Make", note: "Connect the form tool to Google Sheets and Gmail without code." },
      { name: "n8n", note: "Open-source option you can self-host or use in the cloud." },
      { name: "Google Apps Script", note: "If the form is a Google Form or posts to a sheet, a short script can send the email." },
      { name: "Your form tool's own integrations", note: "Many form builders and website platforms can send to Google Sheets directly." },
    ],
    before: [
      "A test form on a website or a form builder (a free test site is fine)",
      "A Google Sheet with columns for name, email, phone, message, source page, UTM source, date",
      "An email address to receive alerts (use your own for testing)",
    ],
    steps: [
      "Add hidden fields to the form for the page URL and UTM parameters, so you know where each lead came from.",
      "Create the automation with the form submission as the trigger.",
      "Add an action that appends a new row to the sheet, mapping each form field to its column. Add the current date and time.",
      "Add an action that sends an email alert with the lead's name, message and source, and a link to the sheet.",
      "Add a filter so test or spam submissions (for example empty messages) are skipped.",
      "Submit 3 test entries, including one with a UTM link, and check every column fills correctly.",
      "Add a \"status\" column (new, contacted, won, lost) that the team updates by hand.",
    ],
    wrong: [
      "Fields get mapped to the wrong columns after someone edits the form. Re-test after any form change.",
      "Spam floods the sheet. Use the form tool's spam protection.",
      "Personal data is shared too widely. Limit who can open the sheet and do not paste it into AI tools.",
      "The automation silently stops when a connection expires. Turn on error notifications in your automation tool.",
    ],
    portfolio: [
      "A short screen recording: fill the form, then show the row and email arriving.",
      "A diagram of the flow (form, sheet, email) with one line per step.",
      "A screenshot of the sheet with made-up test data, never real customer data.",
      "One paragraph on how this cuts response time, and what you would add next (for example a CRM).",
    ],
    faq: [
      { q: "Do I need to know coding for this?", a: "No. Zapier, Make and n8n let you build it by connecting blocks. Google Apps Script needs a little JavaScript, but there are many examples in Google's own documentation." },
      { q: "Why capture UTM parameters in the form?", a: "So each lead in the sheet shows which campaign or channel it came from. Without them you cannot tell which marketing actually brings enquiries." },
      { q: "Is it okay to store leads in a Google Sheet?", a: "For a small business or a project it is common. Keep access limited to people who need it, and follow the company's data policy and India's data protection law (the DPDP Act) for personal data." },
    ],
    terms: ["lead-generation", "utm-parameters", "marketing-automation", "dpdp-act"],
    links: [{ href: "/tools/utm-builder", label: "UTM builder" }],
  },
  {
    slug: "google-form-follow-up",
    title: "New Google Form response to an email or WhatsApp follow-up",
    short: "Send a friendly, personal follow-up the moment someone fills your form, using approved channels only.",
    goal: "Reply instantly to people who register for an event, webinar or demo, so they feel looked after and are more likely to show up.",
    difficulty: "Beginner",
    time: "1 to 3 hours",
    tools: [
      { name: "Google Apps Script", note: "Send an email from the form's response sheet when a new row arrives." },
      { name: "Zapier or Make", note: "Trigger on new form responses and send email through Gmail or an email tool." },
      { name: "Brevo, Mailchimp or HubSpot", note: "Add the person to a list and send an automated welcome email." },
      { name: "WhatsApp Business Platform", note: "For WhatsApp messages, use Meta's official platform through an approved provider, with pre-approved message templates and the person's opt-in." },
    ],
    before: [
      "A Google Form with name, email and, if needed, a phone number with a clear opt-in checkbox for WhatsApp updates",
      "The follow-up message written and reviewed",
      "A test email address and phone number you own",
    ],
    steps: [
      "Link the form to a response sheet.",
      "Write the follow-up: thank them by name, confirm what they signed up for, give the date, link and one useful next step.",
      "Create the trigger: a new response in the form or sheet.",
      "Add the email action and personalise it with fields from the form.",
      "For WhatsApp, only message people who ticked the opt-in, and only through the WhatsApp Business Platform with an approved template.",
      "Add a column in the sheet marking that the follow-up was sent, so nobody is messaged twice.",
      "Test with your own details and check the message on a phone.",
    ],
    wrong: [
      "Using unofficial WhatsApp tools or browser bots can get the number banned and breaks WhatsApp's terms. Stick to official channels.",
      "Messaging people who did not opt in. Always collect clear consent.",
      "Emails land in spam. Send from a proper address, keep it short, and avoid spammy words.",
      "Duplicate messages when someone submits twice. Check the sent column first.",
    ],
    portfolio: [
      "Screenshots of the form, the sheet and the follow-up message, using test data.",
      "Your message copy with a note on why you wrote it that way.",
      "A short note on consent and which official channel you chose.",
    ],
    faq: [
      { q: "Can I send WhatsApp messages automatically for free?", a: "Automated WhatsApp messages for businesses go through the WhatsApp Business Platform, usually via an approved provider. Costs and rules change, so check Meta's current WhatsApp Business pricing and policy pages before planning." },
      { q: "What is the easiest version to start with?", a: "An automated email from Google Apps Script or a no-code tool. Once that works, look at official WhatsApp options." },
      { q: "What is an opt-in?", a: "A clear, unticked checkbox or statement where the person agrees to receive messages from you on that channel. Keep a record of it." },
    ],
    terms: ["whatsapp-marketing", "marketing-automation", "dpdp-act", "lead-nurturing"],
    links: [{ href: "/tools/whatsapp-link-generator", label: "WhatsApp link generator" }],
  },
  {
    slug: "weekly-ga4-looker-report",
    title: "Weekly GA4 report in Looker Studio, emailed to a manager",
    short: "Build a one-page dashboard once and have it arrive in your manager's inbox every Monday.",
    goal: "Replace the manual weekly screenshot ritual with a live dashboard that is delivered on a schedule.",
    difficulty: "Intermediate",
    time: "3 to 5 hours",
    tools: [
      { name: "Looker Studio", note: "Google's dashboard tool, with a built-in GA4 connector and scheduled email delivery." },
      { name: "Google Analytics 4", note: "Use the Google Merchandise Store demo account if you do not have your own site." },
      { name: "Google Sheets", note: "Optional: add targets or ad spend you enter by hand." },
    ],
    before: [
      "Access to a GA4 property (Google's public demo account works for practice)",
      "A list of 5 to 7 KPIs your manager cares about",
      "Targets for each KPI, even rough ones",
    ],
    steps: [
      "Write down the questions the report must answer (for example: did traffic and conversions grow, and from which channels?).",
      "Create a Looker Studio report and connect the GA4 data source.",
      "Add scorecards at the top for the main KPIs, with comparison to the previous period.",
      "Add a time series chart and a table by channel or campaign below.",
      "Add a date range control and set the default to the last 7 days.",
      "Write a short text box explaining each metric in plain English.",
      "Set up scheduled email delivery for Monday morning to yourself first, check it, then add your manager.",
    ],
    wrong: [
      "Numbers look different from the GA4 interface because of sampling, thresholds or date settings. Note this in the report.",
      "Too many charts. If nobody acts on a chart, remove it.",
      "Sharing a report that exposes data to people who should not see it. Check the sharing settings.",
      "Comparing a festival week to a normal week without saying so.",
    ],
    portfolio: [
      "A link to a report built on the GA4 demo account (safe to share publicly).",
      "A 3 line written insight from the data, like you would send a manager.",
      "A note on why you chose each KPI.",
    ],
    faq: [
      { q: "Can I practise without a website?", a: "Yes. Google offers a GA4 demo account for the Google Merchandise Store. Search for \"Google Analytics demo account\" on Google's help pages to get access." },
      { q: "Why do my Looker Studio numbers not match GA4 exactly?", a: "Different date ranges, time zones, data thresholds and how metrics are combined can cause small differences. Check settings, and explain known differences in the report." },
      { q: "Is Looker Studio free?", a: "Google offers a version of Looker Studio at no cost and a paid Pro version. Check Google's current product page for details." },
    ],
    terms: ["web-analytics", "kpi", "north-star-metric", "vanity-metrics"],
    links: [{ href: "/ai/prompts/explain-ga4-report", label: "Prompt: explain a GA4 report" }, { href: "/ai/prompts/weekly-report-summary", label: "Prompt: weekly report summary" }],
  },
  {
    slug: "rss-to-social-post-drafts",
    title: "Blog RSS feed to scheduled social post drafts",
    short: "When a new blog post goes live, drafts for social media are created automatically for a human to review.",
    goal: "Make sure every new article is promoted, without anyone remembering to do it, while keeping a person in control of what gets posted.",
    difficulty: "Beginner",
    time: "1 to 2 hours",
    tools: [
      { name: "Zapier, Make or n8n", note: "Each has an RSS trigger that watches a feed for new items." },
      { name: "Buffer, Hootsuite or Meta Business Suite", note: "Schedule posts. Meta Business Suite is Meta's own tool for Facebook and Instagram." },
      { name: "Google Sheets or Notion", note: "A review queue where drafts wait for approval." },
    ],
    before: [
      "A blog with an RSS feed (most blog platforms have one)",
      "A review sheet or Notion board with columns for title, link, draft text, status",
      "Rules for how the brand writes social posts",
    ],
    steps: [
      "Find the blog's RSS feed URL and check it opens in a browser.",
      "Create an automation triggered by a new item in the feed.",
      "Add a step that writes the title, link and summary into the review sheet as a new row with status \"draft\".",
      "Optional: add an AI step that drafts a post from the summary using your saved brand voice rules.",
      "A person reviews the draft, edits it and changes the status to \"approved\".",
      "Schedule approved posts in your scheduling tool, with a UTM-tagged link.",
    ],
    wrong: [
      "Posting AI drafts automatically without review. Always keep a human approval step.",
      "Broken or missing images on social. Check the preview before scheduling.",
      "The same article posted twice when the feed updates. Add a check for existing links.",
      "Links without UTMs, so you cannot see what social traffic did.",
    ],
    portfolio: [
      "Screenshot of the review queue with a few draft rows.",
      "Before and after of one AI draft and your edited version, showing your judgment.",
      "The flow diagram with the human approval step highlighted.",
    ],
    faq: [
      { q: "Should AI posts go live automatically?", a: "No. Keep a person checking every post for facts, tone and timing. Brands are responsible for everything they publish." },
      { q: "What is an RSS feed?", a: "A simple file that lists a site's newest posts. Automation tools read it to notice when something new is published." },
    ],
    terms: ["content-marketing", "content-calendar", "utm-parameters", "marketing-automation"],
    links: [{ href: "/tools/content-calendar-generator", label: "Content calendar generator" }],
  },
  {
    slug: "instagram-comment-keyword-to-dm",
    title: "Instagram comment keyword to DM, the approved way",
    short: "Reply with a link by DM when someone comments a keyword, using Meta's own tools or an approved partner.",
    goal: "Turn \"comment LINK to get the guide\" posts into a smooth experience, without breaking Instagram's rules.",
    difficulty: "Intermediate",
    time: "2 to 3 hours",
    tools: [
      { name: "Meta Business Suite", note: "Meta's own tool includes automated responses and inbox features for Instagram and Facebook. Check what is currently available for your account." },
      { name: "Approved Meta business partners", note: "Some tools are approved to use Instagram's official messaging API. Check that a tool uses the official API before connecting your account." },
    ],
    before: [
      "An Instagram professional account (business or creator) connected to a Facebook Page, if your setup requires it",
      "A lead magnet or useful link to send (a guide, a checklist, a page)",
      "The DM text written in advance",
    ],
    steps: [
      "Decide the keyword and what the person receives. Keep it one clear thing.",
      "Set up the automated reply using Meta's tools or an approved partner that uses the official Instagram API.",
      "Write a DM that thanks them, gives the link, and says how to stop receiving messages if relevant.",
      "Tag the link with UTMs so you can measure clicks from this post.",
      "Test with a second account you own before posting.",
      "After the post goes live, check replies and step in personally when people ask real questions.",
    ],
    wrong: [
      "Using unofficial bots, browser extensions or tools that log in with your password. These can break Instagram's terms and get the account restricted.",
      "Sending more messages than people asked for. One clear reply is enough.",
      "Meta changes messaging rules over time. Check Meta's current messaging policies before you start.",
      "Ignoring people who comment a question instead of the keyword.",
    ],
    portfolio: [
      "Screenshots of the post, the comment and the DM from your test account.",
      "The numbers you tracked: comments, DMs sent, link clicks (from UTMs).",
      "A short note explaining why you chose an official method.",
    ],
    faq: [
      { q: "Is comment-to-DM automation allowed on Instagram?", a: "Automated messaging is allowed when done through Meta's official tools and API, following its messaging policies. Unofficial bots are not. Rules change, so check Meta's current developer and platform policies." },
      { q: "Do I need a business account?", a: "Most automation features need an Instagram professional account. Check Meta's help pages for the current requirements." },
    ],
    terms: ["lead-magnet", "social-media-marketing", "conversational-commerce", "community-management"],
    links: [{ href: "/tools/social-post-checker", label: "Social post checker" }],
  },
  {
    slug: "abandoned-cart-email-flow",
    title: "Abandoned cart email flow for a D2C store",
    short: "Plan a three-message flow that brings back shoppers who left items in their cart.",
    goal: "Recover some of the shoppers who add to cart but do not buy, with helpful reminders instead of spam.",
    difficulty: "Intermediate",
    time: "3 to 4 hours to plan, longer to build in a real store",
    tools: [
      { name: "Shopify, WooCommerce or another store platform", note: "Most have built-in or app-based abandoned checkout emails." },
      { name: "Klaviyo, Brevo, Mailchimp or HubSpot", note: "Email platforms with ecommerce flows and triggers." },
      { name: "Google Docs or Figma", note: "To plan and mock up the flow if you do not have store access." },
    ],
    before: [
      "A real or imagined D2C brand, with product, price range and brand voice",
      "Answers to common doubts: delivery time, returns, cash on delivery, sizing",
      "A decision on whether to offer a discount (not always needed)",
    ],
    steps: [
      "Map the trigger: a shopper starts checkout and does not finish within a set time.",
      "Plan email 1 (a few hours later): a friendly reminder with the product image and a link back to the cart.",
      "Plan email 2 (about a day later): answer common doubts like delivery, returns and payment options.",
      "Plan email 3 (a few days later): social proof, and only if margins allow, a small incentive.",
      "Add an exit condition so emails stop the moment the person buys.",
      "Write subject lines and preview text for each, and plan an A/B test on email 1.",
      "Decide the success metrics: recovered orders, revenue, unsubscribe rate.",
    ],
    wrong: [
      "Emailing people who did not agree to receive emails. Follow the store's consent setup.",
      "Discounts in every flow train customers to abandon carts on purpose.",
      "Emails keep coming after purchase because the exit condition is missing.",
      "Too many emails too fast. Watch unsubscribes and spam complaints.",
    ],
    portfolio: [
      "A flow diagram with timing, subject lines and the goal of each email.",
      "Mockups of the three emails (Canva or Figma is fine).",
      "Your reasoning on the discount decision, using the discount and margin calculator.",
    ],
    faq: [
      { q: "Can I build this without a real store?", a: "Yes. Plan and mock it up for a real or imagined brand. Interviewers care about your thinking: timing, message, and how you would measure it." },
      { q: "Should the first email include a discount?", a: "Often it does not need one. Many shoppers just got distracted. Test it, and check margins before offering money off." },
    ],
    terms: ["cart-abandonment", "drip-campaign", "d2c", "email-deliverability", "aov"],
    links: [{ href: "/practice/email-welcome-flow-d2c", label: "Practice: D2C email flow" }, { href: "/tools/discount-margin-calculator", label: "Discount and margin calculator" }, { href: "/tools/email-subject-tester", label: "Email subject tester" }],
  },
  {
    slug: "lead-scoring-sheet",
    title: "Lead scoring in a Google Sheet with formulas",
    short: "Give each lead a score based on fit and interest so sales calls the best ones first.",
    goal: "Show you understand lead quality, not just lead volume, with a working sheet anyone can open.",
    difficulty: "Beginner",
    time: "2 to 3 hours",
    tools: [
      { name: "Google Sheets or Excel", note: "IF, SUMPRODUCT, VLOOKUP or XLOOKUP and conditional formatting are enough." },
      { name: "HubSpot", note: "Its CRM has lead scoring features if you want to see how a real tool does it." },
    ],
    before: [
      "20 to 50 rows of made-up leads with job title, company size, city, source, pages visited, emails opened",
      "A simple definition of your ideal customer",
    ],
    steps: [
      "List fit criteria (who they are) and interest criteria (what they did). For example: job title matches, company size, visited pricing page, opened 2 or more emails.",
      "Create a points table on a separate tab, so scores are easy to change.",
      "Add a formula for each criterion that looks up the points, then a total score column.",
      "Add a grade column (for example hot, warm, cold) based on score ranges.",
      "Use conditional formatting to colour rows by grade.",
      "Add a filter view so sales can see hot leads first.",
      "Write a short note on how you would check the scoring against which leads actually became customers.",
    ],
    wrong: [
      "Points based on guesses that never get checked. Compare scores to real outcomes when you can.",
      "Too many criteria make the score hard to explain.",
      "Using real personal data for a portfolio piece. Use made-up rows.",
    ],
    portfolio: [
      "A view-only link to the sheet with made-up data.",
      "A screenshot of the points table and the coloured lead list.",
      "A paragraph explaining your criteria and how you would improve them.",
    ],
    faq: [
      { q: "What is the difference between fit and interest?", a: "Fit is whether the lead matches your ideal customer (role, company, location). Interest is what they have done (visited pages, opened emails, asked for a demo). Good scoring uses both." },
      { q: "Do companies really use sheets for this?", a: "Small teams often start in a sheet. Bigger teams use CRM tools, but the logic is the same, so a sheet is a good way to learn it." },
    ],
    terms: ["lead-scoring", "mql-sql", "crm", "buyer-persona"],
    links: [{ href: "/ai/prompts/sheets-formula-helper", label: "Prompt: sheets formula helper" }],
  },
  {
    slug: "ai-content-repurposing-pipeline",
    title: "AI-assisted content repurposing, with a human review step",
    short: "Turn one blog post into LinkedIn posts, a carousel outline and a newsletter blurb, then edit them yourself.",
    goal: "Get more value from each long piece of content, using AI for the first draft and a person for quality.",
    difficulty: "Intermediate",
    time: "2 to 4 hours",
    tools: [
      { name: "Any AI assistant", note: "ChatGPT, Claude, Gemini or Copilot can draft the versions from your saved prompt." },
      { name: "Zapier, Make or n8n", note: "Optional: many automation tools have AI steps or connect to AI providers." },
      { name: "Google Docs, Sheets or Notion", note: "Where drafts wait for review and approval." },
    ],
    before: [
      "One published article you have the right to reuse",
      "Brand voice rules (use the brand voice rewrite prompt to create them)",
      "A list of output formats you want",
    ],
    steps: [
      "Write one master prompt that includes the brand voice rules and asks for each format separately.",
      "Run it on the article manually first and improve the prompt until the drafts are close to usable.",
      "Optional: automate it so a new article in a folder or feed triggers the AI step and saves drafts to a doc or sheet.",
      "Review every draft: check facts against the article, cut filler, add specific details.",
      "Mark each draft approved, edited or rejected. Track which formats need the most editing.",
      "Publish on a schedule with UTM-tagged links back to the article.",
    ],
    wrong: [
      "AI adds facts that are not in the article. Check every claim.",
      "All outputs sound the same. Edit them to fit each platform.",
      "Pasting confidential drafts into tools your company has not approved. Check the policy first.",
      "Publishing without review. A person must approve every post.",
    ],
    portfolio: [
      "The original article and three repurposed pieces side by side, with your edits visible.",
      "Your master prompt and what you changed after testing it.",
      "A note on how long it took with and without the pipeline, measured honestly.",
    ],
    faq: [
      { q: "Is it okay to use AI-written content for brands?", a: "Many teams use AI for drafts. What matters is that a person checks facts, tone and originality, and that you follow the company's policy and any platform disclosure rules." },
      { q: "Which AI tool is best for repurposing?", a: "Most major assistants can do it. Try the same prompt on two of them and keep the one whose drafts need less editing." },
    ],
    terms: ["content-marketing", "brand-voice", "content-pillars", "marketing-automation"],
    links: [{ href: "/ai/prompts/brand-voice-rewrite", label: "Prompt: brand voice rewrite" }, { href: "/ai/prompts/linkedin-post-from-notes", label: "Prompt: LinkedIn post from notes" }],
  },
  {
    slug: "utm-link-tracking-sheet",
    title: "UTM-tagged link tracking sheet",
    short: "A shared sheet that builds tagged links and keeps every campaign link in one place.",
    goal: "Make campaign tracking consistent across a team, so reports in GA4 are clean and trustworthy.",
    difficulty: "Beginner",
    time: "1 to 2 hours",
    tools: [
      { name: "Google Sheets", note: "Formulas and dropdowns do all the work." },
      { name: "Top Funnel UTM builder", note: "To check a single link quickly." },
      { name: "Google Analytics 4", note: "To see the tagged traffic come in." },
    ],
    before: [
      "A UTM naming convention (use the UTM naming prompt to make one)",
      "A list of current campaigns and channels",
    ],
    steps: [
      "Create columns for base URL, source, medium, campaign, content, term, final URL, owner, date and notes.",
      "Add dropdowns (data validation) for source and medium using your allowed values.",
      "Add a formula that joins the base URL and parameters into the final URL, converting to lowercase and replacing spaces.",
      "Add a check that flags rows with missing required fields.",
      "Protect the formula columns so nobody overwrites them.",
      "Click a test link, then check it appears in GA4's real-time or acquisition reports.",
    ],
    wrong: [
      "People type values by hand and create duplicates like \"Instagram\" and \"instagram\". Dropdowns prevent this.",
      "Base URLs that already have a question mark break the formula. Handle that case.",
      "Using UTMs on internal links within your own site, which can mess up session data.",
    ],
    portfolio: [
      "A view-only template link others can copy.",
      "A before and after of a messy channel report, using demo or made-up data.",
      "Your naming rules as a one-page guide.",
    ],
    faq: [
      { q: "Which UTM parameters are required?", a: "Source, medium and campaign are the ones most teams treat as required. Content and term are optional and help when testing creatives or keywords." },
      { q: "Should UTMs be lowercase?", a: "Yes, as a team rule. UTM values are case sensitive in reports, so mixing cases splits your data." },
    ],
    terms: ["utm-parameters", "attribution-model", "web-analytics"],
    links: [{ href: "/tools/utm-builder", label: "UTM builder" }, { href: "/ai/prompts/utm-naming-convention", label: "Prompt: UTM naming convention" }],
  },
  {
    slug: "newsletter-welcome-sequence",
    title: "Newsletter welcome sequence",
    short: "Three to five automated emails that introduce new subscribers to your newsletter or brand.",
    goal: "Make a strong first impression, set expectations, and get new subscribers to open and click early.",
    difficulty: "Beginner",
    time: "3 to 5 hours",
    tools: [
      { name: "Brevo, Mailchimp, HubSpot or Kit", note: "Email tools with automation for new subscribers." },
      { name: "Substack or Beehiiv", note: "Newsletter platforms with welcome emails." },
      { name: "Canva", note: "For simple email header images." },
    ],
    before: [
      "A signup form or landing page",
      "A clear promise: what subscribers get and how often",
      "Your best 3 pieces of content to point new readers to",
    ],
    steps: [
      "Plan the sequence: welcome and promise, best content, a story about the brand or author, and an ask (reply, follow, or try something).",
      "Write each email short, with one main link.",
      "Set the trigger to a new subscriber joining the list, with gaps of a day or two between emails.",
      "Add a plain-text check and a mobile preview for every email.",
      "Make sure the unsubscribe link and sender address are correct.",
      "Send the full sequence to yourself, then go live.",
      "After a few weeks, review open and click rates for each email and improve the weakest one.",
    ],
    wrong: [
      "Sending too much too soon. People unsubscribe.",
      "Emails go to spam because the sender domain is not set up properly. Follow the tool's sender authentication guide.",
      "Asking for too many things in one email.",
    ],
    portfolio: [
      "Screenshots of each email on mobile.",
      "The sequence map with timing and goals.",
      "Open and click rates from your own test newsletter if you ran one, clearly labelled with list size.",
    ],
    faq: [
      { q: "How many emails should a welcome sequence have?", a: "There is no fixed rule. Three to five is common. Start small and add emails only if each one has a clear purpose." },
      { q: "Can I build this as a student?", a: "Yes. Start a small newsletter on a topic you know, with friends and classmates as early subscribers. It is one of the best portfolio projects for email roles." },
    ],
    terms: ["drip-campaign", "open-rate", "click-to-open-rate", "email-deliverability", "lead-nurturing"],
    links: [{ href: "/tools/email-subject-tester", label: "Email subject tester" }, { href: "/ai/prompts/email-subject-lines", label: "Prompt: email subject lines" }],
  },
  {
    slug: "competitor-change-monitor",
    title: "Competitor price and content change monitor",
    short: "Get a weekly digest when competitors change their pricing page, launch content or start new ads.",
    goal: "Stay aware of competitor moves without checking ten websites by hand.",
    difficulty: "Intermediate",
    time: "2 to 4 hours",
    tools: [
      { name: "Website change monitoring tools", note: "Several tools watch a public page and alert you when it changes." },
      { name: "Competitors' RSS feeds and newsletters", note: "Subscribe to their blogs and emails with a separate research inbox." },
      { name: "Meta Ad Library", note: "Meta's public library of active ads, searchable by page." },
      { name: "Zapier, Make or n8n", note: "Collect alerts into one sheet or a weekly email." },
    ],
    before: [
      "A list of 3 to 5 competitors and the public pages to watch (pricing, offers, blog)",
      "A sheet with columns for date, competitor, what changed, link, so what",
    ],
    steps: [
      "Pick a small number of public pages that matter, such as pricing and offers.",
      "Set up change alerts for those pages, or subscribe to their feeds and newsletters.",
      "Send every alert into one sheet automatically.",
      "Once a week, check the Meta Ad Library for each competitor and note new ads.",
      "Add a \"so what\" column: what this change might mean for your brand.",
      "Send yourself or your team a short weekly summary.",
    ],
    wrong: [
      "Scraping sites against their terms or using too many automated requests. Only monitor public pages at a gentle rate and respect each site's terms.",
      "Too many alerts about tiny changes. Watch fewer, more important pages.",
      "Collecting data without drawing conclusions. The \"so what\" is the valuable part.",
    ],
    portfolio: [
      "A month of competitor changes in a sheet, with your insights.",
      "One slide summarising what the competitors did and what you would do in response.",
    ],
    faq: [
      { q: "Is it legal to track competitor websites?", a: "Looking at public pages and public ad libraries is normal market research. Do not log in to accounts you should not use, do not overload sites, and follow each site's terms." },
      { q: "What is the Meta Ad Library?", a: "A public, searchable library from Meta showing ads that are running across its apps. It is a useful free research tool for marketers." },
    ],
    terms: ["share-of-voice", "social-listening", "pricing-strategy"],
    links: [{ href: "/ai/prompts/competitor-teardown", label: "Prompt: competitor teardown" }],
  },
  {
    slug: "meeting-notes-to-tasks",
    title: "Meeting notes to tasks with owners and dates",
    short: "Turn messy meeting notes into a clear task list, reviewed by a person, then sent to your task tool.",
    goal: "Make sure decisions from marketing meetings turn into actions with an owner and a deadline.",
    difficulty: "Beginner",
    time: "1 to 2 hours",
    tools: [
      { name: "Any AI assistant", note: "To extract tasks, owners and dates from notes." },
      { name: "Notion, Trello, Asana or Google Sheets", note: "Where tasks live." },
      { name: "Zapier or Make", note: "Optional: create tasks from an approved list automatically." },
    ],
    before: [
      "Meeting notes, written or from a transcription feature your company has approved",
      "A task board or sheet with columns for task, owner, due date, status",
    ],
    steps: [
      "Write a prompt that extracts decisions, tasks, owners and due dates, and lists open questions separately.",
      "Run it on the notes and check every item against what was actually said.",
      "Fix owners and dates, and remove anything that was only discussed, not decided.",
      "Add the approved tasks to your board, by hand or through an automation.",
      "Send a short summary to attendees so everyone agrees.",
    ],
    wrong: [
      "AI assigns tasks to the wrong person or invents deadlines. A person must review.",
      "Recording or transcribing meetings without telling everyone. Always ask first and follow company rules.",
      "Pasting confidential meeting notes into unapproved tools.",
    ],
    portfolio: [
      "A made-up meeting transcript, the AI output, and your corrected final task list.",
      "A note on what the AI got wrong and how you caught it.",
    ],
    faq: [
      { q: "Can I record meetings to do this?", a: "Only with everyone's permission and in line with your company's policy. Many teams use approved built-in transcription features in their meeting tools." },
    ],
    terms: ["okr", "kpi"],
  },
  {
    slug: "review-request-flow",
    title: "Post-purchase review request flow",
    short: "Ask happy customers for a review at the right time, through email or official messaging.",
    goal: "Collect more genuine reviews and spot unhappy customers early, without buying or faking reviews.",
    difficulty: "Beginner",
    time: "2 to 3 hours",
    tools: [
      { name: "Your store or email platform", note: "Most store platforms and email tools can trigger an email after delivery." },
      { name: "Google Business Profile", note: "Share your review link with local customers." },
      { name: "Google Forms", note: "A quick feedback form before or alongside the review request." },
    ],
    before: [
      "Delivery or service completion data that can trigger a message",
      "Links to where you want reviews (website, Google, marketplace)",
      "A plan for replying to negative feedback",
    ],
    steps: [
      "Choose the timing: after the customer has had time to use the product.",
      "Write a short, warm message asking for honest feedback, with one link.",
      "Set up the trigger from delivery or completion.",
      "Route negative feedback to a person who follows up and fixes the problem.",
      "Reply to reviews, both good and bad, in the brand voice.",
      "Track how many requests turn into reviews each month.",
    ],
    wrong: [
      "Offering rewards only for positive reviews, or filtering out unhappy customers from review requests. Many platforms and consumer rules prohibit this.",
      "Asking too early, before the product arrives or is used.",
      "Never replying to negative reviews.",
    ],
    portfolio: [
      "The flow and message copy, with your reasoning on timing.",
      "Sample review replies for a positive and a negative review.",
    ],
    faq: [
      { q: "Can I give a discount for leaving a review?", a: "Rules differ by platform and country, and incentives for positive reviews are widely prohibited. Ask for honest reviews only, and check the review platform's current policies before offering anything." },
    ],
    terms: ["social-proof", "nps", "brand-loyalty", "retention-rate"],
    links: [{ href: "/tools/nps-calculator", label: "NPS calculator" }],
  },
];

export const playbookBySlug = (slug: string) => PLAYBOOKS.find((p) => p.slug === slug);
export const playbookPath = (slug: string) => `/ai/automations/${slug}`;
