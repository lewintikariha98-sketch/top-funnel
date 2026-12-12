// Written guidance for the /careers/[role] pages, keyed by role id (see lib/career-data.ts).
// No salary figures here on purpose: the site data has none per role.

export type Guide = {
  /** One-line answer to "what is this job". */
  intro: string;
  /** What a typical week looks like for a fresher in the role. */
  day: string[];
  /** Why the role is as easy (or hard) to break into as the data says. */
  breakIn: string;
  /** Kinds of teams that hire freshers for it. */
  whoHires: string;
  firstJob: string[];
  portfolio: string[];
  interview: { q: string; tip: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const GUIDES: Record<string, Guide> = {
  growth: {
    intro:
      "A growth marketer finds the cheapest, fastest ways to get more people to sign up, start using and keep using a product, and proves each idea with data before scaling it.",
    day: [
      "Look at the funnel dashboard every morning and flag any step where sign-ups or activations dropped.",
      "Write a short test plan: what you will change, who sees it, what counts as a win and how long it runs.",
      "Work with product and design on onboarding screens, referral offers and WhatsApp or push nudges.",
      "Pull numbers with SQL or a spreadsheet and write a one-paragraph readout of what you learned.",
      "Share a weekly experiment log so the team knows what worked, what failed and what is next.",
    ],
    breakIn:
      "Growth is good with an internship. Teams rarely hand a fresher the whole funnel, but they will hire someone who can already read GA4, write basic SQL and explain one test they ran. An internship at a startup, or a solid side project with real numbers, closes most of that gap.",
    whoHires:
      "Consumer apps, fintech, edtech, quick commerce and D2C brands, usually startups between seed stage and late stage where a small team owns acquisition, activation and retention together.",
    firstJob: [
      "Lead with numbers, not adjectives. \"Improved sign-up rate on a college fest page from 8% to 13% by cutting the form to two fields\" beats \"passionate about growth\" every time, even if the project was tiny.",
      "Learn one analytics tool properly instead of five lightly. If you can build a funnel in GA4 or Mixpanel and explain why a step leaks, you are already ahead of most applicants.",
      "Apply to growth intern and growth associate roles at startups with fewer than 200 people. They have more experiments than people to run them, so you get real ownership early.",
      "Read the product before every interview. Sign up, go through onboarding and note three places you would test. Bring those notes to the call.",
    ],
    portfolio: [
      "A one-page teardown of an Indian app's onboarding with screenshots, the drop-off you suspect and three tests ranked with ICE scores.",
      "A growth model in Google Sheets for a made-up D2C brand: traffic, conversion, repeat rate and how each lever changes revenue.",
      "A SQL notebook on a public dataset that answers one funnel question, with the query and a plain-English summary side by side.",
    ],
    interview: [
      { q: "Our sign-ups fell 20% last week. What do you check first?", tip: "Go from cheap to expensive: tracking bugs, then traffic source mix, then each funnel step, then recent releases. Interviewers want a calm order of checks, not a guess." },
      { q: "How would you decide if an A/B test won?", tip: "Talk about picking one primary metric up front, a big enough sample, not stopping early and checking the result held for different user groups." },
      { q: "Pick an app you use. How would you improve its retention?", tip: "Name the moment a new user first gets value, show where people drop before reaching it and suggest one test to get them there faster." },
      { q: "Write a query to find users who signed up but never ordered.", tip: "A LEFT JOIN from users to orders where the order is null. Say it out loud as you write it." },
    ],
    faq: [
      { q: "Do I need to know coding to become a growth marketer?", a: "Not full coding, but basic SQL helps a lot. Being able to pull your own data means you can test and learn without waiting for an analyst, and many fresher growth roles ask for it." },
      { q: "What is the difference between growth marketing and performance marketing?", a: "Performance marketing focuses on paid channels like Google and Meta ads. Growth marketing covers the whole journey, from first visit to sign-up, activation, retention and referral, and often works closely with the product team." },
      { q: "Can a non-MBA fresher get a growth marketing job in India?", a: "Yes. Startups care more about one clear project with real numbers and basic analytics skills than about the degree. An internship or a well-documented side project is the usual way in." },
    ],
    related: ["performance", "analyst", "lifecycle"],
  },

  performance: {
    intro:
      "A performance marketer runs paid campaigns on Google, Meta and other ad platforms and is judged on measurable results: leads, sales and the cost of getting each one.",
    day: [
      "Check yesterday's spend, cost per lead and return on ad spend across every live campaign.",
      "Pause ads that are burning money and move budget to the ad sets that are converting.",
      "Brief new ad creatives with the design team and set up tests of hooks, formats and offers.",
      "Fix tracking: make sure conversions fire correctly in GA4 and the ad platforms.",
      "Build a weekly report that tells the team what changed, why, and what you will try next.",
    ],
    breakIn:
      "Performance marketing is good with an internship. Agencies and D2C brands hire freshers, but they want proof you have touched a live ad account. Even a small campaign you ran yourself, with a real budget and a real report, makes you stand out.",
    whoHires:
      "Digital marketing agencies, D2C brands, ed-tech and fintech companies, real estate and local businesses that buy leads online. Agencies are the most common first job because you see many accounts quickly.",
    firstJob: [
      "Run a real campaign before you apply. Put a small budget behind an Instagram ad for a local shop, a friend's business or your own page, and write up clicks, cost per click and leads. Nothing in an interview beats \"here is what I did with real money\".",
      "Get the free Google Ads certifications and Meta Blueprint basics, but do not stop there. Certificates get you past filters; your campaign write-up gets you the job.",
      "Learn to explain the numbers simply. If you can tell a shop owner what ROAS means and why their cost per lead went up, you can talk to any manager.",
      "Agencies are a strong first step. You will work on many accounts in different industries, which teaches you faster than one brand would.",
    ],
    portfolio: [
      "A campaign report from a small live ad: objective, audience, creatives tested, results and what you would change next time.",
      "A mock media plan for a D2C launch: channels, budget split, targeting and the metrics you would watch each week.",
      "A creative testing board: six ad variants for one product with the hook, format and the hypothesis behind each one.",
    ],
    interview: [
      { q: "Our cost per lead doubled this month. Walk me through your diagnosis.", tip: "Check tracking first, then whether CPMs rose, click-through rate fell or landing page conversion dropped. Each points to a different fix." },
      { q: "How would you split a small budget between Google and Meta for a new D2C brand?", tip: "Search captures people already looking; Meta creates demand. Explain a starting split, the test you would run and how you would shift money based on results." },
      { q: "What is ROAS, and when can a good ROAS still be bad for the business?", tip: "Revenue divided by ad spend. It can mislead if margins are thin, returns are high or the ad only reached people who would have bought anyway." },
      { q: "Show us an ad you think works and tell us why.", tip: "Pick a real Indian ad, point to the hook in the first seconds, the offer and the call to action, and say what you would test against it." },
    ],
    faq: [
      { q: "Is performance marketing a good career for freshers in India?", a: "Yes. Almost every brand that sells online runs paid ads, so there is steady demand, and results are measurable, which makes it easier to prove your value early." },
      { q: "Which certifications help in performance marketing?", a: "Google Ads certifications and Meta's free Blueprint courses are the usual starting points. They help you clear screening, but hiring managers care more about a campaign you actually ran." },
      { q: "Do I need a big budget to practise?", a: "No. A small campaign for a local business or your own page is enough to learn the ad manager, tracking and reporting. What matters is the write-up of what you learned." },
    ],
    related: ["growth", "analyst", "social"],
  },

  seo: {
    intro:
      "An SEO specialist helps a website show up when people search on Google, by fixing technical issues, planning content around real searches and earning links from other sites.",
    day: [
      "Check Google Search Console for drops in clicks, new indexing errors or pages Google stopped showing.",
      "Research keywords for upcoming articles and write content briefs for the writers.",
      "Update titles, headings and internal links on existing pages that are close to ranking.",
      "Run a crawl with Screaming Frog and log broken links, redirects and slow pages for the developers.",
      "Reach out to sites, journalists or partners for links and mentions.",
    ],
    breakIn:
      "SEO is a great first role. Companies of every size need it, the tools have free versions and you can practise on any website, including your own. Freshers who can show one audit with clear fixes get hired as SEO executives and interns fairly quickly.",
    whoHires:
      "Content-heavy websites, e-commerce and D2C brands, SaaS companies, news and education sites, and SEO agencies. Brands with large Hindi or regional-language audiences increasingly want people who can do SEO in more than one language.",
    firstJob: [
      "Start a small website or blog and get it indexed. Seeing your own pages appear in Search Console teaches more than any course, and it gives you something real to talk about.",
      "Audit a local business website with free tools: Search Console if they give you access, PageSpeed Insights, and the free version of Screaming Frog. Write up the five fixes that matter most and send it to them.",
      "Learn to read Search Console reports fluently. Most interviews include a question about a traffic drop, and Search Console is where you would start.",
      "If you write well in Hindi or another Indian language, say so loudly. Regional-language search is growing and fewer SEOs can work in it.",
    ],
    portfolio: [
      "A technical audit of a real local website: issues found, why each matters and a ranked fix list.",
      "A keyword map for a topic cluster: one pillar page and eight supporting articles with search intent noted for each.",
      "Your own blog with three articles you optimised and a screenshot of their Search Console clicks over a few months.",
    ],
    interview: [
      { q: "Organic traffic dropped 30% overnight. What do you check?", tip: "Check tracking, then Search Console for indexing problems or manual actions, then whether a recent site change or a Google update lines up with the date." },
      { q: "How do you choose which keywords to target?", tip: "Talk about search intent, how hard the keyword is to rank for, whether it fits the business and whether the site can realistically compete." },
      { q: "What is a canonical tag and when would you use it?", tip: "It tells Google which version of a page is the main one. Give an example like product pages reachable through several filter URLs." },
      { q: "How would you get links to a new website?", tip: "Mention useful content people want to cite, digital PR with data stories, partner pages and fixing broken links that point to you." },
    ],
    faq: [
      { q: "Is SEO a good career for freshers in India?", a: "Yes. It is one of the easiest marketing roles to break into because you can practise on any website for free and show results. Most companies with a website need SEO help." },
      { q: "Do I need coding to learn SEO?", a: "No coding is needed to start. Knowing basic HTML helps you understand pages, and Python is a bonus later for automating audits at scale." },
      { q: "How long does it take to learn SEO?", a: "The 16-week roadmap on this page covers the foundations, technical SEO and advanced topics like link building and site migrations. You can apply for internships after the first two stages if you have an audit to show." },
    ],
    related: ["content", "analyst", "growth"],
  },

  content: {
    intro:
      "A content marketer plans, writes and distributes articles, newsletters, social posts and video scripts that attract the right audience and move them closer to becoming customers.",
    day: [
      "Write or edit a blog post, newsletter or LinkedIn post against a brief.",
      "Plan the content calendar with the team: topics, formats, owners and deadlines.",
      "Turn one long piece into many: a carousel, a thread, a short video script and an email.",
      "Interview a customer or an expert in the company to gather stories and quotes.",
      "Check which pieces brought traffic, sign-ups or replies, and use that to plan the next batch.",
    ],
    breakIn:
      "Content is a great first role. Writing samples speak for themselves, so a fresher with a public portfolio can compete with people who have more experience. Being able to write well in English and an Indian language is a real advantage.",
    whoHires:
      "Startups of every kind, media and publishing companies, D2C brands, SaaS companies and content agencies. Many companies hire content interns first and convert the strong ones to full-time roles.",
    firstJob: [
      "Publish in public before you apply. A six-post series on LinkedIn or Substack breaking down Indian ads you love shows taste, consistency and writing skill in one link.",
      "Send writing samples that match the job. Applying to a fintech? Share a piece that explains a money topic simply. Applying to a D2C brand? Share product copy and a social post.",
      "Learn the basics of SEO writing. Most content roles want writers who understand search intent and can structure an article that ranks and reads well.",
      "Show that you can edit, not just write. Take a messy paragraph and show the before and after. Editors notice.",
    ],
    portfolio: [
      "A six-post series on LinkedIn or Substack with one clear theme, such as breaking down Indian ad campaigns.",
      "One long-form SEO article with the brief you wrote for it: target query, reader, outline and sources.",
      "A repurposing pack: one article turned into a carousel, a Reel script, a newsletter and a tweet thread.",
    ],
    interview: [
      { q: "Pitch us three content ideas for our brand.", tip: "Tie each idea to a reader and a goal: who it is for, where it will be shared and what you want them to do after reading." },
      { q: "How do you know if a piece of content worked?", tip: "Pick metrics that match the goal: search clicks for SEO pieces, saves and shares for social, replies and sign-ups for newsletters." },
      { q: "Edit this paragraph.", tip: "Cut words, put the main point first, swap jargon for plain words and explain your changes briefly." },
      { q: "How do you write for an audience that reads in Hindi and English?", tip: "Talk about writing natively in each language rather than translating, and matching the tone people actually use." },
    ],
    faq: [
      { q: "How do I become a content marketer with no experience?", a: "Start publishing. A small, consistent series on LinkedIn, Substack or a blog becomes your portfolio, and most hiring managers will read it before your CV." },
      { q: "Is content writing the same as content marketing?", a: "Content writing is one part of it. Content marketing also covers strategy, distribution and measuring results, so learning those parts helps you grow beyond a writer role." },
      { q: "Does knowing Hindi help in content marketing?", a: "Yes. Many Indian brands want content in Hindi and other Indian languages, and writers who can work natively in more than one language are in demand." },
    ],
    related: ["seo", "social", "community"],
  },

  brand: {
    intro:
      "A brand manager owns how a brand is seen and remembered: what it stands for, how it looks and sounds, and how its campaigns, packaging and launches come together.",
    day: [
      "Review creative work from agencies against the brand's positioning and give clear feedback.",
      "Plan a launch or festive campaign across TV, digital, retail and influencers.",
      "Read consumer research and sales numbers to understand what customers think and buy.",
      "Write briefs for the creative agency, the media agency and the packaging team.",
      "Track the marketing budget and brand health numbers and report them to leadership.",
    ],
    breakIn:
      "Brand management is usually a role people reach after 2–3 years. Large FMCG and consumer companies mostly hire brand managers from MBA programmes or promote them from roles like brand executive, content, social or agency account management. As a fresher, aim for those feeder roles and build brand thinking alongside.",
    whoHires:
      "FMCG and consumer goods companies, D2C brands, consumer tech and creative or advertising agencies. Agency account management and brand executive roles are the usual entry points.",
    firstJob: [
      "Start in a role close to brand. Social media, content, agency account management and brand executive jobs all teach you how campaigns are made and judged.",
      "Build a habit of breaking down campaigns. Pick an Indian ad each week and write what the brand wants you to feel, who it is for and why it works. This becomes your portfolio and your interview prep.",
      "Learn to write a good brief. Brand managers spend a lot of time briefing agencies, and a clear one-page brief is a skill you can show as a fresher.",
      "Spend time with customers outside big cities if you can. Indian brands grow in smaller towns, and first-hand stories from real buyers make your ideas credible.",
    ],
    portfolio: [
      "A positioning statement and moodboard for a local brand you love, with who it is for, what it promises and why people should believe it.",
      "A campaign breakdown deck of three Indian ads: the insight, the idea, the execution and what you would measure.",
      "A creative brief for a festive campaign for a D2C brand, written as if sending it to an agency.",
    ],
    interview: [
      { q: "Pick a brand you admire. What does it stand for?", tip: "Answer in one line, then back it up with its ads, packaging and price. Strong answers connect what the brand says to what it does." },
      { q: "How would you launch a new snack in tier 2 cities?", tip: "Start with who the buyer is and where they shop, then channels, the message and how you would know it worked." },
      { q: "Critique this ad.", tip: "Separate the idea from the execution. Say who it is for, what you remember, and one change that would make it stronger." },
      { q: "How would you measure brand health?", tip: "Mention awareness, consideration, preference and how people describe the brand, tracked over time through surveys and search interest." },
    ],
    faq: [
      { q: "Can I become a brand manager as a fresher?", a: "It is rare. Most brand managers get there after 2–3 years in roles like brand executive, agency account management, social media or content. Start there and build brand thinking along the way." },
      { q: "Do I need an MBA to become a brand manager in India?", a: "Many large FMCG companies hire brand managers from MBA programmes, but D2C brands and startups often promote people based on results. An MBA helps for big consumer companies but is not the only route." },
      { q: "What should I learn first for a brand career?", a: "Start with positioning, consumer research and writing creative briefs. The roadmap on this page covers these in the first two stages." },
    ],
    related: ["product", "social", "content"],
  },

  product: {
    intro:
      "A product marketing manager explains why a product matters: they decide how it is positioned, plan launches, arm the sales team and keep listening to customers and competitors.",
    day: [
      "Interview customers or sit in on sales calls to hear how people describe their problems.",
      "Write positioning and messaging for a new feature, then turn it into a launch plan.",
      "Create sales decks, battlecards and one-pagers that help the sales team win deals.",
      "Track competitors' launches, pricing pages and reviews, and share what changed.",
      "Work with product managers on what to build next, based on what customers keep asking for.",
    ],
    breakIn:
      "Product marketing is usually a role people reach after 2–3 years. It needs a mix of customer understanding, writing and business sense, so teams often hire people from sales, content, customer success or product roles. As a fresher, get close to customers first and build product marketing skills on the side.",
    whoHires:
      "SaaS companies, fintech, consumer tech and B2B startups. Larger tech companies have full product marketing teams; smaller startups often fold the role into marketing or growth.",
    firstJob: [
      "Pick a starting role that puts you near customers: sales development, customer success, content or a marketing associate role at a SaaS startup. All of these feed into product marketing.",
      "Practise positioning on products you use. Take an app, write who it is for, what it replaces and why it is better, in under 50 words. Do it for ten products and your instinct sharpens fast.",
      "Read launch announcements and pricing pages of Indian SaaS companies, and note how they frame features as benefits.",
      "Learn to run a customer interview. Asking open questions and spotting patterns across ten conversations is the core skill of the job.",
    ],
    portfolio: [
      "A launch plan for a new feature of an app you use every day: audience, message, channels, timeline and success metrics.",
      "A competitor battlecard comparing two products, with the questions a salesperson would face and how to answer them.",
      "A positioning one-pager based on five interviews you ran with real users of a product.",
    ],
    interview: [
      { q: "How would you position our product against our biggest competitor?", tip: "Start with the customer who is a perfect fit, what they would use instead and the one thing you do better for them." },
      { q: "Write the launch message for this feature.", tip: "Lead with the problem it solves, then the benefit, then the proof. Keep the feature name for last." },
      { q: "How do you know a launch went well?", tip: "Talk about adoption of the feature, effect on sign-ups or deals, and what customers and sales said afterwards." },
      { q: "Tell us about a time you learned something from a customer.", tip: "Share a specific quote or insight and what changed because of it." },
    ],
    faq: [
      { q: "Can a fresher get a product marketing job?", a: "It is uncommon but possible at startups. Most product marketers move in after 2–3 years in sales, content, customer success or product roles, so those are good first jobs." },
      { q: "What is the difference between product marketing and product management?", a: "Product managers decide what to build. Product marketers decide how to position it, launch it and help sell it. They work closely together." },
      { q: "What skills matter most for product marketing?", a: "Positioning and messaging, go-to-market planning and customer research are the core skills. Sales enablement and competitive intelligence come next." },
    ],
    related: ["brand", "growth", "content"],
  },

  lifecycle: {
    intro:
      "A lifecycle and CRM manager talks to existing users through email, WhatsApp, SMS and push notifications to get them to come back, buy again and stay longer.",
    day: [
      "Check yesterday's campaign results: open rates, clicks, conversions and unsubscribes.",
      "Build customer segments, such as users who signed up but never ordered, in tools like MoEngage or CleverTap.",
      "Write copy for emails, WhatsApp messages and push notifications, and test subject lines.",
      "Set up and improve automated journeys: welcome series, cart reminders and win-back flows.",
      "Look at retention and churn numbers and suggest the next journey to build.",
    ],
    breakIn:
      "Lifecycle and CRM is good with an internship. The tools are specialised, so teams prefer freshers who have used one, even briefly. An internship at a D2C brand or app, or a well-designed sample journey with clear copy, gets you most of the way.",
    whoHires:
      "D2C brands, e-commerce, quick commerce, fintech and consumer apps. Any company with a large base of existing users needs people to bring them back.",
    firstJob: [
      "Design a welcome series before you apply. Five emails or WhatsApp messages for a D2C brand, with the timing, segment and goal of each, is a strong portfolio piece.",
      "Learn basic SQL. Being able to build your own segments from data is a skill many CRM teams ask for in fresher roles.",
      "Collect good and bad examples. Screenshot every brand message you receive for a month, sort them by what worked, and use them in interviews.",
      "Pay attention to WhatsApp. Indian customers read WhatsApp far more than email, and brands are hiring people who know how to use it without being spammy.",
    ],
    portfolio: [
      "A five-message welcome series for a D2C brand with copy, timing and the action each message is meant to drive.",
      "A win-back journey for lapsed users: segment definition, offer logic and how you would measure success.",
      "A swipe file of 20 real brand messages with notes on what each did well or badly.",
    ],
    interview: [
      { q: "Design a journey to bring back users who have not ordered in 60 days.", tip: "Define the segment, pick the channel order, plan two or three messages with escalating offers and say how you would avoid annoying people." },
      { q: "Our email open rates are falling. What could be wrong?", tip: "Mention deliverability and spam folders, list quality, too many sends and weak subject lines, and how you would test each." },
      { q: "Write a push notification for a cart left behind.", tip: "Keep it short, specific to the item and give a clear reason to come back now." },
      { q: "How would you measure whether a CRM campaign really worked?", tip: "Talk about holdout groups: compare people who got the message with similar people who did not." },
    ],
    faq: [
      { q: "What is lifecycle marketing?", a: "It is marketing to people who already know your brand: new users, active customers and lapsed ones. The goal is to get them to come back, buy again and stay longer." },
      { q: "Which tools should I learn for CRM marketing in India?", a: "MoEngage and CleverTap are widely used by Indian apps, along with WhatsApp Business and email tools like Mailchimp. Basic SQL helps you build segments yourself." },
      { q: "Is CRM marketing good for freshers?", a: "Yes, it is good with an internship. Teams like freshers who have touched a CRM tool or can show a well-designed journey." },
    ],
    related: ["growth", "analyst", "content"],
  },

  social: {
    intro:
      "A social media manager runs a brand's presence on Instagram, YouTube, LinkedIn and other platforms: planning posts, making short videos, replying to people and growing an audience that cares.",
    day: [
      "Plan the week's posts on a content calendar and get them approved.",
      "Shoot and edit Reels or Shorts on your phone, often with the team or creators.",
      "Reply to comments and messages, and handle complaints calmly before they grow.",
      "Track which posts got saves, shares and follows, and adjust the plan.",
      "Spot trends early and decide quickly whether the brand should join in.",
    ],
    breakIn:
      "Social media is a great first role. Every brand needs it, and you can prove your skill by growing a page of your own. A fresher who has run an account for 30 days and can explain what worked is hireable.",
    whoHires:
      "D2C brands, startups, restaurants and retail, media companies, creators and social media agencies. Agencies hire many freshers and give exposure to several brands at once.",
    firstJob: [
      "Run a page for 30 days before applying. An Instagram or YouTube Shorts page around something you love, with a write-up of what grew it, shows more than any certificate.",
      "Learn to edit on your phone. Most brand Reels are made with phone apps, and being fast at editing is a practical skill teams value.",
      "Study the first two seconds of every short video you watch. Hooks decide whether people keep watching, and talking about hooks well impresses interviewers.",
      "Bring ideas for their brand to the interview. Three post ideas, one trend they could use and one thing they could do better.",
    ],
    portfolio: [
      "A page you grew for 30 days, with follower growth, best-performing posts and why you think they worked.",
      "A one-month content calendar for a real Indian brand with post formats, hooks and captions.",
      "Three Reels or Shorts you shot and edited yourself, each with the idea behind it.",
    ],
    interview: [
      { q: "What would you change about our Instagram?", tip: "Be specific and kind: one thing that works, one gap and one post idea you would try first." },
      { q: "A customer is complaining publicly in our comments. What do you do?", tip: "Reply quickly and politely, move details to private messages, fix the problem and follow up publicly once it is solved." },
      { q: "How do you decide whether to jump on a trend?", tip: "Check if it fits the brand voice, if you can do it within a day or two, and if it might offend anyone." },
      { q: "Which metrics matter most for social?", tip: "Saves, shares and comments show content people value; reach and follows show growth. Tie metrics to the goal." },
    ],
    faq: [
      { q: "How do I become a social media manager as a fresher?", a: "Grow a page of your own for at least 30 days and document what worked. Pair that with basic Canva and phone video editing skills, and apply to agencies and D2C brands." },
      { q: "Do I need a large following to get a social media job?", a: "No. Hiring managers care more about whether you understand why posts work and can grow a page steadily than about follower counts." },
      { q: "Is social media marketing a good career in India?", a: "Yes. It is a great first role, with demand from brands, agencies and creators, and it leads into content, brand and community roles later." },
    ],
    related: ["content", "community", "brand"],
  },

  analyst: {
    intro:
      "A marketing analyst turns campaign and customer data into clear answers: which channels work, where money is wasted and what the team should do next.",
    day: [
      "Pull data from ad platforms, GA4 and the company database with SQL or spreadsheets.",
      "Update dashboards in Looker Studio or Power BI that marketing teams check every day.",
      "Answer questions like \"did the festive campaign actually bring in new customers?\"",
      "Check whether A/B test results are real or just noise.",
      "Write short summaries that explain the numbers and suggest a next step.",
    ],
    breakIn:
      "Marketing analytics is good with an internship. Teams want proof that you can work with real data, so an internship or a dashboard project on a public dataset helps a lot. Freshers from commerce, economics, statistics and engineering backgrounds often do well here.",
    whoHires:
      "E-commerce, fintech, consumer apps, large brands and analytics or marketing agencies. Some companies call the role business analyst or growth analyst.",
    firstJob: [
      "Get very good at spreadsheets first. Pivot tables, lookups and clean charts in Excel or Google Sheets are tested in almost every interview.",
      "Learn SQL to the point where joins and group-bys feel easy. Practise on free datasets until you can answer a question without looking things up.",
      "Build one dashboard and explain it well. A Looker Studio report on a public Indian dataset, with three clear insights, shows both technical and communication skills.",
      "Practise explaining numbers to non-analysts. The analysts who get promoted are the ones whose summaries a marketing manager can act on.",
    ],
    portfolio: [
      "A Looker Studio dashboard built from a public Indian dataset, with three written insights.",
      "A SQL project answering five marketing questions on a sample e-commerce dataset, with queries and explanations.",
      "An A/B test readout: the data, the significance check and a one-paragraph recommendation.",
    ],
    interview: [
      { q: "Write a query to find each channel's conversion rate last month.", tip: "Group by channel, count conversions and visits, divide, and mention how you would handle missing data." },
      { q: "A campaign shows great results, but sales did not rise. Why might that be?", tip: "Talk about attribution taking credit for sales that would have happened anyway, tracking issues and the time lag between click and purchase." },
      { q: "How would you tell if a test result is real?", tip: "Mention sample size, statistical significance and running the test long enough to cover weekly patterns." },
      { q: "Explain this chart to a marketing manager.", tip: "Lead with the one thing that matters, then the evidence, then what to do. Skip the method unless asked." },
    ],
    faq: [
      { q: "What skills do I need to become a marketing analyst?", a: "SQL, spreadsheets and dashboards are the core skills. Statistics and attribution are useful next, and Python is a bonus for automating analysis." },
      { q: "Can I become a marketing analyst without a tech degree?", a: "Yes. Many marketing analysts come from commerce, economics or arts backgrounds. A project that shows you can work with real data matters more than the degree." },
      { q: "What is the difference between a marketing analyst and a data analyst?", a: "A marketing analyst works on marketing questions like channel performance and campaign impact. A data analyst may work on any part of the business. The core skills are similar." },
    ],
    related: ["growth", "performance", "lifecycle"],
  },

  community: {
    intro:
      "A community manager builds and looks after a group of people who share an interest in a brand or topic, on WhatsApp, Discord, Telegram or in person, so members help each other and stay close to the brand.",
    day: [
      "Welcome new members and start conversations that get people talking.",
      "Moderate the group: remove spam, calm arguments and keep it useful.",
      "Plan and run online sessions, AMAs and city meetups.",
      "Work with creators, colleges and partners to bring in new members.",
      "Track how many members are active and share stories that show the community's value.",
    ],
    breakIn:
      "Community management is a great first role. You can start a community of your own for free, and running one well shows exactly the skills a brand needs. Freshers who have organised college clubs, fests or online groups already have a head start.",
    whoHires:
      "Consumer apps, edtech, creator-led brands, D2C brands, gaming companies and startups building around a niche. Campus ambassador programmes are also a common way in.",
    firstJob: [
      "Start a group around something you love: a WhatsApp or Discord community for a hobby, exam or city. Run one online event and write up what you learned.",
      "Count your college experience. Running a club, fest or society is community work. Describe it with numbers: members, events, attendance.",
      "Learn to write good community posts. Questions, polls and prompts that make people reply are a skill you can show in a portfolio.",
      "Join communities you admire and watch how the managers run them. Notice the rituals, rules and tone that keep people coming back.",
    ],
    portfolio: [
      "A WhatsApp or Discord group you started, with member count, engagement and one event you ran.",
      "A community playbook for a brand: who it is for, platform choice, guidelines and a weekly ritual.",
      "An event recap: goal, promotion, attendance, feedback and what you would change.",
    ],
    interview: [
      { q: "How would you start a community for our brand from zero?", tip: "Start with who the first 50 members are and why they would join, then the platform, a weekly ritual and how you would measure success." },
      { q: "Two members are fighting in the group. What do you do?", tip: "Step in calmly, move it to private messages, apply the guidelines fairly and follow up with both." },
      { q: "How do you show a community is worth the money?", tip: "Link activity to business outcomes: retention of members versus non-members, referrals, feedback used by product and support questions answered by peers." },
      { q: "Which platform would you pick for our audience, and why?", tip: "Compare WhatsApp, Discord and Telegram based on where the audience already is and what the community needs to do." },
    ],
    faq: [
      { q: "What does a community manager do?", a: "They build and look after a group of people around a brand or interest: welcoming members, running events, moderating conversations and showing how the community helps the business." },
      { q: "Is community management a good career for freshers?", a: "Yes. It is a great first role because you can start a community of your own for free and show real results. College club and event experience counts too." },
      { q: "Which platforms do Indian community managers use?", a: "WhatsApp Communities, Discord and Telegram are the most common, with tools like Luma for events and Notion for documentation." },
    ],
    related: ["social", "content", "brand"],
  },
};
