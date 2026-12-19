// The curated resources directory behind /resources and /resources/[category].
// Rules for editing: official URLs only (prefer homepages), no prices, no user counts,
// and say "free" only when the product or course is free to use or learn.

export type ResourceTag = "Free" | "Free plan" | "Paid" | "Certificate" | "India" | "Hindi";
export type Level = "Beginner" | "Intermediate" | "Advanced";

export type Resource = {
  name: string;
  /** Absolute https URL, or a path starting with "/" for pages on Top Funnel. */
  url: string;
  /** One line: what a student uses it for. */
  what: string;
  tags: ResourceTag[];
  level?: Level;
};

export type ResourceCategory = {
  slug: string;
  name: string;
  /** Short label for jump chips. */
  short: string;
  /** H1 and title on the category page. */
  title: string;
  description: string;
  intro: string;
  faq: { q: string; a: string }[];
  items: Resource[];
};

export const LAST_REVIEWED = "2026-12-19";
export const LAST_REVIEWED_LABEL = "19 Dec 2026";

export const RESOURCE_TAGS: ResourceTag[] = ["Free", "Free plan", "Paid", "Certificate", "India", "Hindi"];

export const RESOURCES: ResourceCategory[] = [
  {
    slug: "analytics-seo-tools",
    name: "Analytics and SEO tools",
    short: "Analytics and SEO",
    title: "Best free SEO and analytics tools for marketing students in India",
    description:
      "Google Analytics, Search Console, Looker Studio, Google Trends and the SEO tools freshers use to learn search and measurement, with links to each official site.",
    intro:
      "Most entry-level marketing roles ask for some comfort with data. Start with the free Google tools, because most Indian companies use them, then add one keyword tool and one site audit tool. Set them up on your own blog or portfolio site so you have real numbers to talk about in interviews.",
    faq: [
      {
        q: "Which analytics tool should a marketing fresher learn first?",
        a: "Google Analytics 4 together with Google Search Console. Both are free, widely used by Indian companies, and you can practise on your own website or a blog.",
      },
      {
        q: "Do I need a paid SEO tool to learn SEO?",
        a: "No. Search Console, Google Trends, PageSpeed Insights and Ahrefs Webmaster Tools are free. Semrush, Ubersuggest and AnswerThePublic have limited free use that is enough for practice.",
      },
      {
        q: "How can I practise if I don't have a website?",
        a: "Start a free blog or portfolio site, connect it to Search Console and Google Analytics, and write a few posts. Watching your own data grow teaches more than any tutorial.",
      },
    ],
    items: [
      { name: "Google Analytics 4", url: "https://marketingplatform.google.com/about/analytics/", what: "Track website visitors, traffic sources and conversions. The standard analytics tool in most job descriptions.", tags: ["Free"], level: "Beginner" },
      { name: "Google Search Console", url: "https://search.google.com/search-console/about", what: "See which Google searches bring people to a site and fix indexing problems.", tags: ["Free"], level: "Beginner" },
      { name: "Looker Studio", url: "https://lookerstudio.google.com/", what: "Build shareable dashboards from GA4, Sheets and Search Console data.", tags: ["Free"], level: "Intermediate" },
      { name: "Google Trends", url: "https://trends.google.com/", what: "Compare search interest over time and by Indian state for any topic or brand.", tags: ["Free"], level: "Beginner" },
      { name: "Google Tag Manager", url: "https://tagmanager.google.com/", what: "Add tracking tags and events to a website without editing its code each time.", tags: ["Free"], level: "Intermediate" },
      { name: "Microsoft Clarity", url: "https://clarity.microsoft.com/", what: "Heatmaps and session recordings to see how people actually use a page.", tags: ["Free"], level: "Beginner" },
      { name: "PageSpeed Insights", url: "https://pagespeed.web.dev/", what: "Check how fast a page loads on mobile and what slows it down.", tags: ["Free"], level: "Beginner" },
      { name: "Rich Results Test", url: "https://search.google.com/test/rich-results", what: "Test whether a page's structured data can show enhanced results on Google.", tags: ["Free"], level: "Intermediate" },
      { name: "Bing Webmaster Tools", url: "https://www.bing.com/webmasters", what: "Search Console's equivalent for Bing, with a free site scan and keyword research.", tags: ["Free"], level: "Beginner" },
      { name: "Ahrefs Webmaster Tools", url: "https://ahrefs.com/webmaster-tools", what: "Free site audit and backlink data for websites you own and verify.", tags: ["Free"], level: "Intermediate" },
      { name: "Semrush", url: "https://www.semrush.com/", what: "Keyword research, competitor analysis and site audits. The free account has daily limits.", tags: ["Free plan"], level: "Intermediate" },
      { name: "Ubersuggest", url: "https://neilpatel.com/ubersuggest/", what: "Beginner-friendly keyword ideas and content suggestions, with limited free searches.", tags: ["Free plan"], level: "Beginner" },
      { name: "AnswerThePublic", url: "https://answerthepublic.com/", what: "Find the questions people search around a topic, useful for blog and FAQ ideas.", tags: ["Free plan"], level: "Beginner" },
      { name: "Screaming Frog SEO Spider", url: "https://www.screamingfrog.co.uk/seo-spider/", what: "Desktop crawler for technical SEO audits. The free version crawls small sites.", tags: ["Free plan"], level: "Advanced" },
    ],
  },
  {
    slug: "design-video-tools",
    name: "Design and video",
    short: "Design and video",
    title: "Best free design and video tools for marketing students in India",
    description:
      "Canva, Figma, Adobe Express, free stock photo sites and video editors that marketing students use for social posts, decks and reels.",
    intro:
      "You don't need to be a designer to get a marketing job, but you will make social posts, banners and short videos from week one. These tools cover almost everything a fresher is asked to make, and most have a free plan that is enough to build a portfolio.",
    faq: [
      {
        q: "Is Canva enough for a social media marketing job?",
        a: "For most entry-level social media roles in India, yes. Many teams use Canva daily. Learning basic Figma as well helps if you want to work closely with designers.",
      },
      {
        q: "Can I use images from Unsplash and Pexels in client work?",
        a: "Both sites offer photos under their own free licences that allow commercial use in most cases. Read each site's licence page, and avoid using recognisable people or brands in ads without checking.",
      },
      {
        q: "Which free video editor should I start with?",
        a: "Clipchamp or Adobe Express for quick social videos in the browser, and DaVinci Resolve if you want a full editor on a laptop.",
      },
    ],
    items: [
      { name: "Canva", url: "https://www.canva.com/", what: "Social posts, carousels, presentations and simple videos from templates.", tags: ["Free plan"], level: "Beginner" },
      { name: "Figma", url: "https://www.figma.com/", what: "Design and collaborate on ads, landing pages and app screens. Students can apply for the education plan.", tags: ["Free plan"], level: "Intermediate" },
      { name: "Adobe Express", url: "https://www.adobe.com/express/", what: "Quick social graphics, short videos and brand kits in the browser or on your phone.", tags: ["Free plan"], level: "Beginner" },
      { name: "Clipchamp", url: "https://clipchamp.com/", what: "Microsoft's browser video editor for reels, shorts and captions.", tags: ["Free plan"], level: "Beginner" },
      { name: "DaVinci Resolve", url: "https://www.blackmagicdesign.com/products/davinciresolve", what: "Professional video editing and colour grading. The standard version is free to download.", tags: ["Free"], level: "Advanced" },
      { name: "Photopea", url: "https://www.photopea.com/", what: "A Photoshop-style image editor that runs in the browser and opens PSD files.", tags: ["Free"], level: "Intermediate" },
      { name: "Unsplash", url: "https://unsplash.com/", what: "High quality free photos for posts, blogs and mock-ups.", tags: ["Free"], level: "Beginner" },
      { name: "Pexels", url: "https://www.pexels.com/", what: "Free stock photos and stock videos, handy for reels and ads.", tags: ["Free"], level: "Beginner" },
      { name: "Pixabay", url: "https://pixabay.com/", what: "Free images, illustrations, videos and music.", tags: ["Free"], level: "Beginner" },
      { name: "Google Fonts", url: "https://fonts.google.com/", what: "Free fonts you can use on websites and in designs, including Indian scripts.", tags: ["Free"], level: "Beginner" },
      { name: "Coolors", url: "https://coolors.co/", what: "Generate and save colour palettes for a brand or a campaign.", tags: ["Free plan"], level: "Beginner" },
    ],
  },
  {
    slug: "social-content-tools",
    name: "Social and content",
    short: "Social and content",
    title: "Best social media and content tools for marketing students in India",
    description:
      "Meta Business Suite, Buffer, Notion, Grammarly, Hemingway and other tools for planning, scheduling and writing social media and content.",
    intro:
      "Content and social roles are the most common way into marketing for freshers in India. These tools help you plan a calendar, schedule posts, write cleaner copy and keep track of ideas. Pick one scheduler and one writing aid rather than trying everything.",
    faq: [
      {
        q: "What tool do brands use to schedule Instagram and Facebook posts?",
        a: "Many use Meta Business Suite, which is free and built by Meta. Agencies often add a scheduler such as Buffer, Later or Hootsuite to manage several platforms in one place.",
      },
      {
        q: "Should I trust grammar tools fully?",
        a: "No. Grammarly and Hemingway catch common mistakes and long sentences, but read the copy aloud and check that the suggestions still sound like the brand.",
      },
      {
        q: "How do I show social media skills without a job?",
        a: "Run a page or account for a college club, a small local business or yourself for a few months, keep a content calendar in Notion or Sheets, and share what you posted and what you learned.",
      },
    ],
    items: [
      { name: "Meta Business Suite", url: "https://www.facebook.com/business/tools/meta-business-suite", what: "Plan, schedule and track Facebook and Instagram posts and messages in one place.", tags: ["Free"], level: "Beginner" },
      { name: "YouTube Studio", url: "https://studio.youtube.com/", what: "Upload, schedule and read analytics for a YouTube channel.", tags: ["Free"], level: "Beginner" },
      { name: "Buffer", url: "https://buffer.com/", what: "Schedule posts across social platforms. The free plan covers a few channels.", tags: ["Free plan"], level: "Beginner" },
      { name: "Later", url: "https://later.com/", what: "Visual planning and scheduling for Instagram and other social platforms.", tags: ["Paid"], level: "Intermediate" },
      { name: "Hootsuite", url: "https://www.hootsuite.com/", what: "Social media management used by many agencies and larger brands.", tags: ["Paid"], level: "Intermediate" },
      { name: "Notion", url: "https://www.notion.so/", what: "Content calendars, idea banks, briefs and your own portfolio page.", tags: ["Free plan"], level: "Beginner" },
      { name: "Trello", url: "https://trello.com/", what: "Simple boards to track content from idea to published.", tags: ["Free plan"], level: "Beginner" },
      { name: "Grammarly", url: "https://www.grammarly.com/", what: "Catch grammar, spelling and tone issues in captions, emails and blogs.", tags: ["Free plan"], level: "Beginner" },
      { name: "Hemingway Editor", url: "https://hemingwayapp.com/", what: "Highlights long, hard-to-read sentences so your copy gets shorter and clearer.", tags: ["Free"], level: "Beginner" },
      { name: "Linktree", url: "https://linktr.ee/", what: "One link-in-bio page that points to all your links.", tags: ["Free plan"], level: "Beginner" },
    ],
  },
  {
    slug: "email-crm-tools",
    name: "Email and CRM",
    short: "Email and CRM",
    title: "Best free email marketing and CRM tools for marketing students in India",
    description:
      "Mailchimp, Brevo, HubSpot CRM, MailerLite, Kit, Beehiiv, Substack and Zoho CRM for learning email marketing and customer management.",
    intro:
      "Email and CRM skills are easy to practise and rare among freshers, which makes them a good way to stand out. Start a small newsletter on a free plan, learn how lists, segments and automations work, then try a free CRM to see how sales and marketing share data.",
    faq: [
      {
        q: "Which email marketing tool should a fresher learn?",
        a: "Any one of Mailchimp, Brevo or MailerLite. The ideas carry over between tools: lists, segments, templates, automations and reading open and click reports.",
      },
      {
        q: "What is a CRM and why does marketing use it?",
        a: "A CRM stores every contact and their history with the company. Marketing uses it to segment audiences, send campaigns and see which leads turn into customers. HubSpot and Zoho both offer free CRM plans.",
      },
      {
        q: "Is starting a newsletter worth it for a student?",
        a: "Yes, if you keep it going. A newsletter on Substack or Beehiiv shows writing, consistency and audience building, and gives you real numbers to discuss in interviews.",
      },
    ],
    items: [
      { name: "Mailchimp", url: "https://mailchimp.com/", what: "Email campaigns, templates and basic automation. The free plan is small but fine for learning.", tags: ["Free plan"], level: "Beginner" },
      { name: "Brevo", url: "https://www.brevo.com/", what: "Email, SMS and WhatsApp campaigns with a free plan, formerly Sendinblue.", tags: ["Free plan"], level: "Beginner" },
      { name: "MailerLite", url: "https://www.mailerlite.com/", what: "Clean email builder, landing pages and automations.", tags: ["Free plan"], level: "Beginner" },
      { name: "Kit", url: "https://kit.com/", what: "Email for creators, formerly ConvertKit. Good for learning sequences and tagging.", tags: ["Free plan"], level: "Intermediate" },
      { name: "Beehiiv", url: "https://www.beehiiv.com/", what: "Start and grow a newsletter with built-in growth and analytics tools.", tags: ["Free plan"], level: "Beginner" },
      { name: "Substack", url: "https://substack.com/", what: "Publish a newsletter and blog for free, with optional paid subscriptions.", tags: ["Free"], level: "Beginner" },
      { name: "HubSpot CRM", url: "https://www.hubspot.com/products/crm", what: "Free CRM to learn contacts, deals, forms and marketing emails in one system.", tags: ["Free plan"], level: "Intermediate" },
      { name: "Zoho CRM", url: "https://www.zoho.com/crm/", what: "CRM from an Indian company, widely used by Indian businesses, with a free edition for small teams.", tags: ["Free plan", "India"], level: "Intermediate" },
    ],
  },
  {
    slug: "ads-platforms-libraries",
    name: "Ads platforms and ad libraries",
    short: "Ads",
    title: "Ad platforms and free ad libraries for marketing students in India",
    description:
      "Meta Ad Library, Google Ads Transparency Center, LinkedIn Ad Library, Google Ads, Meta Ads Manager and Keyword Planner for learning performance marketing.",
    intro:
      "Performance marketing roles want people who understand how ads are bought and measured. You can learn a lot without spending anything: the public ad libraries show what real brands are running right now, and the ad platforms let you explore their setup screens before you ever launch a campaign.",
    faq: [
      {
        q: "How can I see the ads a brand is running?",
        a: "Search the brand on the Meta Ad Library, the Google Ads Transparency Center and the LinkedIn Ad Library. All three are free and public, and need no ad account to browse.",
      },
      {
        q: "Can I learn Google Ads without spending money?",
        a: "Yes. Take the free Google Ads courses on Skillshop, explore Keyword Planner, and study live ads in the Transparency Center. If you do run a test campaign, set a small daily budget you are comfortable losing.",
      },
      {
        q: "Which ad platform matters most for jobs in India?",
        a: "Meta (Facebook and Instagram) and Google Ads appear in most Indian performance marketing job descriptions. LinkedIn Ads matter more for B2B roles, and Amazon Ads for D2C and ecommerce brands.",
      },
    ],
    items: [
      { name: "Meta Ad Library", url: "https://www.facebook.com/ads/library/", what: "Search active Facebook and Instagram ads by brand. Great for competitor research.", tags: ["Free"], level: "Beginner" },
      { name: "Google Ads Transparency Center", url: "https://adstransparency.google.com/", what: "See the Search, YouTube and Display ads any advertiser is running on Google.", tags: ["Free"], level: "Beginner" },
      { name: "LinkedIn Ad Library", url: "https://www.linkedin.com/ad-library", what: "Browse ads that companies have run on LinkedIn, useful for B2B examples.", tags: ["Free"], level: "Beginner" },
      { name: "Google Ads", url: "https://ads.google.com/", what: "Search, YouTube, Display and Performance Max campaigns.", tags: [], level: "Intermediate" },
      { name: "Google Keyword Planner", url: "https://ads.google.com/home/tools/keyword-planner/", what: "Keyword ideas and search volume ranges inside a Google Ads account.", tags: ["Free"], level: "Beginner" },
      { name: "Meta Ads Manager", url: "https://www.facebook.com/business/tools/ads-manager", what: "Create and report on Facebook and Instagram ad campaigns.", tags: [], level: "Intermediate" },
      { name: "LinkedIn Ads", url: "https://business.linkedin.com/marketing-solutions/ads", what: "B2B advertising by job title, company and industry.", tags: [], level: "Intermediate" },
      { name: "Microsoft Advertising", url: "https://ads.microsoft.com/", what: "Search ads on Bing and partner sites, similar to Google Ads.", tags: [], level: "Intermediate" },
      { name: "Amazon Ads", url: "https://advertising.amazon.com/", what: "Sponsored product and brand ads on Amazon, important for D2C and ecommerce brands.", tags: [], level: "Intermediate" },
    ],
  },
  {
    slug: "ai-tools-for-marketers",
    name: "AI tools for marketers",
    short: "AI tools",
    title: "AI tools for marketing students in India, and how to use them well",
    description:
      "ChatGPT, Claude, Gemini, Perplexity, Microsoft Copilot and NotebookLM for research, first drafts and ideas, with honest advice on checking the output.",
    intro:
      "AI assistants are now part of everyday marketing work: research, first drafts, headline ideas, summarising reports and cleaning up spreadsheets. Use them to go faster, not to skip thinking. AI tools can state wrong facts, invent sources and statistics, and produce generic copy, so check every claim against a real source, rewrite in your own voice, and never paste confidential company or customer data into them.",
    faq: [
      {
        q: "Can I use AI to write my marketing assignments and portfolio?",
        a: "Use it for ideas, outlines and feedback, then do the real work yourself. Interviewers ask you to explain your choices, and generic AI copy is easy to spot.",
      },
      {
        q: "How do I check AI output?",
        a: "Verify any fact, number, name or quote against an original source, open every link it gives you, and read the copy aloud to make sure it sounds human and on-brand.",
      },
      {
        q: "Which AI tool is best for marketing?",
        a: "They overlap a lot. Try two or three on the same task and keep the one that suits you. Perplexity and NotebookLM are useful when you need answers tied to sources you can check.",
      },
    ],
    items: [
      { name: "ChatGPT", url: "https://chatgpt.com/", what: "Brainstorm ideas, draft copy, summarise research and work with spreadsheets.", tags: ["Free plan"], level: "Beginner" },
      { name: "Claude", url: "https://claude.ai/", what: "Long documents, careful writing and editing, and analysis of files you upload.", tags: ["Free plan"], level: "Beginner" },
      { name: "Gemini", url: "https://gemini.google.com/", what: "Google's assistant, handy alongside Gmail, Docs and Sheets.", tags: ["Free plan"], level: "Beginner" },
      { name: "Microsoft Copilot", url: "https://copilot.microsoft.com/", what: "Microsoft's assistant for research and drafts, also built into Office apps.", tags: ["Free plan"], level: "Beginner" },
      { name: "Perplexity", url: "https://www.perplexity.ai/", what: "Search-style answers with links to sources you can open and check.", tags: ["Free plan"], level: "Beginner" },
      { name: "NotebookLM", url: "https://notebooklm.google.com/", what: "Upload reports or notes and ask questions answered only from those sources.", tags: ["Free plan"], level: "Beginner" },
    ],
  },
  {
    slug: "free-courses-certifications",
    name: "Free courses and certifications",
    short: "Courses",
    title: "Free digital marketing courses and certifications for students in India",
    description:
      "Google Skillshop, HubSpot Academy, Meta Blueprint, Semrush Academy, Ahrefs Academy, SWAYAM and more, with clear notes on what is free and what is paid.",
    intro:
      "Certificates won't get you hired on their own, but the right free ones show initiative and give you the vocabulary interviewers expect. Pick two or three that match the role you want, finish them properly, and pair each with a small project that uses what you learned.",
    faq: [
      {
        q: "Which free marketing certificates are worth doing in India?",
        a: "Google Ads and Google Analytics certifications on Skillshop, HubSpot Academy's inbound or content marketing courses, and Semrush Academy for SEO are common picks. Choose based on the role you want.",
      },
      {
        q: "Is the Google Digital Marketing and E-commerce Certificate free?",
        a: "It is offered on Coursera, which usually charges a subscription. Coursera lets learners apply for financial aid. Google's own Skillshop courses and certifications are free.",
      },
      {
        q: "Do Meta Blueprint certifications cost money?",
        a: "Meta Blueprint's online courses are free. The professional certification exams are paid.",
      },
    ],
    items: [
      { name: "Google Skillshop", url: "https://skillshop.withgoogle.com/", what: "Free courses and certifications for Google Ads, Google Analytics and other Google marketing tools.", tags: ["Free", "Certificate"], level: "Beginner" },
      { name: "Grow with Google", url: "https://grow.google/", what: "Google's hub for digital skills programmes and Google Career Certificates. What is free varies by programme.", tags: [], level: "Beginner" },
      { name: "Google Digital Marketing and E-commerce Certificate", url: "https://www.coursera.org/professional-certificates/google-digital-marketing-ecommerce", what: "Structured beginner programme on Coursera. Paid subscription, with financial aid you can apply for.", tags: ["Paid", "Certificate"], level: "Beginner" },
      { name: "HubSpot Academy", url: "https://academy.hubspot.com/", what: "Free courses with certificates in inbound, content, email and social media marketing.", tags: ["Free", "Certificate"], level: "Beginner" },
      { name: "Meta Blueprint", url: "https://www.facebook.com/business/learn", what: "Free courses on Facebook and Instagram ads. Professional certification exams are paid.", tags: ["Free"], level: "Beginner" },
      { name: "Semrush Academy", url: "https://www.semrush.com/academy/", what: "Free SEO, content and PPC courses with certificates of completion.", tags: ["Free", "Certificate"], level: "Beginner" },
      { name: "Ahrefs Academy", url: "https://ahrefs.com/academy", what: "Free video courses on SEO, keyword research and link building.", tags: ["Free"], level: "Beginner" },
      { name: "Google SEO Starter Guide", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide", what: "Google's own explanation of how to help a site appear in Search.", tags: ["Free"], level: "Beginner" },
      { name: "Moz Beginner's Guide to SEO", url: "https://moz.com/beginners-guide-to-seo", what: "A long-standing, readable introduction to how SEO works.", tags: ["Free"], level: "Beginner" },
      { name: "SWAYAM", url: "https://swayam.gov.in/", what: "Government of India platform with courses from Indian universities and institutes. Learning is free; the certificate exam has a fee.", tags: ["India"], level: "Beginner" },
      { name: "LinkedIn Learning", url: "https://www.linkedin.com/learning/", what: "Video courses on marketing tools and skills. Paid subscription.", tags: ["Paid", "Certificate"], level: "Intermediate" },
    ],
  },
  {
    slug: "newsletters-blogs",
    name: "Newsletters and blogs",
    short: "Reading",
    title: "Best marketing newsletters and blogs to follow in India",
    description:
      "Indian marketing and advertising news from Social Samosa, afaqs!, exchange4media and Best Media Info, plus global reads like Marketing Brew, Ahrefs blog and Backlinko.",
    intro:
      "Reading the trade press is the fastest way to sound like you already work in marketing. Follow one or two Indian industry sites for campaigns and agency news, one brand-building newsletter, and one skill blog for the area you want to work in. Ten minutes a day is enough.",
    faq: [
      {
        q: "Which websites cover Indian advertising and marketing news?",
        a: "Social Samosa, afaqs!, exchange4media, Best Media Info and Campaign India all cover Indian campaigns, agencies, brands and people moves.",
      },
      {
        q: "How do I use what I read in interviews?",
        a: "Keep a simple note of campaigns you liked and why. When an interviewer asks about a campaign you admire, you will have a specific, recent example ready.",
      },
      {
        q: "Are these newsletters free?",
        a: "Most listed here are free to read. The Ken is a paid subscription, and Lenny's Newsletter has free posts with a paid tier for full access.",
      },
    ],
    items: [
      { name: "Social Samosa", url: "https://www.socialsamosa.com/", what: "Indian social media and advertising news, campaign breakdowns and trends.", tags: ["Free", "India"], level: "Beginner" },
      { name: "afaqs!", url: "https://www.afaqs.com/", what: "Indian advertising, media and brand news, with campaign stories and interviews.", tags: ["Free", "India"], level: "Beginner" },
      { name: "exchange4media", url: "https://www.exchange4media.com/", what: "News on Indian advertising, media, digital and agency moves.", tags: ["Free", "India"], level: "Beginner" },
      { name: "Best Media Info", url: "https://bestmediainfo.com/", what: "Indian media and marketing industry news and analysis.", tags: ["Free", "India"], level: "Beginner" },
      { name: "Campaign India", url: "https://www.campaignindia.in/", what: "Indian edition of the Campaign brand covering agencies, brands and creative work.", tags: ["India"], level: "Beginner" },
      { name: "The Hard Copy", url: "https://thehardcopy.co/", what: "Case studies and insights on building Indian and global brands.", tags: ["India"], level: "Intermediate" },
      { name: "The Ken", url: "https://the-ken.com/", what: "In-depth business stories on Indian companies, including marketing and consumer brands.", tags: ["Paid", "India"], level: "Advanced" },
      { name: "Think with Google", url: "https://www.thinkwithgoogle.com/", what: "Google's articles on consumer behaviour, search trends and advertising.", tags: ["Free"], level: "Beginner" },
      { name: "Marketing Brew", url: "https://www.marketingbrew.com/", what: "A short daily newsletter on the global marketing and advertising industry.", tags: ["Free"], level: "Beginner" },
      { name: "Marketing Examples", url: "https://marketingexamples.com/", what: "Short, practical case studies on copywriting and growth.", tags: ["Free"], level: "Beginner" },
      { name: "Growth.Design", url: "https://growth.design/", what: "Comic-style case studies on product psychology and user experience.", tags: ["Free"], level: "Intermediate" },
      { name: "Lenny's Newsletter", url: "https://www.lennysnewsletter.com/", what: "Product and growth advice. Some posts are free, full access is paid.", tags: ["Paid"], level: "Advanced" },
      { name: "Ahrefs blog", url: "https://ahrefs.com/blog/", what: "Detailed SEO and content marketing guides.", tags: ["Free"], level: "Intermediate" },
      { name: "Backlinko", url: "https://backlinko.com/", what: "Step-by-step SEO guides written for beginners and practitioners.", tags: ["Free"], level: "Beginner" },
      { name: "Search Engine Land", url: "https://searchengineland.com/", what: "News on Google search, SEO and paid search changes.", tags: ["Free"], level: "Intermediate" },
    ],
  },
  {
    slug: "podcasts-youtube",
    name: "Podcasts and YouTube",
    short: "Podcasts and video",
    title: "Marketing podcasts and YouTube channels for students in India",
    description:
      "Think School, Ahrefs, Google Search Central, Marketing Against the Grain, Lenny's Podcast and other shows to learn marketing on your commute.",
    intro:
      "Podcasts and YouTube are an easy way to keep learning between classes. Pick one channel for skills, like SEO tutorials, and one show for how marketers think, then take notes on ideas you can try in your own projects.",
    faq: [
      {
        q: "Are there Indian YouTube channels that explain marketing and business?",
        a: "Think School explains Indian business and brand strategy through case studies. For skill tutorials, most of the best free channels, like Ahrefs and Google Search Central, are global.",
      },
      {
        q: "How should I learn from podcasts without just listening passively?",
        a: "Write down one idea from each episode and try it on a small project, such as a post, an email or a landing page, within the week.",
      },
    ],
    items: [
      { name: "Think School", url: "https://www.youtube.com/@ThinkSchool", what: "Case studies on Indian business and brand strategy.", tags: ["Free", "India"], level: "Beginner" },
      { name: "Ahrefs on YouTube", url: "https://www.youtube.com/@AhrefsCom", what: "Clear SEO and content marketing tutorials.", tags: ["Free"], level: "Beginner" },
      { name: "Google Search Central", url: "https://www.youtube.com/@GoogleSearchCentral", what: "Google's own videos on how Search works and SEO basics.", tags: ["Free"], level: "Intermediate" },
      { name: "Marketing Against the Grain", url: "https://blog.hubspot.com/podcasts/marketing-against-the-grain", what: "HubSpot podcast on marketing strategy, growth and AI.", tags: ["Free"], level: "Intermediate" },
      { name: "The Marketing Millennials", url: "https://www.youtube.com/@themarketingmillennials", what: "Interviews with marketers about the playbooks they use.", tags: ["Free"], level: "Beginner" },
      { name: "Marketing School", url: "https://marketingschool.io/", what: "Short daily episodes on digital marketing tactics.", tags: ["Free"], level: "Beginner" },
      { name: "Exit Five", url: "https://www.exitfive.com/", what: "Podcast and community focused on B2B marketing careers.", tags: ["Free"], level: "Intermediate" },
      { name: "Lenny's Podcast", url: "https://www.lennysnewsletter.com/podcast", what: "Long interviews with product and growth leaders.", tags: ["Free"], level: "Advanced" },
    ],
  },
  {
    slug: "communities-events",
    name: "Communities and events",
    short: "Communities",
    title: "Marketing communities, competitions and events for students in India",
    description:
      "LinkedIn, Reddit marketing communities, Unstop case competitions, GrowthX, Product Hunt, Goafest and Cannes Lions for networking and learning.",
    intro:
      "Most first jobs come through people, not portals. Join a couple of communities, take part in case competitions, and share what you learn in public. Be useful before you ask for anything, and you will be surprised how many doors open.",
    faq: [
      {
        q: "How can marketing students in India network without contacts?",
        a: "Post about your projects on LinkedIn, comment thoughtfully on posts by marketers you admire, take part in case competitions on Unstop, and attend local meetups or college fests.",
      },
      {
        q: "Are paid communities worth it?",
        a: "Sometimes, if you will actually participate. Try the free options first. Paid programmes like GrowthX suit people who already know which area they want to grow in.",
      },
    ],
    items: [
      { name: "LinkedIn", url: "https://www.linkedin.com/", what: "Share your work, follow Indian marketers and find openings.", tags: ["Free plan"], level: "Beginner" },
      { name: "Unstop", url: "https://unstop.com/", what: "Case competitions, quizzes and hackathons from Indian companies and colleges.", tags: ["Free", "India"], level: "Beginner" },
      { name: "r/marketing", url: "https://www.reddit.com/r/marketing/", what: "Large Reddit community for marketing questions and discussions.", tags: ["Free"], level: "Beginner" },
      { name: "r/digital_marketing", url: "https://www.reddit.com/r/digital_marketing/", what: "Reddit community focused on digital channels and tools.", tags: ["Free"], level: "Beginner" },
      { name: "r/SEO", url: "https://www.reddit.com/r/SEO/", what: "Reddit community for SEO questions, news and debates.", tags: ["Free"], level: "Intermediate" },
      { name: "r/PPC", url: "https://www.reddit.com/r/PPC/", what: "Reddit community for paid search and paid social practitioners.", tags: ["Free"], level: "Intermediate" },
      { name: "Product Hunt", url: "https://www.producthunt.com/", what: "See how new products launch and position themselves, and join the discussion.", tags: ["Free"], level: "Beginner" },
      { name: "Indie Hackers", url: "https://www.indiehackers.com/", what: "Founders sharing how they found customers and grew, often with real tactics.", tags: ["Free"], level: "Intermediate" },
      { name: "GrowthX", url: "https://growthx.club/", what: "Indian membership community and programme for growth, product and marketing. Paid.", tags: ["Paid", "India"], level: "Advanced" },
      { name: "Goafest", url: "https://www.goafest.com/", what: "India's annual advertising and media festival, home of the ABBY awards.", tags: ["India"], level: "Intermediate" },
      { name: "Cannes Lions", url: "https://www.canneslions.com/", what: "The global creativity festival. Browse winning work to learn what great campaigns look like.", tags: [], level: "Intermediate" },
    ],
  },
  {
    slug: "swipe-files-inspiration",
    name: "Swipe files and inspiration",
    short: "Inspiration",
    title: "Ad, email and landing page inspiration for marketing students",
    description:
      "Ads of the World, Really Good Emails, Milled, Land-book, Mobbin, Behance, D&AD and the public ad libraries for collecting examples of great marketing.",
    intro:
      "Good marketers keep a swipe file: a folder of ads, emails, landing pages and posts that worked. Study why each one works, then use the idea, not the exact words. These sites make it easy to build yours.",
    faq: [
      {
        q: "What is a swipe file?",
        a: "A personal collection of marketing examples you admire, such as ads, emails, headlines and landing pages, saved with a note on why each works. You use it for ideas, not for copying.",
      },
      {
        q: "Is it okay to copy ads I find?",
        a: "No. Learn the structure and the idea, then write something original for your brand. Copying creative work can break copyright and trademark law and hurts your credibility.",
      },
    ],
    items: [
      { name: "Ads of the World", url: "https://www.adsoftheworld.com/", what: "Browse creative campaigns from around the world, including India.", tags: [], level: "Beginner" },
      { name: "Meta Ad Library", url: "https://www.facebook.com/ads/library/", what: "See live Facebook and Instagram ads from any brand you want to learn from.", tags: ["Free"], level: "Beginner" },
      { name: "Google Ads Transparency Center", url: "https://adstransparency.google.com/", what: "Study a brand's live search and YouTube ads.", tags: ["Free"], level: "Beginner" },
      { name: "Really Good Emails", url: "https://reallygoodemails.com/", what: "A large library of well designed marketing emails.", tags: ["Free"], level: "Beginner" },
      { name: "Good Email Copy", url: "https://www.goodemailcopy.com/", what: "Email examples collected for their copywriting.", tags: ["Free"], level: "Beginner" },
      { name: "Milled", url: "https://milled.com/", what: "Search marketing emails sent by retail and ecommerce brands.", tags: [], level: "Beginner" },
      { name: "Land-book", url: "https://land-book.com/", what: "Landing page and website design inspiration.", tags: ["Free plan"], level: "Beginner" },
      { name: "Lapa Ninja", url: "https://www.lapa.ninja/", what: "Landing page examples sorted by category.", tags: ["Free"], level: "Beginner" },
      { name: "Mobbin", url: "https://mobbin.com/", what: "Screens and flows from real apps, useful for onboarding and in-app messaging ideas. Mostly paid.", tags: ["Paid"], level: "Intermediate" },
      { name: "Behance", url: "https://www.behance.net/", what: "Branding, social and campaign portfolios from designers, including many in India.", tags: ["Free"], level: "Beginner" },
      { name: "D&AD", url: "https://www.dandad.org/", what: "Award-winning creative work and the thinking behind it.", tags: [], level: "Intermediate" },
    ],
  },
  {
    slug: "on-top-funnel",
    name: "On Top Funnel",
    short: "On Top Funnel",
    title: "Free marketing career tools and templates on Top Funnel",
    description:
      "Free CV templates, career roadmaps, tools, guides and fresher marketing jobs in India, all on Top Funnel.",
    intro:
      "Everything here is built for marketing students and freshers in India and is free to use. Start with a CV template, follow the roadmap for the role you want, then apply to jobs that list a salary.",
    faq: [
      {
        q: "Are Top Funnel's CV templates free?",
        a: "Yes. Every CV template on Top Funnel is free to use.",
      },
      {
        q: "Where do I find marketing jobs for freshers on Top Funnel?",
        a: "The jobs page lists marketing jobs and internships in India, with the salary shown on every card.",
      },
    ],
    items: [
      { name: "Marketing jobs and internships", url: "/jobs", what: "Fresher marketing jobs and internships in India, with salaries on every card.", tags: ["Free", "India"], level: "Beginner" },
      { name: "CV templates", url: "/cv-templates", what: "Free CV templates written for marketing roles.", tags: ["Free"], level: "Beginner" },
      { name: "Portfolio builder", url: "/portfolio", what: "Build a simple marketing portfolio page to share with recruiters.", tags: ["Free"], level: "Beginner" },
      { name: "Tools", url: "/tools", what: "Free tools to help you prepare for marketing roles.", tags: ["Free"], level: "Beginner" },
      { name: "Career roadmaps", url: "/careers", what: "What each marketing role does, the skills it needs and a free learning roadmap.", tags: ["Free", "Hindi"], level: "Beginner" },
      { name: "Blog", url: "/blog", what: "Guides on CVs, interviews, portfolios and certifications for freshers.", tags: ["Free"], level: "Beginner" },
    ],
  },
];

export const categoryBySlug = (slug: string) => RESOURCES.find((c) => c.slug === slug);

export const isInternal = (url: string) => url.startsWith("/");
