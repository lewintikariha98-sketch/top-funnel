export type JobSource = {
  key: string; // stored in jobs.source, e.g. "greenhouse:groww"
  kind: "greenhouse" | "lever" | "ashby" | "smartrecruiters" | "himalayas" | "remoteok" | "wwr" | "jobicy";
  slug: string;
  company: string;
  max?: number; // most jobs to keep from this source
};
const src = (kind: JobSource["kind"], slug: string, company: string, max?: number): JobSource => ({ key: `${kind}:${slug}`, kind, slug, company, max });

/**
 * Public job boards companies publish for anyone to read and link to (checked live on 13 Dec 2026).
 * Many Indian companies use other hiring systems (Workday, Darwinbox, Keka) with no public feed, so they aren't here.
 */
export const JOB_SOURCES: JobSource[] = [
  // Indian companies, and global companies hiring in India
  src("smartrecruiters", "Swiggy", "Swiggy"),
  src("smartrecruiters", "Freshworks", "Freshworks"),
  src("smartrecruiters", "Ixigo", "ixigo"),
  src("lever", "paytm", "Paytm"),
  src("lever", "meesho", "Meesho"),
  src("lever", "hevodata", "Hevo Data"),
  src("lever", "zeta", "Zeta"),
  src("lever", "cred", "CRED"),
  src("lever", "mindtickle", "Mindtickle"),
  src("lever", "fampay", "FamPay"),
  src("lever", "nium", "Nium"),
  src("greenhouse", "groww", "Groww"),
  src("greenhouse", "inmobi", "InMobi"),
  src("greenhouse", "razorpaysoftwareprivatelimited", "Razorpay"),
  src("greenhouse", "glance", "Glance"),
  src("greenhouse", "hackerrank", "HackerRank"),
  src("greenhouse", "highradius", "HighRadius"),
  src("greenhouse", "truecaller", "Truecaller"),
  src("greenhouse", "druva", "Druva"),
  src("greenhouse", "mongodb", "MongoDB"),
  src("greenhouse", "elastic", "Elastic"),
  src("greenhouse", "datadog", "Datadog"),
  src("greenhouse", "jfrog", "JFrog"),
  src("greenhouse", "gitlab", "GitLab"),
  src("greenhouse", "stripe", "Stripe"),
  src("greenhouse", "airbnb", "Airbnb"),
  src("ashby", "spotdraft", "SpotDraft"),
  src("ashby", "bureau", "Bureau"),
  src("ashby", "atlan", "Atlan"),
  src("ashby", "headout", "Headout"),
  // Indian startups and scale-ups (added 19 Dec 2026, each checked for a current India marketing role)
  src("smartrecruiters", "PHONEPELIMITED", "PhonePe", 15),
  src("smartrecruiters", "lokal", "Lokal", 10),
  src("lever", "Sprinto", "Sprinto", 10),
  src("lever", "drivetrain", "Drivetrain", 10),
  src("lever", "gushwork", "Gushwork", 10),
  src("greenhouse", "emergentlabsinc", "Emergent", 10),
  src("ashby", "sarvam", "Sarvam AI", 10),
  src("ashby", "atlys", "Atlys", 10),
  src("ashby", "glomo", "Glomopay", 10),
  src("ashby", "Meraki-Labs", "Meraki Labs", 10),
  src("ashby", "cynlr", "CynLr", 10),
  src("ashby", "reo-dev", "Reo.Dev", 10),
  src("ashby", "coram-ai", "Coram AI", 10),
  src("ashby", "imagineart", "ImagineArt", 10),
  // Global companies with marketing roles in their India offices
  src("smartrecruiters", "RedBull", "Red Bull", 10),
  src("smartrecruiters", "Experian", "Experian", 10),
  src("smartrecruiters", "AccorHotel", "Accor", 10),
  src("greenhouse", "databricks", "Databricks", 10),
  src("greenhouse", "anaplan", "Anaplan", 10),
  src("greenhouse", "zenoti", "Zenoti", 10),
  src("greenhouse", "tide", "Tide", 10),
  src("greenhouse", "ethoslife", "Ethos", 10),
  src("greenhouse", "freshprints", "Fresh Prints", 10),
  src("greenhouse", "winhomeinspection", "WIN Home Inspection", 10),
  src("lever", "kobie", "Kobie Marketing", 10),
  src("lever", "findem", "Findem", 10),
  src("ashby", "snowflake", "Snowflake", 10),
  src("ashby", "ElevenLabs", "ElevenLabs", 10),
  src("ashby", "singular", "Singular", 10),
  src("ashby", "riveron", "Riveron", 10),
  // Agencies: the in-house teams that run campaigns for big brands
  src("greenhouse", "wppmedia", "WPP Media", 15),
  src("greenhouse", "wppproduction", "WPP Production", 10),
  src("greenhouse", "oliverseapac", "OLIVER", 15),
  // Remote-first companies that hire worldwide or across APAC, usually paying in dollars
  src("greenhouse", "canonical", "Canonical"),
  src("greenhouse", "okx", "OKX"),
  src("ashby", "oyster", "Oyster"),
  src("ashby", "zapier", "Zapier"),
  src("ashby", "supabase", "Supabase"),
  src("lever", "metabase", "Metabase"),
  // Remote job boards. Their terms ask for a credit and a link back, which the job page shows.
  // Remote job boards are off: their listings were mostly staffing agencies, gig platforms and
  // region-locked roles, and they can't be checked against the employer. Only company career sites are used.
];

