// Free browser-only marketing tools. Each one gets its own page at /tools/<slug>.

export type ToolCategory = "Ads and analytics" | "SEO and content" | "Social and email" | "Planning";

export type Tool = {
  slug: string;
  name: string;
  /** Card text on the index, one short line. */
  short: string;
  /** Meta description and page intro. */
  description: string;
  category: ToolCategory;
  steps: string[];
  faq: { q: string; a: string }[];
};

export const TOOL_CATEGORIES: ToolCategory[] = ["Ads and analytics", "SEO and content", "Social and email", "Planning"];

export const TOOLS: Tool[] = [
  {
    slug: "utm-builder",
    name: "UTM link builder",
    short: "Tag campaign links so you can see where visits came from in Google Analytics.",
    description: "Free UTM builder. Add source, medium, campaign, term and content to any link, with presets for Instagram, email and paid social, plus checks for spaces and capitals.",
    category: "Ads and analytics",
    steps: [
      "Paste the page you want people to land on, including https://.",
      "Pick a preset or type a source, medium and campaign name.",
      "Fix any warnings, such as capitals or spaces, so your reports stay tidy.",
      "Copy the finished link and use it in your post, ad or email.",
    ],
    faq: [
      { q: "What are UTM parameters?", a: "They are tags added to the end of a link, like utm_source and utm_campaign. Analytics tools such as Google Analytics read them to tell you which post, ad or email sent each visit." },
      { q: "Which UTM fields are required?", a: "Source, medium and campaign are the ones you should always fill in. Term and content are optional and are mostly used for paid search keywords and for telling two ads or links apart." },
      { q: "Why should UTM values be lowercase?", a: "Google Analytics treats values as case sensitive, so Instagram and instagram show up as two different sources. Sticking to lowercase keeps your reports clean." },
    ],
  },
  {
    slug: "ad-metrics-calculator",
    name: "Ad metrics calculator",
    short: "Work out CTR, CPC, CPM, conversion rate, CPA and ROAS from your campaign numbers.",
    description: "Free ad metrics calculator for CTR, CPC, CPM, CVR, CPA and ROAS. Enter spend, impressions, clicks, conversions and revenue in rupees or dollars and see every formula.",
    category: "Ads and analytics",
    steps: [
      "Enter the numbers you have from your ads dashboard. You do not need all of them.",
      "Switch between ₹ and $ if your account reports in dollars.",
      "Read each metric along with the formula used to get it.",
      "Metrics that need a missing number stay blank instead of showing a wrong answer.",
    ],
    faq: [
      { q: "What is the difference between CPC and CPM?", a: "CPC is cost per click: spend divided by clicks. CPM is cost per thousand impressions: spend divided by impressions, multiplied by 1,000." },
      { q: "How is ROAS calculated?", a: "ROAS, or return on ad spend, is revenue from ads divided by ad spend. A ROAS of 3 means you earned ₹3 in revenue for every ₹1 spent." },
      { q: "Is a high CTR always good?", a: "Not by itself. CTR shows that people clicked, but if they do not convert on the landing page, the campaign can still lose money. Look at CTR together with conversion rate and CPA." },
    ],
  },
  {
    slug: "roas-break-even",
    name: "Break-even ROAS calculator",
    short: "Find the lowest ROAS and highest cost per sale you can afford before ads lose money.",
    description: "Free break-even ROAS calculator. Enter selling price, product cost and fees to see the minimum ROAS and maximum CPA before your ads stop making a profit.",
    category: "Ads and analytics",
    steps: [
      "Enter the selling price of one order.",
      "Enter what the product costs you, plus shipping or other fixed costs per order.",
      "Add payment gateway, marketplace or other fees as a percentage of price.",
      "Read the break-even ROAS and maximum CPA. Anything better than these is profit.",
    ],
    faq: [
      { q: "What is break-even ROAS?", a: "It is the return on ad spend at which ad costs exactly use up your profit margin. Below it you lose money on each sale; above it you make money." },
      { q: "How is break-even ROAS calculated?", a: "Divide the selling price by the profit per order before ad costs. For example, if you sell at ₹1,000 and keep ₹400 after product cost and fees, break-even ROAS is 1,000 ÷ 400 = 2.5." },
      { q: "Does this include repeat purchases?", a: "No. This calculator looks at one order. If customers usually buy again, a business may accept a lower ROAS on the first order, but that is a separate decision based on its own data." },
    ],
  },
  {
    slug: "serp-preview",
    name: "Google search snippet preview",
    short: "See how your title and meta description might look on Google, with length checks.",
    description: "Free SERP preview tool. Check how a page title and meta description may appear in Google search, with character counts and approximate pixel width.",
    category: "SEO and content",
    steps: [
      "Type the page title you plan to use.",
      "Add the meta description and the page URL.",
      "Watch the preview and the pixel bars. Text past the limit may be cut off with an ellipsis.",
      "Move the most important words to the start so they show even if Google trims the rest.",
    ],
    faq: [
      { q: "How long should a title tag be?", a: "Google cuts titles by pixel width, not characters. Around 580 pixels on desktop is a common guide, which is often about 50 to 60 characters, depending on the letters used." },
      { q: "Will Google always show my meta description?", a: "No. Google often rewrites the snippet using text from the page if it thinks that matches the search better. A clear, accurate description still gives it a good option." },
      { q: "Is this preview exact?", a: "No. It is an approximation using Arial at Google's typical sizes. Google changes its layout often and differs between mobile and desktop, so treat the limits as a guide." },
    ],
  },
  {
    slug: "social-post-checker",
    name: "Social post length checker",
    short: "Check your post against X, LinkedIn, Instagram, YouTube and Threads limits.",
    description: "Free social media character counter. Check a post against the limits for X, LinkedIn, Instagram, YouTube titles and Threads, count hashtags and preview roughly where see more cuts in.",
    category: "Social and email",
    steps: [
      "Paste or write your post.",
      "Check each platform's bar. Red means the post is over the limit.",
      "Look at the hashtag count, especially for Instagram.",
      "Check the see more preview so your hook sits in the first lines people read.",
    ],
    faq: [
      { q: "What is the character limit on X?", a: "Standard X accounts can post up to 280 characters. Paid accounts can post longer, but most people still read the first 280." },
      { q: "How many hashtags can I use on Instagram?", a: "Instagram allows up to 30 hashtags on a post. Using fewer, more relevant ones is usually easier to read." },
      { q: "Where does see more appear?", a: "It depends on the app, the device and screen size. On LinkedIn and Instagram it usually appears after the first two or three lines, which is why this tool marks the cut-off as approximate." },
    ],
  },
  {
    slug: "ab-test-significance",
    name: "A/B test significance calculator",
    short: "See if version B really beat version A, and how many visitors a test needs.",
    description: "Free A/B test calculator. Compare conversion rates, uplift and p-value with a two-proportion z-test, plus a sample size estimator at 95% confidence and 80% power.",
    category: "Ads and analytics",
    steps: [
      "Enter visitors and conversions for version A and version B.",
      "Read the conversion rates, the uplift and the p-value.",
      "Use the verdict to decide if the difference is likely to be real at 95% confidence.",
      "Planning a new test? Use the sample size section before you start.",
    ],
    faq: [
      { q: "What does statistically significant mean?", a: "It means the difference you saw would be unlikely if the two versions actually performed the same. At 95% confidence, the p-value needs to be below 0.05." },
      { q: "Can I stop the test as soon as it is significant?", a: "It is better not to. Checking again and again and stopping at the first significant result raises the chance of a false win. Decide your sample size first and run the test until you reach it." },
      { q: "What is minimum detectable effect?", a: "It is the smallest relative change you want the test to be able to spot. Smaller effects need many more visitors to detect reliably." },
    ],
  },
  {
    slug: "email-subject-tester",
    name: "Email subject line checker",
    short: "Preview how a subject and preheader look on mobile and spot common issues.",
    description: "Free email subject line checker. See length, a mobile inbox preview, and tips on spam trigger words, capitals, emoji and exclamation marks.",
    category: "Social and email",
    steps: [
      "Write your subject line and the preheader text that follows it.",
      "Check the mobile preview to see what fits before it is cut off.",
      "Read the tips and change anything that does not fit your brand.",
      "Send yourself a test email to see how it looks in your own inbox.",
    ],
    faq: [
      { q: "What is a preheader?", a: "It is the short line of text shown after or below the subject in many inboxes. If you do not set one, the inbox often shows the first text in the email instead." },
      { q: "How long should an email subject line be?", a: "There is no single right length, but many phones show only around 30 to 45 characters. Putting the key words first means the message lands even when it is cut short." },
      { q: "Do spam words always send email to spam?", a: "No. Modern spam filters look at many signals, such as sender reputation and how people engage with your emails. Words like free or urgent are worth using with care, not banned." },
    ],
  },
  {
    slug: "hashtag-and-caption-formatter",
    name: "Caption and hashtag formatter",
    short: "Clean up line breaks, remove duplicate hashtags and move them to the end.",
    description: "Free caption formatter. Tidy line breaks, remove duplicate hashtags, move hashtags to the end of your caption and count them before you post.",
    category: "Social and email",
    steps: [
      "Paste your draft caption with hashtags anywhere in the text.",
      "Choose how to handle hashtags and blank lines.",
      "Check the cleaned caption and the hashtag count.",
      "Copy it and paste it straight into the app.",
    ],
    faq: [
      { q: "Should hashtags go in the caption or at the end?", a: "Both work. Many creators put them at the end, or in a block after a few line breaks, so the caption itself stays easy to read." },
      { q: "Why do my line breaks disappear on Instagram?", a: "Extra spaces at the end of lines and several blank lines in a row can be collapsed by some apps. Cleaning trailing spaces and keeping single blank lines helps the spacing survive." },
      { q: "Are duplicate hashtags a problem?", a: "Repeating a hashtag adds nothing and uses up your hashtag count. Removing duplicates keeps the caption tidy." },
    ],
  },
  {
    slug: "funnel-calculator",
    name: "Marketing funnel calculator",
    short: "Go from visitors to leads to customers, or work back from a revenue goal.",
    description: "Free marketing funnel calculator. See leads, customers and revenue from your traffic and conversion rates, or work backwards from a revenue goal to the traffic you need.",
    category: "Planning",
    steps: [
      "Pick forward to see results from traffic, or backward to plan from a goal.",
      "Enter your conversion rates for visitor to lead and lead to customer.",
      "Add average order value so revenue can be worked out.",
      "Change one number at a time to see which step moves the result most.",
    ],
    faq: [
      { q: "What is a marketing funnel?", a: "It is a simple model of the steps people take before they buy, such as visiting your site, becoming a lead, and then becoming a customer. Each step loses some people." },
      { q: "What is average order value?", a: "Average order value, or AOV, is total revenue divided by the number of orders. It tells you how much one customer is worth on a typical purchase." },
      { q: "Where do I get my conversion rates?", a: "Use your own analytics and CRM data where you can. If you are planning something new, use rough guesses and update them once real data comes in." },
    ],
  },
  {
    slug: "campaign-brief-generator",
    name: "Campaign brief generator",
    short: "Fill a short form and get a neat one-page campaign brief to copy or print.",
    description: "Free campaign brief template and generator. Add product, audience, goal, budget, channels, timeline and KPI to get a clean one-page brief you can copy or print.",
    category: "Planning",
    steps: [
      "Fill in the product, audience and the one goal that matters most.",
      "Add budget, channels, timeline and the KPI you will judge success by.",
      "Read the brief and tighten any line that feels vague.",
      "Copy it into a doc or print it as a PDF to share with your team or interviewer.",
    ],
    faq: [
      { q: "What is a campaign brief?", a: "It is a short document that sets out what a campaign is for, who it targets, where it runs, what it costs and how success will be measured, so everyone works from the same plan." },
      { q: "Can I use this for an interview assignment?", a: "Yes. Many marketing interviews ask for a short campaign plan. Using a clear brief structure shows you can think through goal, audience, budget and measurement." },
      { q: "Is my brief saved anywhere?", a: "No. Everything stays in your browser and nothing is sent or stored. Copy or print the brief before you close the page." },
    ],
  },
];

export const toolBySlug = (slug: string) => TOOLS.find((t) => t.slug === slug);
export const toolPath = (slug: string) => `/tools/${slug}`;
