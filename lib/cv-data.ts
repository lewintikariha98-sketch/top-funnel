import { CV_ROLES, type CvRole } from "./cv-roles";

export type { CvRole };

/** The five template styles, in the order the homepage shows them. */
export const CV_STYLES = [
  { id: "classic", name: "Classic", fit: "Centred header, one column. The safest pick for ATS portals and campus placements." },
  { id: "modern", name: "Modern", fit: "Tinted sidebar for skills and tools, so a recruiter sees your stack in two seconds." },
  { id: "bold", name: "Bold", fit: "Full-colour header. Stands out in a pile of PDFs at startups and agencies." },
  { id: "minimal", name: "Minimal", fit: "Labels on the left, lots of white space. Calm and easy to scan." },
  { id: "creative", name: "Creative", fit: "Playful shapes for social, content and brand roles where taste is part of the job." },
] as const;
export type CvStyle = (typeof CV_STYLES)[number]["id"];

/** "Five rules for a fresher CV", as on the homepage CV section. */
export const CV_TIPS: [string, string][] = [
  ["One page is plenty", "As a fresher, one clean page beats two padded ones."],
  ["Projects count", "Internships, college fest roles and side projects all belong on your CV."],
  ["Put a number on it", "Followers grown, leads won, rupees saved: numbers make a bullet believable."],
  ["Mirror the job post", "Use the same skill words the job post uses, near the top."],
  ["Skip the personal details", "No photo, date of birth, religion or father's name. Contact details and LinkedIn are enough."],
];

export type CvGuide = {
  role: string; // CvRole id
  slug: string;
  /** The job title freshers search for, in sentence case. */
  label: string;
  title: string;
  description: string;
  intro: string;
  include: string[];
  keywords: string[];
  summary: string;
  bulletTip: string;
  mistakes: string[];
  faq: [string, string][];
  related: string[]; // slugs
};

