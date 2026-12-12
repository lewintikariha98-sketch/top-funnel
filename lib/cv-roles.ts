// Generated from the ROLES data in public/site.html (keep in step with it by hand).
// Only the fields the CV pages need: the fresher CV, skills and tools.

export type CvRole = {
  id: string;
  name: string;
  area: string;
  color: string;
  entry: string;
  skills: string[];
  tools: string[];
  internship: { title: string; company: string; dates: string; bullets: string[] };
  project: { title: string; detail: string };
  starterProject: string;
};

export const CV_ROLES: CvRole[] = [
  {
    "id": "growth",
    "name": "Growth Marketer",
    "area": "growth marketing",
    "color": "#3b4cff",
    "entry": "Good with an internship",
    "skills": [
      "Experimentation and A/B testing",
      "Funnel analytics",
      "SQL",
      "Lifecycle marketing",
      "Paid acquisition",
      "Product sense"
    ],
    "tools": [
      "GA4",
      "Mixpanel",
      "MoEngage",
      "Google Sheets",
      "Looker Studio"
    ],
    "internship": {
      "title": "Growth Marketing Intern",
      "company": "Kulfi Commerce",
      "dates": "May – Jul 2025",
      "bullets": [
        "Ran 6 A/B tests on signup emails; the best lifted open rate 18%",
        "Built a weekly funnel report in Google Sheets"
      ]
    },
    "project": {
      "title": "Signup flow teardown",
      "detail": "Audited 3 Indian fintech apps' onboarding and proposed 9 tests"
    },
    "starterProject": "Audit an Indian app's signup flow and suggest three A/B tests in a one-page doc."
  },
  {
    "id": "performance",
    "name": "Performance Marketer",
    "area": "performance marketing",
    "color": "#0f9b6c",
    "entry": "Good with an internship",
    "skills": [
      "Google Ads",
      "Meta Ads",
      "Creative testing",
      "Attribution",
      "Landing page optimisation",
      "Scripts and automation"
    ],
    "tools": [
      "Google Ads",
      "Meta Ads Manager",
      "GA4",
      "Looker Studio",
      "Google Sheets"
    ],
    "internship": {
      "title": "Digital Marketing Intern",
      "company": "Paisa Pal",
      "dates": "Jan – Apr 2025",
      "bullets": [
        "Managed ₹2 lakh of Meta Ads budget with a mentor",
        "Cut cost per lead 21% by testing 12 creatives"
      ]
    },
    "project": {
      "title": "Local ad test",
      "detail": "Ran ₹1,000 of Instagram ads for a Pune café; 46 table bookings"
    },
    "starterProject": "Run a ₹1,000 Instagram ad for a local shop and report clicks, cost per click and leads."
  },
  {
    "id": "seo",
    "name": "SEO Specialist",
    "area": "SEO",
    "color": "#c79a00",
    "entry": "Great first role",
    "skills": [
      "Keyword research",
      "Technical SEO",
      "On-page optimisation",
      "Content strategy",
      "Link building",
      "Python for SEO"
    ],
    "tools": [
      "Google Search Console",
      "Ahrefs",
      "Semrush",
      "Screaming Frog",
      "GA4"
    ],
    "internship": {
      "title": "SEO Intern",
      "company": "Monsoon Media",
      "dates": "Jun – Aug 2025",
      "bullets": [
        "Rewrote meta titles on 300 pages",
        "Researched 500 keywords for a Hindi content hub"
      ]
    },
    "project": {
      "title": "Site audit",
      "detail": "Audited a Jaipur hotel's website and doubled its indexed pages"
    },
    "starterProject": "Audit a local business website with free tools and write up the five fixes that matter most."
  },
  {
    "id": "content",
    "name": "Content Marketer",
    "area": "content marketing",
    "color": "#ff6f9f",
    "entry": "Great first role",
    "skills": [
      "Writing and editing",
      "Content strategy",
      "Distribution",
      "SEO writing",
      "Video scripting",
      "Content analytics"
    ],
    "tools": [
      "Notion",
      "WordPress",
      "Canva",
      "Substack",
      "ChatGPT"
    ],
    "internship": {
      "title": "Content Intern",
      "company": "Tiffin Box",
      "dates": "May – Jul 2025",
      "bullets": [
        "Wrote 24 blog posts and 3 newsletters",
        "Turned blogs into 40 Instagram carousels"
      ]
    },
    "project": {
      "title": "Marketing newsletter",
      "detail": "Weekly Substack on Indian D2C brands, 1,200 subscribers"
    },
    "starterProject": "Start a six-post LinkedIn or Substack series breaking down Indian ads you love."
  },
  {
    "id": "brand",
    "name": "Brand Manager",
    "area": "brand management",
    "color": "#e0662f",
    "entry": "Usually after 2–3 yrs",
    "skills": [
      "Positioning",
      "Brand strategy",
      "Campaign planning",
      "Creative direction",
      "Consumer research",
      "Budget management"
    ],
    "tools": [
      "Canva",
      "Figma",
      "Google Trends",
      "Google Forms",
      "Trello"
    ],
    "internship": {
      "title": "Brand Marketing Intern",
      "company": "Saffron Studio",
      "dates": "Jan – Mar 2025",
      "bullets": [
        "Helped plan a Diwali campaign across 5 cities",
        "Ran a 400-person survey on brand perception"
      ]
    },
    "project": {
      "title": "Rebrand concept",
      "detail": "Positioning and moodboard for a family-run sweet shop"
    },
    "starterProject": "Write a positioning statement and moodboard for a local brand you love."
  },
  {
    "id": "product",
    "name": "Product Marketing Manager",
    "area": "product marketing",
    "color": "#2a37d4",
    "entry": "Usually after 2–3 yrs",
    "skills": [
      "Positioning and messaging",
      "Go-to-market planning",
      "Customer research",
      "Sales enablement",
      "Competitive intelligence",
      "Pricing and packaging"
    ],
    "tools": [
      "Notion",
      "Figma",
      "HubSpot",
      "Google Forms",
      "Loom"
    ],
    "internship": {
      "title": "Product Marketing Intern",
      "company": "Kiraana Cloud",
      "dates": "Jun – Aug 2025",
      "bullets": [
        "Interviewed 25 kirana owners for a feature launch",
        "Wrote the launch FAQ and in-app copy"
      ]
    },
    "project": {
      "title": "Launch plan",
      "detail": "Go-to-market plan for a UPI feature, shared on LinkedIn"
    },
    "starterProject": "Write a launch plan for a new feature of an app you use every day."
  },
  {
    "id": "lifecycle",
    "name": "Lifecycle & CRM Manager",
    "area": "lifecycle and CRM marketing",
    "color": "#7a3cff",
    "entry": "Good with an internship",
    "skills": [
      "Email and WhatsApp marketing",
      "Segmentation",
      "Journey design",
      "Copywriting",
      "SQL",
      "Deliverability"
    ],
    "tools": [
      "MoEngage",
      "CleverTap",
      "WhatsApp Business",
      "Mailchimp",
      "SQL"
    ],
    "internship": {
      "title": "CRM Intern",
      "company": "Bharat Bazaar",
      "dates": "Jan – Apr 2025",
      "bullets": [
        "Built 3 WhatsApp and email flows",
        "Segmented 2 lakh users by purchase behaviour"
      ]
    },
    "project": {
      "title": "Welcome series",
      "detail": "Five-email welcome series for a D2C skincare brand"
    },
    "starterProject": "Design a five-message welcome series (email or WhatsApp) for a D2C brand."
  },
  {
    "id": "social",
    "name": "Social Media Manager",
    "area": "social media",
    "color": "#0b7a8a",
    "entry": "Great first role",
    "skills": [
      "Platform strategy",
      "Short-form video",
      "Community management",
      "Copywriting",
      "Paid social",
      "Social listening"
    ],
    "tools": [
      "Instagram",
      "YouTube Shorts",
      "LinkedIn",
      "Meta Business Suite",
      "Canva"
    ],
    "internship": {
      "title": "Social Media Intern",
      "company": "Rangoli Beauty",
      "dates": "May – Jul 2025",
      "bullets": [
        "Edited 30 Reels; the best reached 4 lakh views",
        "Handled daily comments and DMs"
      ]
    },
    "project": {
      "title": "Creator page",
      "detail": "Grew a food Reels page to 12k followers in 3 months"
    },
    "starterProject": "Run an Instagram or YouTube Shorts page for 30 days and write up what worked."
  },
  {
    "id": "analyst",
    "name": "Marketing Analyst",
    "area": "marketing analytics",
    "color": "#24222f",
    "entry": "Good with an internship",
    "skills": [
      "SQL",
      "Spreadsheets",
      "Dashboards",
      "Statistics",
      "Attribution",
      "Python"
    ],
    "tools": [
      "Excel",
      "Google Sheets",
      "SQL",
      "Looker Studio",
      "Power BI"
    ],
    "internship": {
      "title": "Marketing Analytics Intern",
      "company": "Masala Mobility",
      "dates": "Jun – Aug 2025",
      "bullets": [
        "Wrote SQL to track campaign signups",
        "Built a Looker Studio dashboard used weekly"
      ]
    },
    "project": {
      "title": "Public data dashboard",
      "detail": "Dashboard on India's UPI growth with 3 written insights"
    },
    "starterProject": "Build a Looker Studio dashboard from a public Indian dataset and explain three insights."
  },
  {
    "id": "community",
    "name": "Community Manager",
    "area": "community management",
    "color": "#a3401c",
    "entry": "Great first role",
    "skills": [
      "Community strategy",
      "Events and programming",
      "Moderation",
      "Content creation",
      "Partnerships",
      "Community analytics"
    ],
    "tools": [
      "WhatsApp Communities",
      "Discord",
      "Telegram",
      "Luma",
      "Notion"
    ],
    "internship": {
      "title": "Community Intern",
      "company": "Chai Circle",
      "dates": "Jan – Mar 2025",
      "bullets": [
        "Ran 6 online sessions with 300+ attendees",
        "Moderated a 5k-member Discord"
      ]
    },
    "project": {
      "title": "College community",
      "detail": "Started a 600-member marketing club at college"
    },
    "starterProject": "Start a WhatsApp or Discord group around a niche you love and run one online event."
  }
];