/** Boards whose jobs we show with a credit, and keep out of Google's job search as their terms ask. */
export const BOARD_NAMES: Record<string, { name: string; home: string }> = {
  himalayas: { name: "Himalayas", home: "https://himalayas.app" },
  wwr: { name: "We Work Remotely", home: "https://weworkremotely.com" },
  remoteok: { name: "Remote OK", home: "https://remoteok.com" },
  jobicy: { name: "Jobicy", home: "https://jobicy.com" },
};
export const boardOf = (source?: string | null) => (source ? BOARD_NAMES[source.split(":")[0]] ?? null : null);

export type Feed = { url: string; source: string; kind: "case" | "news"; tag?: string; match?: RegExp; skip?: RegExp; max?: number };

const CAMPAIGN = /\b(campaigns?|case study|film|ads?|rebrand\w*|ropes in|collab\w*|influencers?|unveils|activation|festive|diwali|christmas|ipl|mascot|jingle|how .{3,40} (built|grew|won|made))\b/i;
const MARKETING = /\b(marketing|marketer|brand|advertis|campaign|d2c|consumer|customer|growth|influencer|creator|social media|seo|content)\b/i;

/**
 * RSS feeds whose sites don't forbid this kind of use. Only the headline, link, date and a short excerpt are kept; the
 * card links to the original. Left out on purpose: BestMediaInfo, ET BrandEquity, Storyboard18, afaqs and MediaNama,
 * whose terms or robots.txt rule out commercial reuse of their feeds.
 */
export const FEEDS: Feed[] = [
  { url: "https://www.socialsamosa.com/rss", source: "Social Samosa", kind: "case", tag: "Campaign", match: CAMPAIGN, max: 12 },
  { url: "https://www.socialsamosa.com/rss", source: "Social Samosa", kind: "news", tag: "Industry", skip: CAMPAIGN, max: 12 },
  { url: "https://www.thinkwithgoogle.com/rss.xml", source: "Think with Google", kind: "case", tag: "Insights", max: 8 },
  { url: "https://inc42.com/feed", source: "Inc42", kind: "news", tag: "Startups", match: MARKETING, max: 6 },
  { url: "https://yourstory.com/feed", source: "YourStory", kind: "news", tag: "Startups", match: MARKETING, max: 6 },
  { url: "https://www.socialmediatoday.com/feeds/news/", source: "Social Media Today", kind: "news", tag: "Social", max: 6 },
  { url: "https://blog.hubspot.com/marketing/rss.xml", source: "HubSpot", kind: "news", tag: "Learn", max: 4 },
  { url: "https://sproutsocial.com/insights/feed/", source: "Sprout Social", kind: "news", tag: "Learn", max: 4 },
  { url: "https://buffer.com/resources/rss/", source: "Buffer", kind: "news", tag: "Learn", max: 4 },
];
