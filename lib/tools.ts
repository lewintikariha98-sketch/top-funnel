// Free browser-only marketing tools. Each one gets its own page at /tools/<slug>.

export type ToolCategory = "Ads and analytics" | "SEO and content" | "Social and email" | "Planning" | "Pricing and research";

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

export const TOOL_CATEGORIES: ToolCategory[] = ["Ads and analytics", "SEO and content", "Social and email", "Planning", "Pricing and research"];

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
  {
    slug: "cac-ltv-calculator",
    name: "CAC and LTV calculator",
    short: "Work out what a customer costs to win, what they are worth, and how fast you earn it back.",
    description: "Free CAC and LTV calculator. Enter marketing and sales spend, new customers, order value, orders per year and gross margin to get CAC, lifetime value, LTV to CAC ratio and payback period.",
    category: "Ads and analytics",
    steps: [
      "Add what you spent on marketing and sales in a period, and how many new customers you won in that same period.",
      "Enter the average order value and how many times a customer buys in a year.",
      "Add your gross margin and how many years a typical customer stays with you.",
      "Read CAC, LTV, the LTV to CAC ratio and the payback period, then try different numbers to see what moves them most.",
    ],
    faq: [
      { q: "What is CAC?", a: "Customer acquisition cost is what you spend to win one new customer. It is total marketing and sales spend in a period divided by the number of new customers won in that period." },
      { q: "Why does this LTV use gross margin and not revenue?", a: "Revenue includes the cost of making or delivering what you sell. Using gross margin shows the profit a customer brings in before marketing, which is the fair thing to compare against what you paid to acquire them." },
      { q: "What is a good LTV to CAC ratio?", a: "It varies by channel, industry and audience, and by how much cash a business has to wait for payback. Treat the ratio as a way to compare your own channels and months, not as a pass or fail mark." },
    ],
  },
  {
    slug: "marketing-budget-planner",
    name: "Marketing budget planner",
    short: "Split a budget across channels, keep some aside for tests, and see what it means per week.",
    description: "Free marketing budget planner. Enter a total budget, pick a goal and channels, set the split for each, keep a test reserve and see weekly pacing. Copy the plan as a table.",
    category: "Planning",
    steps: [
      "Enter your total budget and how many weeks the campaign runs.",
      "Pick the main goal and the channels you plan to use. The tool starts with an even split.",
      "Change the percentage for each channel and set how much to keep aside for tests.",
      "Check the totals add up to 100%, then copy the table into a sheet or your brief.",
    ],
    faq: [
      { q: "Why does the tool start with an even split?", a: "It is only a starting point so you can see the numbers straight away. The right split depends on your goal, your audience, what each channel costs and what has worked for you before." },
      { q: "What is a test reserve?", a: "It is a slice of the budget kept aside for trying new channels, creatives or audiences. Keeping it separate stops experiments from eating into the channels you already rely on." },
      { q: "Why look at weekly pacing?", a: "Most ad platforms spend daily or weekly. Knowing the weekly amount per channel makes it easier to set budgets in each platform and spot overspending early." },
    ],
  },
  {
    slug: "engagement-rate-calculator",
    name: "Engagement rate calculator",
    short: "Get engagement rate by followers and by reach, for one post or the average of several.",
    description: "Free social media engagement rate calculator for Instagram, LinkedIn and more. Enter likes, comments, shares, saves, followers and reach to get engagement rate by followers and by reach, with formulas.",
    category: "Social and email",
    steps: [
      "Enter the account's follower count.",
      "Add likes, comments, shares, saves and reach for a post. Leave any number blank if you do not have it.",
      "Add more posts to see an average across them.",
      "Compare engagement by followers with engagement by reach, and read the formula under each number.",
    ],
    faq: [
      { q: "What is the difference between engagement by followers and by reach?", a: "Engagement by followers divides interactions by follower count, so it is easy to compare between accounts. Engagement by reach divides by the number of people who actually saw the post, which is closer to how the content itself performed." },
      { q: "Which interactions should I count?", a: "This tool adds likes, comments, shares and saves. Some teams also count clicks or replies. Pick one definition and stick to it so your numbers stay comparable over time." },
      { q: "What is a good engagement rate?", a: "It varies by channel, industry and audience, and smaller accounts often see different rates from large ones. Compare against your own past posts first." },
    ],
  },
  {
    slug: "whatsapp-link-generator",
    name: "WhatsApp link generator",
    short: "Make a click to chat wa.me link with a ready message, for bios, ads and posters.",
    description: "Free WhatsApp link generator. Enter a phone number with country code and a prefilled message to get a wa.me click to chat link, with number checks for India and a message preview.",
    category: "Social and email",
    steps: [
      "Pick the country code and type the WhatsApp number. For India that is a 10 digit mobile number.",
      "Write the message you want people to send you, such as a question about your offer.",
      "Check the preview and fix any number warnings.",
      "Copy the link and add it to your bio, website button, ad or QR code.",
    ],
    faq: [
      { q: "What is a wa.me link?", a: "It is WhatsApp's official click to chat link. When someone opens it, WhatsApp starts a chat with that number without them having to save it as a contact first." },
      { q: "Why is there no + or 0 in the link?", a: "WhatsApp asks for the full number in international format with only digits: the country code followed by the number, with no plus sign, spaces, dashes or leading zero." },
      { q: "Does the person still have to press send?", a: "Yes. The message is only filled in for them. They can edit it or delete it before sending." },
    ],
  },
  {
    slug: "meta-tag-generator",
    name: "Meta tag generator",
    short: "Create title, description, canonical, Open Graph and Twitter tags to paste into a page.",
    description: "Free meta tag generator. Enter a title, description, URL, image, site name and X handle to get ready to paste HTML for the title, meta description, canonical link, Open Graph and Twitter card tags, with length checks.",
    category: "SEO and content",
    steps: [
      "Write the page title and a short description of what the page offers.",
      "Add the full page URL and the link to the share image.",
      "Add your site name and X handle if you have them, and fix any warnings.",
      "Copy the HTML and paste it inside the head section of your page, or into your site builder's SEO settings.",
    ],
    faq: [
      { q: "What are Open Graph tags?", a: "They are meta tags that tell apps like LinkedIn, WhatsApp and Facebook which title, description and image to show when someone shares your link." },
      { q: "What is a canonical tag?", a: "It tells search engines which URL is the main version of a page. It helps when the same content can be reached through more than one address, such as with tracking tags added." },
      { q: "What size should the share image be?", a: "A wide image around 1200 by 630 pixels is a common choice because it works for Open Graph and large Twitter cards. Each platform can crop differently, so keep key text away from the edges." },
    ],
  },
  {
    slug: "faq-schema-generator",
    name: "FAQ schema generator",
    short: "Turn your questions and answers into FAQPage structured data you can paste into a page.",
    description: "Free FAQ schema generator. Add questions and answers to get valid FAQPage JSON-LD in a script tag, ready to paste into your page, with checks for empty or duplicate questions.",
    category: "SEO and content",
    steps: [
      "Add each question and its answer, exactly as they appear on your page.",
      "Add or remove rows until the list matches the page.",
      "Fix any warnings about empty or repeated questions.",
      "Copy the script tag and paste it into the page, then check it with Google's Rich Results Test.",
    ],
    faq: [
      { q: "What is FAQ schema?", a: "It is structured data using the schema.org FAQPage type. It describes the questions and answers on a page in a format search engines can read reliably." },
      { q: "Will my page get FAQ rich results in Google?", a: "Probably not. Google shows FAQ rich results for few sites; the markup still helps describe the page. Check Google Search Central for the current rules before you count on it." },
      { q: "Do the questions need to be visible on the page?", a: "Yes. Google's guidelines say structured data should describe content people can see on the page. Marking up text that is hidden or not there can make the markup ineligible." },
    ],
  },
  {
    slug: "word-counter-readability",
    name: "Word counter and readability checker",
    short: "Count words, sentences and reading time, and see how easy your writing is to read.",
    description: "Free word counter with readability score. Paste text to count words, characters, sentences and paragraphs, estimate reading time, get a Flesch reading ease score and spot your longest sentences.",
    category: "SEO and content",
    steps: [
      "Paste or type your text, such as a blog post, caption or email.",
      "Read the counts and the estimated reading time.",
      "Check the Flesch reading ease score and what the band means.",
      "Look at the longest sentences and split any that feel hard to follow.",
    ],
    faq: [
      { q: "How is reading time worked out?", a: "It divides the word count by about 200 words a minute. Real reading speed varies a lot between people and texts, so treat it as an estimate." },
      { q: "What is the Flesch reading ease score?", a: "It is a formula from the 1940s that uses average sentence length and average syllables per word. Higher scores mean easier text. It was built for English, so it is less useful for other languages." },
      { q: "Is a higher readability score always better?", a: "Not always. Simple text suits most marketing, but technical or academic readers may expect more precise words. Use the score as a prompt to check, not a rule." },
    ],
  },
  {
    slug: "headline-hook-checker",
    name: "Headline and hook checker",
    short: "Check a headline or opening hook for length, clarity and vague words, and compare two side by side.",
    description: "Free headline checker for blog titles, ad headlines and video hooks. See length, word count, numbers, questions, use of you, vague words and all caps words, and compare two headlines side by side.",
    category: "SEO and content",
    steps: [
      "Type your headline or the first line of your hook.",
      "Read the checks: length, numbers, questions, whether it speaks to the reader, and any vague words.",
      "Turn on compare and add a second version to see both side by side.",
      "Rewrite using the tips, then test the real options with your audience.",
    ],
    faq: [
      { q: "Does this tool predict clicks?", a: "No. It points out things worth checking, such as vague words or a very long line. Only testing with your real audience tells you which headline performs better." },
      { q: "Why flag vague words?", a: "Words like amazing or things say little on their own. Swapping them for a specific detail, such as a number, a result or a name, usually makes a headline clearer." },
      { q: "Should a headline start with a number?", a: "It can help when the content really is a list or has a concrete figure, because it sets clear expectations. It is a choice, not a requirement." },
    ],
  },
  {
    slug: "content-calendar-generator",
    name: "Content calendar generator",
    short: "Build a dated posting calendar across channels that rotates your content pillars.",
    description: "Free content calendar generator. Pick a start date, number of weeks, channels, posts per week and content pillars to get a dated calendar table. Download it as CSV or copy it into a sheet.",
    category: "Planning",
    steps: [
      "Choose a start date and how many weeks to plan.",
      "Pick your channels and how many posts a week each one gets.",
      "List your content pillars, one per line.",
      "Download the calendar as a CSV for Google Sheets or Excel, or copy it, then fill in the topics.",
    ],
    faq: [
      { q: "What are content pillars?", a: "They are the three to five themes a brand posts about again and again, such as tips, behind the scenes and customer stories. Rotating them keeps a feed varied and on topic." },
      { q: "How are posts spread across the week?", a: "The tool spaces each channel's posts as evenly as it can across the seven days, starting from your start date, and moves to the next pillar for each new post." },
      { q: "How do I open the CSV?", a: "In Google Sheets choose File, then Import, and upload the file. In Excel you can open it directly. Each row is one post." },
    ],
  },
  {
    slug: "discount-margin-calculator",
    name: "Discount and margin calculator",
    short: "See what a discount does to your margin and how many more sales you need to make up for it.",
    description: "Free discount calculator for marketers. Enter price, cost and discount to see the new margin, the units you need to sell to keep the same profit, and the break-even increase in sales volume.",
    category: "Pricing and research",
    steps: [
      "Enter the normal selling price and the cost of each unit.",
      "Enter the discount you are thinking about.",
      "Optionally add how many units you sell now in a normal period.",
      "Read the new margin and how much sales volume has to grow just to earn the same profit.",
    ],
    faq: [
      { q: "Why does a small discount need so many more sales?", a: "A discount comes straight out of your profit per unit, not out of the price as a whole. If you keep ₹400 on a ₹1,000 product, a 20% discount takes ₹200 off, which halves your profit per sale." },
      { q: "What is margin?", a: "Here, margin is the selling price minus the cost of the unit, shown in rupees and as a percentage of the price. It does not include other costs like shipping or ads unless you add them to the unit cost." },
      { q: "Is a discount ever worth it if volume does not grow enough?", a: "Sometimes, for reasons this calculator does not measure, such as clearing old stock or winning customers who buy again later. Those are separate decisions that need their own numbers." },
    ],
  },
  {
    slug: "nps-calculator",
    name: "NPS calculator",
    short: "Work out Net Promoter Score from survey answers, with a breakdown of promoters and detractors.",
    description: "Free NPS calculator. Enter how many people gave each score from 0 to 10, or just the number of promoters, passives and detractors, to get your Net Promoter Score with a clear breakdown.",
    category: "Pricing and research",
    steps: [
      "Choose whether to enter counts for each score from 0 to 10 or totals for each group.",
      "Type in the number of responses.",
      "Read your NPS and the share of promoters, passives and detractors.",
      "Look at what detractors said in their comments, since that is where most of the useful detail is.",
    ],
    faq: [
      { q: "How is NPS calculated?", a: "People answer how likely they are to recommend you on a scale from 0 to 10. Scores of 9 and 10 are promoters, 7 and 8 are passives and 0 to 6 are detractors. NPS is the percentage of promoters minus the percentage of detractors." },
      { q: "What range can NPS be in?", a: "From minus 100, when everyone is a detractor, to plus 100, when everyone is a promoter. It is shown as a plain number, not a percentage." },
      { q: "What is a good NPS?", a: "It varies by channel, industry and audience, and by how and when the survey is sent. Tracking your own score over time, with the same method, is more useful than chasing a single number." },
    ],
  },
  {
    slug: "survey-sample-size-calculator",
    name: "Survey sample size calculator",
    short: "Find out how many survey responses you need for the confidence and margin of error you want.",
    description: "Free survey sample size calculator. Choose confidence level, margin of error, expected proportion and population size to get the number of responses you need, explained in plain English.",
    category: "Pricing and research",
    steps: [
      "Pick a confidence level. 95% is a common choice.",
      "Set the margin of error you can live with, such as 5%.",
      "Leave the expected proportion at 50% unless you have a good reason, and add the population size if it is small.",
      "Read the number of responses you need, and add your expected response rate to see how many people to invite.",
    ],
    faq: [
      { q: "What is margin of error?", a: "It is how far the survey result could be from the true value for the whole group. A result of 60% with a 5% margin of error means the true figure is likely between 55% and 65%." },
      { q: "Why use 50% as the expected proportion?", a: "50% gives the largest sample size, so it is the safe choice when you do not know what to expect. If earlier research suggests a value, you can use that instead." },
      { q: "Does this fix a biased sample?", a: "No. The formula assumes a random sample. If only one type of person answers, such as only your most loyal customers, more responses will not remove that bias." },
    ],
  },
];

export const toolBySlug = (slug: string) => TOOLS.find((t) => t.slug === slug);
export const toolPath = (slug: string) => `/tools/${slug}`;