const GUIDES: CvGuide[] = [
  {
    role: "performance",
    slug: "digital-marketing-executive",
    label: "Digital marketing executive",
    title: "Digital Marketing Executive Resume for Freshers",
    description:
      "Free digital and performance marketing resume template for freshers in India. Fresher sample, five styles, ATS keywords and a summary line you can copy.",
    intro:
      "Most entry-level digital marketing jobs in India are really performance marketing jobs: running Google and Meta ads, watching cost per lead, and reporting what worked. Recruiters hiring a digital marketing executive skim for proof you have spent real money on ads, even a small amount, and can read the numbers that came back.",
    include: [
      "A one-line profile that names the channels you have used (Google Ads, Meta Ads) and the kind of business you ran them for.",
      "Your internship first, with every bullet carrying a number: spend, clicks, cost per lead, bookings or return on ad spend.",
      "A self-run ad test. Even ₹1,000 of Instagram ads for a local café or a friend's shop is a stronger signal than a course certificate.",
      "Certifications that are free and recognised: Google Ads Search, Meta Blueprint basics, and Google Analytics.",
      "Tools in their own block so an ATS can match them: Google Ads, Meta Ads Manager, GA4, Looker Studio, Google Sheets.",
    ],
    keywords: ["Google Ads", "Meta Ads", "PPC", "SEM", "Paid social", "CPC", "CPL", "ROAS", "CTR", "A/B testing", "Remarketing", "GA4", "Landing pages", "Campaign reporting"],
    summary:
      "BBA (Marketing) graduate who has run ₹40,000 of Google and Meta ads across two internships, cutting cost per lead by 18%. Looking for a digital marketing executive role where I can own campaigns end to end.",
    bulletTip:
      "Write each bullet as action, channel, result. \"Ran Meta lead ads for a coaching institute; 212 leads at ₹38 each, 30% under target\" beats \"Handled social media ads\".",
    mistakes: [
      "Listing every channel you have heard of (SEO, SMM, ORM, email, affiliate) with no proof for any of them. Pick two and show results.",
      "Writing \"managed a budget\" without the amount. Recruiters want to know if it was ₹5,000 or ₹5 lakh.",
      "Pasting screenshots or logos of ad platforms. They break ATS parsing and take up space.",
      "Calling yourself a \"digital marketing expert\" with three months of experience. \"Executive\" or \"associate\" reads as more honest.",
    ],
    faq: [
      ["What should a digital marketing fresher put on a resume?", "Your internship with numbers, one ad campaign you ran yourself, the tools you used (Google Ads, Meta Ads Manager, GA4) and one or two free certifications. Keep it to one page."],
      ["Is a digital marketing executive the same as a performance marketer?", "Mostly, at entry level. Many Indian companies use \"digital marketing executive\" for a role that is largely paid ads and reporting, which is what performance marketers do."],
      ["Do I need a certification to get a digital marketing job?", "No, but the free Google Ads and Analytics certificates help an ATS match you and show you took the first step. A small live campaign you ran counts for more."],
    ],
    related: ["seo-executive", "social-media-executive", "growth-marketing-executive"],
  },
  {
    role: "growth",
    slug: "growth-marketing-executive",
    label: "Growth marketing executive",
    title: "Growth Marketing Resume Template for Freshers",
    description:
      "Free growth marketing resume template for freshers in India: a filled-in fresher sample, five styles, the skills startups screen for and common mistakes.",
    intro:
      "Growth roles sit between marketing and product, and Indian startups that hire freshers for them want one thing on the CV: evidence that you can run an experiment and read the result honestly. You do not need years of experience, but you do need to show you think in funnels and numbers.",
    include: [
      "A profile line that says which part of the funnel you have worked on: acquisition, activation, retention or referral.",
      "Experiments, not activities. Each bullet should name what you tested, how many users saw it and what moved.",
      "One teardown or audit of a real Indian app, such as its signup flow or referral offer, with the tests you would run.",
      "Data skills by name: SQL, Google Sheets, GA4 or Mixpanel funnels. Growth hiring managers filter on these.",
      "Any WhatsApp, email or push campaign you sent, with open or conversion rates.",
    ],
    keywords: ["Growth marketing", "A/B testing", "Experimentation", "Funnel analysis", "AARRR", "Activation", "Retention", "Cohort analysis", "SQL", "Mixpanel", "GA4", "Referral programme", "CAC", "LTV"],
    summary:
      "Commerce graduate who ran six A/B tests on signup emails during a growth internship, lifting open rate by 18%. Comfortable with SQL and funnel dashboards; looking for a first growth role at a consumer startup.",
    bulletTip:
      "Use the shape hypothesis, test, result: \"Tested a shorter signup form on 4,000 visitors; completion rose from 31% to 38%\". If a test failed, say what you learnt. Growth teams respect that.",
    mistakes: [
      "Using \"growth hacking\" as a skill. It sounds dated; write the actual skill, such as experimentation or lifecycle marketing.",
      "Claiming credit for a company's whole growth (\"grew users 3x\") when you ran one part of it. Interviewers will ask.",
      "Leaving out SQL or spreadsheets because you are \"only a beginner\". List them; beginner is what they expect.",
      "No link to your teardown or dashboard. Put a short link next to the project.",
    ],
    faq: [
      ["Can a fresher get a growth marketing job in India?", "Yes, especially at startups, and usually after one internship. A teardown of a real app's funnel and a few small experiments make up for the lack of full-time experience."],
      ["Which skills matter most on a growth marketing CV?", "Experimentation and A/B testing, funnel analytics and SQL come first. Lifecycle marketing and basic paid acquisition are a bonus."],
      ["Should I use a creative template for a growth role?", "A Classic or Modern layout is safer. Growth teams care about the numbers in your bullets, and simple layouts pass ATS portals cleanly."],
    ],
    related: ["digital-marketing-executive", "marketing-analyst", "crm-executive"],
  },
  {
    role: "seo",
    slug: "seo-executive",
    label: "SEO executive",
    title: "SEO Executive Resume Template for Freshers",
    description:
      "Free SEO executive resume template for freshers in India: a filled-in fresher CV, five layouts, the SEO keywords recruiters search for and mistakes to avoid.",
    intro:
      "SEO is one of the most open doors into marketing for Indian freshers, because you can prove the skill on any website, including your own. Agencies and in-house teams hiring an SEO executive look for keyword research, a basic site audit and traffic you have actually grown.",
    include: [
      "A profile line that mentions on-page and technical SEO and the tools you have used.",
      "Your internship with traffic, rankings or indexed pages before and after. Use Google Search Console numbers where you can.",
      "A site audit you did on a real business, such as a local hotel, clinic or shop, with what you fixed or recommended.",
      "A blog or website you run, with its monthly visitors. Even 500 a month shows you understand how search works.",
      "Tools by name: Google Search Console, GA4, Ahrefs or Semrush (free versions count), Screaming Frog.",
    ],
    keywords: ["SEO", "Keyword research", "On-page SEO", "Technical SEO", "Off-page SEO", "Link building", "Google Search Console", "Ahrefs", "Semrush", "Screaming Frog", "Schema markup", "Site audit", "Content optimisation", "Core Web Vitals"],
    summary:
      "Fresher with six months of hands-on SEO: grew a college blog to 4,000 monthly visitors and audited two local business websites. Looking for an SEO executive role in an agency or in-house team.",
    bulletTip:
      "Tie each bullet to a search metric: \"Rewrote titles and meta descriptions on 40 pages; clicks from Google up 27% in eight weeks (Search Console)\". Naming the source makes it believable.",
    mistakes: [
      "Promising \"first page ranking\" or \"guaranteed traffic\". Experienced SEO leads see that as a red flag.",
      "Listing link-building tactics like directory or comment spam. Mention outreach and digital PR instead.",
      "Forgetting to say which site the numbers came from. Add the site name or a link.",
      "Stuffing the CV itself with keywords. Recruiters read it too; use each term once, where it is true.",
    ],
    faq: [
      ["How do I write an SEO resume with no experience?", "Start a small blog or help a local business with its site, then put the before-and-after numbers on your CV. Add a short site audit as a project and list the free tools you used."],
      ["Which SEO tools should a fresher list?", "Google Search Console and GA4 first, since they are free and used everywhere. Add Ahrefs, Semrush or Screaming Frog if you have used their free versions."],
      ["Is SEO a good first job in marketing?", "Yes. It is a common first role in India, it teaches you content and analytics at the same time, and the skills carry into content, growth and performance roles."],
    ],
    related: ["content-marketing-executive", "digital-marketing-executive", "marketing-analyst"],
  },
  {
    role: "content",
    slug: "content-marketing-executive",
    label: "Content marketing executive",
    title: "Content Writer & Content Marketing CV for Freshers",
    description:
      "Free content marketing and content writer CV template for freshers in India. Fresher sample, five styles, keywords editors screen for and a summary to adapt.",
    intro:
      "For content roles your CV is itself a writing sample, so editors read it more closely than most. Indian brands and agencies hiring a content marketing executive or content writer want clean sentences, a portfolio link and some sign that your writing reached real readers.",
    include: [
      "A portfolio link at the top, next to your email. Three to five of your best pieces, not everything you have written.",
      "The formats you can write: blogs, newsletters, social captions, video scripts, product pages. Recruiters filter by format.",
      "Readership numbers: newsletter subscribers, blog views, saves or shares. One number per piece is enough.",
      "SEO writing basics if you have them, since most content jobs in India expect posts that rank.",
      "Languages you write in. Hindi, Tamil, Bengali or another Indian language is a real advantage for regional campaigns.",
    ],
    keywords: ["Content writing", "Copywriting", "Content strategy", "SEO writing", "Blog writing", "Editing", "Proofreading", "Content calendar", "Social media content", "Video scripting", "WordPress", "Newsletter", "Brand voice", "Research"],
    summary:
      "English graduate who writes a weekly newsletter on Indian D2C brands for 1,200 subscribers. Wrote 30 SEO blogs during a content internship; looking for a first content marketing role.",
    bulletTip:
      "Show reach and outcome, not just volume: \"Wrote 12 blogs on personal finance; three now rank on Google's first page and bring 2,000 visits a month\" beats \"Wrote 50+ articles\".",
    mistakes: [
      "Typos. One spelling mistake on a content CV usually ends the review.",
      "A portfolio link that needs a login or opens a Google Drive folder with no order. Use a simple page or a Notion doc.",
      "Calling yourself a \"creative writer\" for a marketing role. Say content writer or content marketer and show business writing.",
      "Long paragraphs. Your CV should prove you can write short.",
    ],
    faq: [
      ["What should a content writer fresher put on a CV?", "A portfolio link, the formats you can write, any readership numbers, SEO writing if you know it, and the languages you write in. Keep it to one tidy page."],
      ["Is content writing a good way into marketing?", "Yes. It is one of the most common first roles for freshers in India and leads into content strategy, SEO, social and brand roles."],
      ["Do I need a portfolio for a content marketing job?", "Almost always. Three to five strong samples, including one written for a brand or business, are enough to start."],
    ],
    related: ["seo-executive", "social-media-executive", "community-manager"],
  },
  {
    role: "brand",
    slug: "brand-marketing-executive",
    label: "Brand marketing executive",
    title: "Brand Marketing Resume Template for Freshers",
    description:
      "Free brand marketing resume template for freshers and MBA graduates in India: a fresher sample, five styles, brand keywords and the mistakes to avoid.",
    intro:
      "Brand manager is rarely a first job in India; most freshers start as a brand executive, brand associate or management trainee after a BBA or MBA. Recruiters for these roles look for consumer understanding, campaign work you contributed to and a clear point of view about brands you admire.",
    include: [
      "A profile line that names the categories you know, such as FMCG, D2C, beauty or food, and the kind of brand work you have done.",
      "Your internship, framed around a campaign or launch, with what you did and what it achieved.",
      "Consumer research: surveys you ran, interviews you did, or a store visit report. Brand teams value this a lot.",
      "A brand project, such as a positioning or rebrand concept for a local business, with a link to the deck.",
      "Live projects and case competitions from college. In brand hiring these carry real weight.",
    ],
    keywords: ["Brand marketing", "Brand strategy", "Positioning", "Consumer insights", "Market research", "Campaign planning", "Go-to-market", "Integrated marketing", "Media planning", "Agency coordination", "Competitor analysis", "Brand guidelines", "ATL", "BTL"],
    summary:
      "BBA (Marketing) graduate who surveyed 300 shoppers for a snack brand's pack redesign during an internship and won a national case competition on D2C positioning. Looking for a brand executive or management trainee role.",
    bulletTip:
      "Lead with the insight, then the action, then the result: \"Found from 40 store visits that buyers missed our pack on shelves; proposed a colour change that the brand team tested in two cities\".",
    mistakes: [
      "Applying for \"brand manager\" roles as a fresher. Search for brand executive, associate or management trainee instead.",
      "Filling the CV with adjectives like creative, passionate and strategic. Show one campaign and one insight instead.",
      "Leaving out case competitions and live projects because they were \"only college\". For brand roles, list them.",
      "A heavily designed CV that an ATS cannot read. Let your project deck carry the design.",
    ],
    faq: [
      ["Can a fresher become a brand manager in India?", "Usually not straight away. Freshers start as brand executives, associates or management trainees and move to brand manager after two to three years."],
      ["What should a brand marketing fresher CV include?", "Your internship campaign work, any consumer research you did, a brand or positioning project with a link, and case competitions or live projects from college."],
      ["Is an MBA needed for brand marketing?", "Large FMCG companies often hire brand trainees from MBA campuses, but startups and D2C brands also hire graduates who can show strong brand thinking through projects."],
    ],
    related: ["product-marketing-associate", "social-media-executive", "content-marketing-executive"],
  },
  {
    role: "product",
    slug: "product-marketing-associate",
    label: "Product marketing associate",
    title: "Product Marketing Resume Template for Freshers",
    description:
      "Free product marketing resume template for freshers in India. Fresher sample CV, five styles, go-to-market keywords and examples of strong bullet points.",
    intro:
      "Product marketing explains what a product does and why it matters, to customers and to the sales team. In India it is more common in SaaS and fintech, and freshers usually join as associates. A strong CV shows you can understand a product, talk to customers and write a clear launch plan.",
    include: [
      "A profile line that names the product types you understand: SaaS, fintech, consumer apps or B2B.",
      "Your internship, focused on a launch, a landing page, a sales deck or customer interviews you ran.",
      "A go-to-market plan for a real product feature, shared publicly on LinkedIn or as a document link.",
      "Writing and messaging work: feature announcements, product pages, comparison pages or help articles.",
      "Research tools and methods: customer interviews, surveys, competitor tracking.",
    ],
    keywords: ["Product marketing", "Go-to-market", "GTM strategy", "Positioning", "Messaging", "Product launch", "Customer research", "Competitive analysis", "Sales enablement", "Pricing", "SaaS", "Landing pages", "Case studies", "HubSpot"],
    summary:
      "Engineering graduate who wrote the launch plan and landing page for a fintech feature during an internship and interviewed 25 users to shape its messaging. Looking for a product marketing associate role in SaaS or fintech.",
    bulletTip:
      "Connect the work to adoption or revenue: \"Wrote in-app and email messaging for a new UPI feature; 14% of active users tried it in the first month\".",
    mistakes: [
      "Writing a product manager CV by mistake. Product marketing is about the market and the message, not the roadmap.",
      "No writing samples. Link one launch post or landing page you wrote.",
      "Listing every framework you learnt in college. Show one plan you actually made.",
      "Leaving out a technical degree. Engineering or computer science backgrounds help in SaaS product marketing.",
    ],
    faq: [
      ["How is product marketing different from product management?", "Product managers decide what gets built; product marketers decide how it is positioned, launched and sold. Your CV should show customer research, messaging and launch work."],
      ["Can freshers get product marketing jobs in India?", "Yes, as associates, mostly in SaaS and fintech. An internship plus a public go-to-market plan for a real feature makes a strong case."],
      ["What skills should a product marketing CV show?", "Positioning and messaging, go-to-market planning and customer research first, then sales enablement, competitive analysis and basic pricing."],
    ],
    related: ["brand-marketing-executive", "growth-marketing-executive", "content-marketing-executive"],
  },
  {
    role: "lifecycle",
    slug: "crm-executive",
    label: "CRM executive",
    title: "CRM & Lifecycle Marketing Resume for Freshers",
    description:
      "Free CRM executive and lifecycle marketing resume template for freshers in India. Email and WhatsApp campaign examples, five styles and the keywords to use.",
    intro:
      "CRM and lifecycle teams keep customers coming back through email, WhatsApp, SMS and app push. Indian D2C brands, fintechs and apps hire freshers as CRM executives, and the CV needs to show you can plan a message journey, write copy that gets opened and read the results.",
    include: [
      "A profile line naming your channels: email, WhatsApp, push, SMS. WhatsApp experience stands out in India.",
      "Your internship with open rates, click rates, repeat purchases or reactivated users.",
      "A sample journey you designed, such as a welcome series or cart reminders, with a link to the copy or flow.",
      "The CRM platforms you have touched: MoEngage, CleverTap, WebEngage, Mailchimp, HubSpot or WhatsApp Business.",
      "Any SQL or segmentation work, since lifecycle roles often build their own audience lists.",
    ],
    keywords: ["CRM", "Lifecycle marketing", "Email marketing", "WhatsApp marketing", "Push notifications", "Segmentation", "Customer journey", "Retention", "MoEngage", "CleverTap", "Mailchimp", "Open rate", "Copywriting", "SQL"],
    summary:
      "Marketing graduate who built a five-email welcome series for a skincare brand that lifted first repeat orders by 9%. Hands-on with MoEngage and WhatsApp Business; looking for a CRM executive role.",
    bulletTip:
      "State the audience, the message and the change: \"Sent a WhatsApp reminder to 3,000 users who left items in cart; 11% completed the order within 48 hours\".",
    mistakes: [
      "Treating CRM as only Salesforce or sales software. In marketing job posts, CRM usually means retention campaigns.",
      "Only listing \"sent newsletters\". Say what the email was for and what happened.",
      "Ignoring consent and opt-outs. A line on list hygiene or DND rules shows maturity.",
      "Leaving out copy samples. Lifecycle hiring managers want to read your subject lines.",
    ],
    faq: [
      ["What does a CRM executive do in marketing?", "They plan and send the emails, WhatsApp messages, SMS and app notifications that bring existing customers back, and track opens, clicks and repeat purchases."],
      ["Which tools should a CRM fresher list?", "Name the platforms you have used, such as MoEngage, CleverTap, WebEngage, Mailchimp or WhatsApp Business, plus Google Sheets and any SQL."],
      ["Is CRM a good first marketing job?", "Yes. It is measurable, close to revenue, and teaches copywriting and data together, which carries well into growth roles."],
    ],
    related: ["growth-marketing-executive", "marketing-analyst", "content-marketing-executive"],
  },
  {
    role: "social",
    slug: "social-media-executive",
    label: "Social media executive",
    title: "Social Media Executive Resume Template for Freshers",
    description:
      "Free social media executive resume template for freshers in India. A fresher sample CV, five styles, Instagram and Reels keywords, and a summary to adapt.",
    intro:
      "Social media executive is one of the most common first marketing jobs in India, and also one of the most applied for. What separates a shortlisted CV is proof: an account you grew, Reels that performed, and some sense of what each post was meant to achieve for the brand.",
    include: [
      "A profile line that names your platforms (Instagram, YouTube Shorts, LinkedIn) and the kind of content you make.",
      "An account you grew yourself, with followers before and after, and the time it took.",
      "Your internship with reach, engagement rate, saves or leads from social, not just the number of posts.",
      "Short-form video skills: scripting, shooting on a phone, editing in CapCut or InShot.",
      "Handles or links to your best three posts. Recruiters will click.",
    ],
    keywords: ["Social media marketing", "Instagram", "Reels", "YouTube Shorts", "LinkedIn", "Content calendar", "Community management", "Engagement rate", "Influencer marketing", "Meta Business Suite", "Paid social", "Canva", "Copywriting", "Social listening"],
    summary:
      "Commerce graduate who grew a food Reels page from zero to 12,000 followers in three months and ran a fest's Instagram to a sold-out event. Looking for a social media executive role at a brand or agency.",
    bulletTip:
      "Give the post type and its result: \"Scripted and edited 20 Reels for a café; the best reached 180,000 people and brought 60 walk-ins in one weekend\".",
    mistakes: [
      "Listing personal follower counts with no link or context. Say what the account is about and how you grew it.",
      "Only counting posts made. Brands care about reach, engagement and what it did for the business.",
      "A CV designed like an Instagram grid. Keep the CV readable and put the creativity in your linked work.",
      "Leaving out tools like Meta Business Suite, Canva and CapCut. Many job posts name them.",
    ],
    faq: [
      ["What should a social media fresher put on a resume?", "An account you grew with the numbers, your internship results, short-form video skills, the tools you use and links to your three best posts."],
      ["Can I get a social media job without an internship?", "Yes, if you can show an account you grew or posts that did well for a college club, a fest or a small business. That is often enough for a first role."],
      ["Which template suits a social media CV?", "Creative or Bold work well for agencies and consumer brands; use Classic for larger companies with ATS portals."],
    ],
    related: ["content-marketing-executive", "community-manager", "digital-marketing-executive"],
  },
  {
    role: "analyst",
    slug: "marketing-analyst",
    label: "Marketing analyst",
    title: "Marketing Analyst Resume Template for Freshers",
    description:
      "Free marketing analyst resume template for freshers in India. Fresher sample with SQL, Excel and dashboard projects, five styles and ATS keywords.",
    intro:
      "Marketing analysts turn campaign and customer data into decisions, and Indian companies hire freshers for it from commerce, economics, engineering and statistics backgrounds. Your CV needs to show you can pull data, clean it, build a dashboard and, most importantly, say what the numbers mean.",
    include: [
      "A profile line naming your tools (SQL, Excel or Google Sheets, Looker Studio or Power BI) and the business area you analysed.",
      "Your internship with the decision your analysis led to, not just the report you built.",
      "A public dashboard project on real data, such as UPI growth or e-commerce trends, with a link and two or three written insights.",
      "Statistics you have used: A/B test significance, regression, cohort analysis.",
      "Python or R if you know it, with the library names (pandas, matplotlib).",
    ],
    keywords: ["Marketing analytics", "Data analysis", "SQL", "Excel", "Google Sheets", "Pivot tables", "Looker Studio", "Power BI", "Tableau", "Dashboards", "Attribution", "A/B testing", "Cohort analysis", "Python"],
    summary:
      "Economics graduate who built a weekly campaign dashboard in Looker Studio during an internship and found a channel wasting 20% of spend. Strong in SQL and Excel; looking for a marketing analyst role.",
    bulletTip:
      "End every bullet with the decision: \"Analysed 6 months of campaign data in SQL; showed Meta retargeting had 3x the return of prospecting, so budget was shifted\".",
    mistakes: [
      "Listing tools without saying what you built with them.",
      "Describing dashboards with no insight. One sentence on what you found is worth more than ten charts.",
      "Leaving out a link to your project. Analysts are hired on work samples.",
      "Using a heavily designed template. A clean Classic or Minimal layout suits analyst roles.",
    ],
    faq: [
      ["What skills should a marketing analyst fresher show?", "SQL, Excel or Google Sheets, one dashboard tool such as Looker Studio or Power BI, and basic statistics. Python is a plus."],
      ["Do I need a data science degree for a marketing analyst job?", "No. Commerce, economics, engineering and statistics graduates are all hired, as long as the CV shows real analysis with a project link."],
      ["What project should I put on a marketing analyst CV?", "A dashboard on public Indian data, such as UPI or e-commerce trends, with two or three written insights. It shows tools and thinking together."],
    ],
    related: ["growth-marketing-executive", "digital-marketing-executive", "crm-executive"],
  },
  {
    role: "community",
    slug: "community-manager",
    label: "Community manager",
    title: "Community Manager Resume Template for Freshers",
    description:
      "Free community manager resume template for freshers in India. Fresher sample CV, five styles, community keywords and how to show events and member growth.",
    intro:
      "Community roles are growing fast at Indian startups, creator brands and edtech companies, and they are open to freshers who have already built something: a college club, a WhatsApp group or a Discord server. Recruiters look for member growth, engagement and events you ran.",
    include: [
      "A profile line naming the kind of community you have built and on which platforms (WhatsApp Communities, Discord, Telegram, LinkedIn).",
      "A community you started or ran, with members, active members and how long it lasted.",
      "Events you organised: meetups, webinars, AMAs, college fests. Give attendance numbers.",
      "Moderation and guidelines work. It shows you can keep a space safe as it grows.",
      "Partnerships you set up with brands, speakers or other clubs.",
    ],
    keywords: ["Community management", "Community building", "Member engagement", "Events", "Moderation", "Discord", "WhatsApp Communities", "Telegram", "Partnerships", "Content creation", "Onboarding", "Retention", "Ambassador programme", "Feedback loops"],
    summary:
      "BBA graduate who started a 600-member marketing club at college and ran 12 events with an average of 80 attendees. Looking for a first community manager or community associate role.",
    bulletTip:
      "Report active members, not just total members: \"Grew the club Discord to 600 members, 150 active weekly, through a weekly AMA with working marketers\".",
    mistakes: [
      "Only giving total members. Active members and retention show the community is alive.",
      "Leaving out college clubs and fests. For community roles, they are relevant experience.",
      "No mention of how you handled conflict or spam. One line on moderation helps.",
      "Applying only for \"community manager\" titles. Also search community associate and community executive.",
    ],
    faq: [
      ["What experience counts for a community manager fresher?", "Clubs, groups or servers you started or ran, events you organised, ambassador programmes and any moderation work. Give member and attendance numbers."],
      ["Which tools should a community manager list?", "The platforms you have run communities on, such as WhatsApp Communities, Discord, Telegram or Slack, plus event tools like Luma and Notion for planning."],
      ["Is community management a good first marketing job?", "Yes. It is open to freshers, builds people and content skills, and leads into social, brand and growth roles."],
    ],
    related: ["social-media-executive", "content-marketing-executive", "brand-marketing-executive"],
  },
];

