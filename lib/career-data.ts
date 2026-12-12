// Role, skill and roadmap data copied from public/site.html (ROLES, STAGES, TIER, ytURL).
// Keep in step with that file if the roles there change.

export type Tier = 1 | 2 | 3;
export type Skill = { name: string; tier: Tier; desc: string };
export type Step = { stage: 0 | 1 | 2; title: string; why: string; query: string };
export type Role = {
  id: string;
  slug: string;
  name: string;
  /** The field, as in "a career in growth marketing". */
  area: string;
  color: string;
  /** How easy it is to break in as a fresher. */
  ease: string;
  /** Weekend starter project. */
  project: string;
  tools: string[];
  skills: Skill[];
  road: Step[];
};

export const TIER = ["", "Core", "Useful", "Bonus"] as const;

export const STAGES = [
  { name: "Foundations", weeks: "Weeks 1–4", color: "#d4f35a" },
  { name: "Core skills", weeks: "Weeks 5–10", color: "#3b4cff" },
  { name: "Advanced", weeks: "Weeks 11–16", color: "#ff6f9f" },
] as const;

/** Skills every marketing role needs (MUSTS in site.html). */
export const MUSTS = ["Excel or Google Sheets","Canva","ChatGPT and AI tools","Writing in English and an Indian language","Presenting your ideas","Basic analytics"];

export const ytURL = (q: string) => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
export const ytHindiURL = (q: string) => ytURL(q + " in hindi");

export const ROLES: Role[] = [
  {
    "id": "growth",
    "slug": "growth-marketer",
    "name": "Growth Marketer",
    "area": "growth marketing",
    "color": "#3b4cff",
    "ease": "Good with an internship",
    "project": "Audit an Indian app's signup flow and suggest three A/B tests in a one-page doc.",
    "tools": [
      "GA4",
      "Mixpanel",
      "MoEngage",
      "Google Sheets",
      "Looker Studio"
    ],
    "skills": [
      {
        "name": "Experimentation and A/B testing",
        "tier": 1,
        "desc": "Design fair tests and read the results"
      },
      {
        "name": "Funnel analytics",
        "tier": 1,
        "desc": "Find where users drop off and why"
      },
      {
        "name": "SQL",
        "tier": 1,
        "desc": "Pull your own data without waiting on anyone"
      },
      {
        "name": "Lifecycle marketing",
        "tier": 2,
        "desc": "Bring users back with email, push and WhatsApp"
      },
      {
        "name": "Paid acquisition",
        "tier": 2,
        "desc": "Buy users profitably on Google and Meta"
      },
      {
        "name": "Product sense",
        "tier": 3,
        "desc": "Spot what makes a product click"
      }
    ],
    "road": [
      {
        "stage": 0,
        "title": "Learn the AARRR funnel",
        "why": "The map every growth team uses.",
        "query": "AARRR pirate metrics explained"
      },
      {
        "stage": 0,
        "title": "Google Analytics 4 basics",
        "why": "Read your own numbers.",
        "query": "GA4 tutorial for beginners"
      },
      {
        "stage": 0,
        "title": "A/B testing fundamentals",
        "why": "How to run a fair test.",
        "query": "A/B testing explained for marketers"
      },
      {
        "stage": 1,
        "title": "SQL for marketers",
        "why": "Pull data without waiting on anyone.",
        "query": "SQL for marketers beginner course"
      },
      {
        "stage": 1,
        "title": "Build a growth model",
        "why": "See which lever moves revenue.",
        "query": "growth model spreadsheet tutorial"
      },
      {
        "stage": 1,
        "title": "Activation and onboarding",
        "why": "Where most users quietly leave.",
        "query": "user onboarding activation strategy"
      },
      {
        "stage": 2,
        "title": "Prioritise with ICE scoring",
        "why": "Pick the experiments worth running.",
        "query": "ICE score growth experiments prioritization"
      },
      {
        "stage": 2,
        "title": "Retention and cohort analysis",
        "why": "Growth that sticks.",
        "query": "cohort analysis retention tutorial"
      },
      {
        "stage": 2,
        "title": "Pricing experiments",
        "why": "The fastest revenue lever.",
        "query": "pricing strategy experiments startups"
      }
    ]
  },
  {
    "id": "performance",
    "slug": "performance-marketer",
    "name": "Performance Marketer",
    "area": "performance marketing",
    "color": "#0f9b6c",
    "ease": "Good with an internship",
    "project": "Run a ₹1,000 Instagram ad for a local shop and report clicks, cost per click and leads.",
    "tools": [
      "Google Ads",
      "Meta Ads Manager",
      "GA4",
      "Looker Studio",
      "Google Sheets"
    ],
    "skills": [
      {
        "name": "Google Ads",
        "tier": 1,
        "desc": "Search, YouTube and Performance Max campaigns"
      },
      {
        "name": "Meta Ads",
        "tier": 1,
        "desc": "Facebook and Instagram campaigns that convert"
      },
      {
        "name": "Creative testing",
        "tier": 1,
        "desc": "Ship many ad variants and keep the winners"
      },
      {
        "name": "Attribution",
        "tier": 2,
        "desc": "Know which channel really drove the sale"
      },
      {
        "name": "Landing page optimisation",
        "tier": 2,
        "desc": "Turn more clicks into leads"
      },
      {
        "name": "Scripts and automation",
        "tier": 3,
        "desc": "Automate bids, reports and alerts"
      }
    ],
    "road": [
      {
        "stage": 0,
        "title": "Google Ads search campaigns from scratch",
        "why": "The backbone of paid search.",
        "query": "Google Ads tutorial for beginners"
      },
      {
        "stage": 0,
        "title": "Meta Ads Manager walkthrough",
        "why": "Where most paid social happens.",
        "query": "Facebook ads manager tutorial for beginners"
      },
      {
        "stage": 0,
        "title": "CPC, CPA and ROAS explained",
        "why": "The numbers you'll live by.",
        "query": "ROAS CPA CPC explained"
      },
      {
        "stage": 1,
        "title": "Creative testing for paid social",
        "why": "Creative is the new targeting.",
        "query": "creative testing framework meta ads"
      },
      {
        "stage": 1,
        "title": "Conversion tracking with GA4",
        "why": "No tracking, no optimisation.",
        "query": "conversion tracking google ads GA4 setup"
      },
      {
        "stage": 1,
        "title": "Landing page optimisation",
        "why": "Half the result happens after the click.",
        "query": "landing page optimization conversion rate"
      },
      {
        "stage": 2,
        "title": "Attribution models",
        "why": "Know what really drove the sale.",
        "query": "marketing attribution models explained"
      },
      {
        "stage": 2,
        "title": "Performance Max strategy",
        "why": "Make the black box work for you.",
        "query": "performance max campaign strategy"
      },
      {
        "stage": 2,
        "title": "Google Ads scripts",
        "why": "Automate the boring bits.",
        "query": "google ads scripts automation tutorial"
      }
    ]
  },
  {
    "id": "seo",
    "slug": "seo-specialist",
    "name": "SEO Specialist",
    "area": "SEO",
    "color": "#c79a00",
    "ease": "Great first role",
    "project": "Audit a local business website with free tools and write up the five fixes that matter most.",
    "tools": [
      "Google Search Console",
      "Ahrefs",
      "Semrush",
      "Screaming Frog",
      "GA4"
    ],
    "skills": [
      {
        "name": "Keyword research",
        "tier": 1,
        "desc": "Find what people search, and how often"
      },
      {
        "name": "Technical SEO",
        "tier": 1,
        "desc": "Speed, crawling, indexing and site structure"
      },
      {
        "name": "On-page optimisation",
        "tier": 1,
        "desc": "Titles, headings and internal links"
      },
      {
        "name": "Content strategy",
        "tier": 2,
        "desc": "Plan topics that win search"
      },
      {
        "name": "Link building",
        "tier": 2,
        "desc": "Earn mentions from other sites"
      },
      {
        "name": "Python for SEO",
        "tier": 3,
        "desc": "Automate audits at scale"
      }
    ],
    "road": [
      {
        "stage": 0,
        "title": "How search engines work",
        "why": "Crawl, index, rank.",
        "query": "how google search works SEO basics"
      },
      {
        "stage": 0,
        "title": "Keyword research for beginners",
        "why": "Find what people actually search.",
        "query": "keyword research tutorial for beginners"
      },
      {
        "stage": 0,
        "title": "On-page SEO checklist",
        "why": "Quick wins on every page.",
        "query": "on-page SEO tutorial"
      },
      {
        "stage": 1,
        "title": "Technical SEO audit",
        "why": "Fix what stops Google reading you.",
        "query": "technical SEO audit tutorial"
      },
      {
        "stage": 1,
        "title": "Google Search Console deep dive",
        "why": "Your free window into Google.",
        "query": "google search console tutorial"
      },
      {
        "stage": 1,
        "title": "Content briefs and topic clusters",
        "why": "Own a topic, not a keyword.",
        "query": "topic clusters SEO content strategy"
      },
      {
        "stage": 2,
        "title": "Link building and digital PR",
        "why": "Earn authority.",
        "query": "link building strategies digital PR"
      },
      {
        "stage": 2,
        "title": "Site migrations",
        "why": "Move without losing traffic.",
        "query": "SEO site migration checklist"
      },
      {
        "stage": 2,
        "title": "Python for SEO",
        "why": "Automate audits at scale.",
        "query": "python for SEO beginners"
      }
    ]
  },
  {
    "id": "content",
    "slug": "content-marketer",
    "name": "Content Marketer",
    "area": "content marketing",
    "color": "#ff6f9f",
    "ease": "Great first role",
    "project": "Start a six-post LinkedIn or Substack series breaking down Indian ads you love.",
    "tools": [
      "Notion",
      "WordPress",
      "Canva",
      "Substack",
      "ChatGPT"
    ],
    "skills": [
      {
        "name": "Writing and editing",
        "tier": 1,
        "desc": "Clear, punchy copy in English and an Indian language"
      },
      {
        "name": "Content strategy",
        "tier": 1,
        "desc": "Decide what to publish, for whom and why"
      },
      {
        "name": "Distribution",
        "tier": 1,
        "desc": "Get each piece in front of the right people"
      },
      {
        "name": "SEO writing",
        "tier": 2,
        "desc": "Write so Google and readers both like it"
      },
      {
        "name": "Video scripting",
        "tier": 2,
        "desc": "Hooks and stories for Reels and YouTube"
      },
      {
        "name": "Content analytics",
        "tier": 3,
        "desc": "Prove what content brings in"
      }
    ],
    "road": [
      {
        "stage": 0,
        "title": "Copywriting fundamentals",
        "why": "Clear beats clever.",
        "query": "copywriting for beginners"
      },
      {
        "stage": 0,
        "title": "Headlines that get clicked",
        "why": "The first line does most of the work.",
        "query": "how to write better headlines copywriting"
      },
      {
        "stage": 0,
        "title": "Content strategy basics",
        "why": "Why you publish, and for whom.",
        "query": "content marketing strategy for beginners"
      },
      {
        "stage": 1,
        "title": "SEO content writing",
        "why": "Get found as well as read.",
        "query": "SEO content writing tutorial"
      },
      {
        "stage": 1,
        "title": "Growing a newsletter",
        "why": "Own your audience.",
        "query": "how to grow a newsletter"
      },
      {
        "stage": 1,
        "title": "Repurposing across channels",
        "why": "One idea, ten formats.",
        "query": "content repurposing strategy"
      },
      {
        "stage": 2,
        "title": "Video scripting and storytelling",
        "why": "Hold attention to the end.",
        "query": "how to write a youtube video script storytelling"
      },
      {
        "stage": 2,
        "title": "Content analytics",
        "why": "Prove content pays.",
        "query": "content marketing analytics metrics"
      },
      {
        "stage": 2,
        "title": "Running an editorial team",
        "why": "Scale quality, not just volume.",
        "query": "managing an editorial content team"
      }
    ]
  },
  {
    "id": "brand",
    "slug": "brand-manager",
    "name": "Brand Manager",
    "area": "brand management",
    "color": "#e0662f",
    "ease": "Usually after 2–3 yrs",
    "project": "Write a positioning statement and moodboard for a local brand you love.",
    "tools": [
      "Canva",
      "Figma",
      "Google Trends",
      "Google Forms",
      "Trello"
    ],
    "skills": [
      {
        "name": "Positioning",
        "tier": 1,
        "desc": "Own one clear idea in the customer's mind"
      },
      {
        "name": "Brand strategy",
        "tier": 1,
        "desc": "A long-term plan for how the brand grows"
      },
      {
        "name": "Campaign planning",
        "tier": 1,
        "desc": "Run launches across TV, digital and retail"
      },
      {
        "name": "Creative direction",
        "tier": 2,
        "desc": "Brief agencies and judge the work"
      },
      {
        "name": "Consumer research",
        "tier": 2,
        "desc": "Listen to customers, from metros to small towns"
      },
      {
        "name": "Budget management",
        "tier": 3,
        "desc": "Plan and track the marketing budget"
      }
    ],
    "road": [
      {
        "stage": 0,
        "title": "Brand strategy basics",
        "why": "What a brand actually is.",
        "query": "brand strategy explained"
      },
      {
        "stage": 0,
        "title": "Positioning statements",
        "why": "Say why you, in one line.",
        "query": "how to write a positioning statement"
      },
      {
        "stage": 0,
        "title": "Consumer research",
        "why": "Know who you're talking to.",
        "query": "consumer research for brand marketing"
      },
      {
        "stage": 1,
        "title": "Brand identity systems",
        "why": "Look and sound the same everywhere.",
        "query": "brand identity design system explained"
      },
      {
        "stage": 1,
        "title": "Planning an integrated campaign",
        "why": "Every channel telling one story.",
        "query": "integrated marketing campaign planning"
      },
      {
        "stage": 1,
        "title": "Writing a creative brief",
        "why": "Better briefs, better work.",
        "query": "how to write a creative brief"
      },
      {
        "stage": 2,
        "title": "Brand tracking",
        "why": "Measure the fuzzy stuff.",
        "query": "brand tracking brand health metrics"
      },
      {
        "stage": 2,
        "title": "Brand architecture",
        "why": "Manage many brands at once.",
        "query": "brand architecture explained"
      },
      {
        "stage": 2,
        "title": "Indian ad campaign breakdowns",
        "why": "Learn from the best Indian work.",
        "query": "best indian ad campaigns case study"
      }
    ]
  },
  {
    "id": "product",
    "slug": "product-marketing-manager",
    "name": "Product Marketing Manager",
    "area": "product marketing",
    "color": "#2a37d4",
    "ease": "Usually after 2–3 yrs",
    "project": "Write a launch plan for a new feature of an app you use every day.",
    "tools": [
      "Notion",
      "Figma",
      "HubSpot",
      "Google Forms",
      "Loom"
    ],
    "skills": [
      {
        "name": "Positioning and messaging",
        "tier": 1,
        "desc": "Explain why the product matters"
      },
      {
        "name": "Go-to-market planning",
        "tier": 1,
        "desc": "Plan launches end to end"
      },
      {
        "name": "Customer research",
        "tier": 1,
        "desc": "Interview users and find patterns"
      },
      {
        "name": "Sales enablement",
        "tier": 2,
        "desc": "Decks and battlecards for the sales team"
      },
      {
        "name": "Competitive intelligence",
        "tier": 2,
        "desc": "Know what competitors are doing"
      },
      {
        "name": "Pricing and packaging",
        "tier": 3,
        "desc": "Decide plans and price points"
      }
    ],
    "road": [
      {
        "stage": 0,
        "title": "What product marketers do",
        "why": "The job, demystified.",
        "query": "what does a product marketing manager do"
      },
      {
        "stage": 0,
        "title": "Positioning fundamentals",
        "why": "The base of every message.",
        "query": "April Dunford positioning"
      },
      {
        "stage": 0,
        "title": "Customer interviews",
        "why": "Hear it from the source.",
        "query": "how to run customer interviews"
      },
      {
        "stage": 1,
        "title": "Go-to-market launch plans",
        "why": "Launch without chaos.",
        "query": "product launch go to market plan"
      },
      {
        "stage": 1,
        "title": "Messaging frameworks",
        "why": "Turn features into value.",
        "query": "product messaging framework"
      },
      {
        "stage": 1,
        "title": "Sales enablement",
        "why": "Help sales win deals.",
        "query": "sales enablement battlecards product marketing"
      },
      {
        "stage": 2,
        "title": "Competitive intelligence",
        "why": "Know the other side.",
        "query": "competitive intelligence product marketing"
      },
      {
        "stage": 2,
        "title": "Pricing and packaging",
        "why": "Charge what you're worth.",
        "query": "SaaS pricing and packaging strategy"
      },
      {
        "stage": 2,
        "title": "Product-led growth",
        "why": "Let the product sell.",
        "query": "product led growth explained"
      }
    ]
  },
  {
    "id": "lifecycle",
    "slug": "lifecycle-crm-manager",
    "name": "Lifecycle & CRM Manager",
    "area": "lifecycle and CRM marketing",
    "color": "#7a3cff",
    "ease": "Good with an internship",
    "project": "Design a five-message welcome series (email or WhatsApp) for a D2C brand.",
    "tools": [
      "MoEngage",
      "CleverTap",
      "WhatsApp Business",
      "Mailchimp",
      "SQL"
    ],
    "skills": [
      {
        "name": "Email and WhatsApp marketing",
        "tier": 1,
        "desc": "Campaigns and automated flows"
      },
      {
        "name": "Segmentation",
        "tier": 1,
        "desc": "Group customers by behaviour"
      },
      {
        "name": "Journey design",
        "tier": 1,
        "desc": "Map messages across the customer's life"
      },
      {
        "name": "Copywriting",
        "tier": 2,
        "desc": "Subject lines and push copy that get opened"
      },
      {
        "name": "SQL",
        "tier": 2,
        "desc": "Build audiences from data yourself"
      },
      {
        "name": "Deliverability",
        "tier": 3,
        "desc": "Land in the inbox, not spam"
      }
    ],
    "road": [
      {
        "stage": 0,
        "title": "Email marketing basics",
        "why": "The channel you own.",
        "query": "email marketing for beginners"
      },
      {
        "stage": 0,
        "title": "Segmentation 101",
        "why": "Right message, right person.",
        "query": "customer segmentation email marketing"
      },
      {
        "stage": 0,
        "title": "WhatsApp marketing for brands",
        "why": "Where Indian customers actually read.",
        "query": "whatsapp marketing for business"
      },
      {
        "stage": 1,
        "title": "Lifecycle journey mapping",
        "why": "See the whole customer story.",
        "query": "customer lifecycle marketing journey mapping"
      },
      {
        "stage": 1,
        "title": "Copy that gets opened",
        "why": "Words that earn the click.",
        "query": "email copywriting tips"
      },
      {
        "stage": 1,
        "title": "SQL for CRM segmentation",
        "why": "Build audiences yourself.",
        "query": "SQL for marketers tutorial"
      },
      {
        "stage": 2,
        "title": "Deliverability",
        "why": "Land in the inbox, not spam.",
        "query": "email deliverability explained"
      },
      {
        "stage": 2,
        "title": "Churn and retention analysis",
        "why": "Spot leavers early.",
        "query": "churn analysis retention marketing"
      },
      {
        "stage": 2,
        "title": "Personalisation at scale",
        "why": "One-to-one, for millions.",
        "query": "personalization marketing at scale"
      }
    ]
  },
  {
    "id": "social",
    "slug": "social-media-manager",
    "name": "Social Media Manager",
    "area": "social media",
    "color": "#0b7a8a",
    "ease": "Great first role",
    "project": "Run an Instagram or YouTube Shorts page for 30 days and write up what worked.",
    "tools": [
      "Instagram",
      "YouTube Shorts",
      "LinkedIn",
      "Meta Business Suite",
      "Canva"
    ],
    "skills": [
      {
        "name": "Platform strategy",
        "tier": 1,
        "desc": "Know what works on Instagram, YouTube and LinkedIn"
      },
      {
        "name": "Short-form video",
        "tier": 1,
        "desc": "Shoot and edit Reels and Shorts"
      },
      {
        "name": "Community management",
        "tier": 1,
        "desc": "Reply, engage and handle trolls calmly"
      },
      {
        "name": "Copywriting",
        "tier": 2,
        "desc": "Captions with personality"
      },
      {
        "name": "Paid social",
        "tier": 2,
        "desc": "Boost what's already working"
      },
      {
        "name": "Social listening",
        "tier": 3,
        "desc": "Track what people say about the brand"
      }
    ],
    "road": [
      {
        "stage": 0,
        "title": "Social media strategy basics",
        "why": "Know why you post.",
        "query": "social media marketing strategy for beginners"
      },
      {
        "stage": 0,
        "title": "Instagram Reels playbook",
        "why": "What works on Reels right now.",
        "query": "instagram reels strategy for brands"
      },
      {
        "stage": 0,
        "title": "Content calendars",
        "why": "Stay consistent without burning out.",
        "query": "social media content calendar tutorial"
      },
      {
        "stage": 1,
        "title": "Edit Reels on your phone",
        "why": "Make it look native.",
        "query": "how to edit instagram reels on phone"
      },
      {
        "stage": 1,
        "title": "Hooks for Reels and Shorts",
        "why": "Win the first two seconds.",
        "query": "how to write hooks for short form video"
      },
      {
        "stage": 1,
        "title": "Community management",
        "why": "Replies are content too.",
        "query": "community management social media tips"
      },
      {
        "stage": 2,
        "title": "Creator partnerships",
        "why": "Borrow trust and reach.",
        "query": "influencer marketing strategy india"
      },
      {
        "stage": 2,
        "title": "Social listening",
        "why": "Hear what people really say.",
        "query": "social listening tutorial"
      },
      {
        "stage": 2,
        "title": "Paid social amplification",
        "why": "Put money behind what works.",
        "query": "boost instagram post vs ads manager"
      }
    ]
  },
  {
    "id": "analyst",
    "slug": "marketing-analyst",
    "name": "Marketing Analyst",
    "area": "marketing analytics",
    "color": "#24222f",
    "ease": "Good with an internship",
    "project": "Build a Looker Studio dashboard from a public Indian dataset and explain three insights.",
    "tools": [
      "Excel",
      "Google Sheets",
      "SQL",
      "Looker Studio",
      "Power BI"
    ],
    "skills": [
      {
        "name": "SQL",
        "tier": 1,
        "desc": "Query data without waiting on anyone"
      },
      {
        "name": "Spreadsheets",
        "tier": 1,
        "desc": "Excel and Google Sheets: pivots and lookups"
      },
      {
        "name": "Dashboards",
        "tier": 1,
        "desc": "Looker Studio or Power BI reports"
      },
      {
        "name": "Statistics",
        "tier": 2,
        "desc": "Know when a result is real"
      },
      {
        "name": "Attribution",
        "tier": 2,
        "desc": "Give credit to the right channels"
      },
      {
        "name": "Python",
        "tier": 3,
        "desc": "Automate analysis"
      }
    ],
    "road": [
      {
        "stage": 0,
        "title": "Sheets and Excel for marketers",
        "why": "Your first analysis tool.",
        "query": "excel for marketing analysis"
      },
      {
        "stage": 0,
        "title": "SQL basics",
        "why": "Talk to the database.",
        "query": "SQL tutorial for beginners"
      },
      {
        "stage": 0,
        "title": "GA4 reporting",
        "why": "Where web data lives.",
        "query": "GA4 reports tutorial"
      },
      {
        "stage": 1,
        "title": "Dashboards in Looker Studio",
        "why": "Make data easy to read.",
        "query": "Looker Studio tutorial"
      },
      {
        "stage": 1,
        "title": "Statistics for A/B tests",
        "why": "Know when a win is real.",
        "query": "statistics for AB testing explained"
      },
      {
        "stage": 1,
        "title": "Marketing attribution",
        "why": "Credit where it's due.",
        "query": "marketing attribution explained"
      },
      {
        "stage": 2,
        "title": "Marketing mix modelling",
        "why": "See the big picture of spend.",
        "query": "marketing mix modeling explained"
      },
      {
        "stage": 2,
        "title": "Python for marketing analytics",
        "why": "Go beyond spreadsheets.",
        "query": "python for marketing analytics"
      },
      {
        "stage": 2,
        "title": "Incrementality testing",
        "why": "Prove cause, not correlation.",
        "query": "incrementality testing marketing"
      }
    ]
  },
  {
    "id": "community",
    "slug": "community-manager",
    "name": "Community Manager",
    "area": "community management",
    "color": "#a3401c",
    "ease": "Great first role",
    "project": "Start a WhatsApp or Discord group around a niche you love and run one online event.",
    "tools": [
      "WhatsApp Communities",
      "Discord",
      "Telegram",
      "Luma",
      "Notion"
    ],
    "skills": [
      {
        "name": "Community strategy",
        "tier": 1,
        "desc": "Why the community exists and who it's for"
      },
      {
        "name": "Events and programming",
        "tier": 1,
        "desc": "Online sessions and city meetups"
      },
      {
        "name": "Moderation",
        "tier": 1,
        "desc": "Keep it safe, kind and useful"
      },
      {
        "name": "Content creation",
        "tier": 2,
        "desc": "Posts that start conversations"
      },
      {
        "name": "Partnerships",
        "tier": 2,
        "desc": "Grow with creators and colleges"
      },
      {
        "name": "Community analytics",
        "tier": 3,
        "desc": "Measure engagement and value"
      }
    ],
    "road": [
      {
        "stage": 0,
        "title": "What community management is",
        "why": "The role, explained.",
        "query": "what is community management"
      },
      {
        "stage": 0,
        "title": "Choosing a platform",
        "why": "WhatsApp, Discord or Telegram?",
        "query": "discord vs whatsapp community for brands"
      },
      {
        "stage": 0,
        "title": "Moderation and guidelines",
        "why": "Keep it kind and useful.",
        "query": "community guidelines moderation best practices"
      },
      {
        "stage": 1,
        "title": "Running events",
        "why": "Online and in real life.",
        "query": "how to run community events"
      },
      {
        "stage": 1,
        "title": "Engagement rituals",
        "why": "Give people a reason to return.",
        "query": "community engagement ideas"
      },
      {
        "stage": 1,
        "title": "Ambassador programmes",
        "why": "Let members lead.",
        "query": "campus ambassador program"
      },
      {
        "stage": 2,
        "title": "Measuring community ROI",
        "why": "Show the business value.",
        "query": "community ROI metrics"
      },
      {
        "stage": 2,
        "title": "Community-led growth",
        "why": "Members as your growth engine.",
        "query": "community led growth explained"
      },
      {
        "stage": 2,
        "title": "Scaling with partners",
        "why": "Grow faster together.",
        "query": "community partnerships strategy"
      }
    ]
  }
];

export const roleBySlug = (slug: string) => ROLES.find((r) => r.slug === slug);

/** "a Growth Marketer", "an SEO Specialist". */
export const withArticle = (name: string) => (/^([AEIOU]|SEO)/.test(name) ? "an " : "a ") + name;