export type CvPage = CvGuide & { r: CvRole };

/** Pages in the homepage's role order. */
export const CV_PAGES: CvPage[] = CV_ROLES.map((r) => {
  const g = GUIDES.find((x) => x.role === r.id);
  if (!g) throw new Error(`No CV guide for role ${r.id}`);
  return { ...g, r };
});

export const cvPage = (slug: string) => CV_PAGES.find((p) => p.slug === slug);
export const cvPath = (slug: string) => `/cv-templates/${slug}`;

/* ---------- The fresher CV, the same markup the homepage draws (cvParts / cvHTML in public/site.html) ---------- */

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const CVP = { name: "Aarav Sharma", email: "aarav.sharma@example.com", phone: "+91 90000 12345", city: "Bengaluru", site: "aaravsharma.example" };

/** Static HTML for the fresher version of a role's CV in a style. Every value is escaped. */
export function fresherCvHtml(r: CvRole, style: CvStyle): string {
  const i = r.internship;
  const job = `<div class="job2"><div class="h"><span>${esc(i.title)}</span><span>${esc(i.dates)}</span></div><div class="c">${esc(i.company)}</div><ul>${i.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>`;
  const head = `<p class="nm">${CVP.name}</p><div class="rl">${esc(r.name)} · Fresher</div><div class="ct">${CVP.email} · ${CVP.phone} · ${CVP.city} · ${CVP.site}</div>`;
  const sum = `<div class="sec"><div class="h4">Profile</div><p>${esc(`Recent BBA (Marketing) graduate looking for a first role in ${r.area}. Hands-on through one internship and self-started projects; quick to learn and comfortable with data and deadlines.`)}</p></div>`;
  const exp = `<div class="sec"><div class="h4">Internship</div>${job}</div>`;
  const proj = `<div class="sec"><div class="h4">Projects and roles</div><div class="job2"><div class="h"><span>${esc(r.project.title)}</span><span>2025</span></div><p>${esc(r.project.detail)}</p></div><div class="job2"><div class="h"><span>Marketing head, college fest</span><span>2024</span></div><p>Grew the fest's Instagram from 900 to 6,000 followers and sold out two events.</p></div></div>`;
  const skl = `<div class="sec"><div class="h4">Skills</div><div class="chips2">${r.skills.map((s) => `<span>${esc(s)}</span>`).join("")}</div></div>`;
  const tls = `<div class="sec"><div class="h4">Tools</div><div class="chips2">${r.tools.map((s) => `<span>${esc(s)}</span>`).join("")}</div></div>`;
  const edu = `<div class="sec"><div class="h4">Education</div><p><b>BBA, Marketing</b><br>2022 – 2025 · CGPA 8.2</p></div>`;
  const ex2 = `<div class="sec"><div class="h4">Certifications</div><p>Google Digital Marketing &amp; E-commerce · HubSpot Content Marketing</p></div>`;
  const main = [sum, edu, exp, proj];
  let body: string;
  if (style === "classic") body = `<header>${head}</header>${main.join("")}${skl}${tls}${ex2}`;
  else if (style === "modern") body = `<aside>${head}${skl}${tls}${ex2}</aside><div class="cvm">${main.join("")}</div>`;
  else if (style === "bold") body = `<header>${head}</header><div class="body"><div>${main.join("")}</div><div>${skl}${tls}${ex2}</div></div>`;
  else if (style === "minimal")
    body = `<header>${head}</header>${[...main, skl, tls]
      .map((s) => s.replace(/^<div class="sec"><div class="h4">(.*?)<\/div>/, '<div class="sec"><div><div class="h4">$1</div></div><div>') + "</div>")
      .join("")}`;
  else body = `<header>${head}</header><div class="cols"><div>${main.join("")}</div><div>${skl}${tls}${ex2}</div></div>`;
  return `<div class="cv cv-${style}" style="--a:${r.color}">${body}</div>`;
}
