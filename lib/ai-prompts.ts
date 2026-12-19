// Copy-ready prompts for marketing work. Each one gets its own page at /ai/prompts/<slug>.
// Placeholders are in [square brackets]. Prompts work with any AI assistant.

export const PROMPT_CATEGORIES = [
  "Research and audience",
  "Content and copy",
  "SEO",
  "Performance",
  "Analytics",
  "Strategy",
  "Job hunt",
] as const;
export type PromptCategory = (typeof PROMPT_CATEGORIES)[number];

export type Prompt = {
  slug: string;
  title: string;
  category: PromptCategory;
  /** When to reach for this prompt. */
  when: string;
  /** The prompt itself, with [bracketed placeholders]. */
  prompt: string;
  /** How to check the output before using it. */
  check: string;
  /** One specific way to adapt it. */
  adapt: string;
  /** Related pages elsewhere on the site. */
  links?: { href: string; label: string }[];
};

/** General ways to adapt prompts in each category, shown on every prompt page in that category. */
export const CATEGORY_TIPS: Record<PromptCategory, string[]> = {
  "Research and audience": [
    "Paste real inputs (reviews, survey answers, interview notes) instead of asking the AI to imagine customers. Made-up customers lead to made-up insights.",
    "Remove names, phone numbers, emails and order IDs before pasting anything about real customers.",
    "Ask it to separate what the data shows from what it is guessing, and treat the guesses as questions to research.",
  ],
  "Content and copy": [
    "Paste two or three posts or ads the brand has already published so the AI can copy the voice, not invent one.",
    "Ask for more options than you need, pick the best two, then rewrite them yourself.",
    "Read the final copy aloud. If it sounds like a template, cut the filler words and add a specific detail only your brand would say.",
  ],
  SEO: [
    "Feed it real keyword data from a tool like Google Search Console or Keyword Planner. AI does not know true search volumes.",
    "Search the keyword yourself and look at what already ranks before trusting any plan.",
    "Keep the final page written for people. Stuffing keywords that the AI suggests can hurt more than help.",
  ],
  Performance: [
    "Export the real numbers from the ad platform and paste a sample. Without data the AI can only give generic advice.",
    "Check every calculation it does in a spreadsheet. Language models can make arithmetic mistakes.",
    "Treat its suggestions as test ideas, then let the results decide.",
  ],
  Analytics: [
    "Describe your column names and data types exactly. Most wrong formulas come from a vague description of the data.",
    "Test formulas and queries on a small sample where you already know the right answer.",
    "Never paste personal data such as emails or phone numbers. Use made-up rows with the same structure.",
  ],
  Strategy: [
    "Give it the real constraints: budget range, team size, timeline, what has already been tried.",
    "Ask it to argue against its own recommendation. The weak spots are where you need to think hardest.",
    "Use the output as a first draft for a discussion, not as the final plan.",
  ],
  "Job hunt": [
    "Never let it add skills, tools or results you do not have. Interviewers will ask about every line.",
    "Paste the actual job post, not just the job title, so the output matches what that company asked for.",
    "Rewrite the final version in your own words so it sounds like you in the interview too.",
  ],
};

export const PROMPTS: Prompt[] = [
  // Research and audience
  {
    slug: "buyer-persona-from-real-inputs",
    title: "Draft a buyer persona from real customer inputs",
    category: "Research and audience",
    when: "You have reviews, survey answers or interview notes and need a clear picture of who you are marketing to.",
    prompt: `You are a marketing researcher. Below are real inputs about customers of [brand or product], which sells [what it sells] in [city or region, India].

Inputs:
"""
[paste reviews, survey answers or interview notes, with names and contact details removed]
"""

Using only these inputs, draft one buyer persona with:
1. A short label (not a fake name)
2. Who they are: age range, life stage, city type, if the inputs show it
3. The job they are trying to get done
4. Top three frustrations, each with a short quote from the inputs
5. What makes them choose or reject a brand like ours
6. Where they likely discover products, marked as "from inputs" or "guess"

Mark anything not supported by the inputs as a guess. Do not invent statistics.`,
    check: "Every frustration should have a real quote behind it. Delete anything marked as a guess unless you can confirm it with more research.",
    adapt: "Run it twice on two different customer groups (for example first-time buyers and repeat buyers) and compare the two personas.",
    links: [{ href: "/glossary/buyer-persona", label: "Buyer persona (glossary)" }],
  },
  {
    slug: "customer-review-themes",
    title: "Find themes in customer reviews",
    category: "Research and audience",
    when: "You have a pile of app store, Amazon or Google reviews and need to know what people love and hate.",
    prompt: `Act as a customer insights analyst. Here are [number] reviews of [product] from [source, for example Amazon India or Play Store]:

"""
[paste reviews, one per line]
"""

1. Group them into 5 to 8 themes. For each theme give: a name, how many reviews mention it, whether it is mostly positive or negative, and two short example quotes.
2. List the exact words customers use to describe the product (useful for ad copy).
3. List three questions these reviews raise that we should research further.

Count carefully and only use what is in the reviews.`,
    check: "Spot check the counts by searching the reviews for two or three theme keywords yourself. AI counts are often slightly off.",
    adapt: "Paste competitor reviews too and ask for themes that appear for them but not for you. That is a positioning opportunity.",
    links: [{ href: "/glossary/social-listening", label: "Social listening (glossary)" }],
  },
  {
    slug: "customer-survey-questions",
    title: "Write an unbiased customer survey",
    category: "Research and audience",
    when: "You need to run a quick survey on Google Forms and want questions that do not lead people to an answer.",
    prompt: `You are a market research expert. Write a short customer survey for [brand], which [what it does]. The goal is to learn [goal, for example why people stop ordering after the first month].

Rules:
- 8 to 10 questions, under 4 minutes to finish
- Mix of multiple choice, rating scale and one or two open questions
- No leading or double-barrelled questions
- Plain English that a [audience, for example college student in a tier 2 city] understands
- Do not ask for personal data we do not need

After the survey, list any question you think could still bias answers and why.`,
    check: "Read each question and ask: could someone answer this honestly in both directions? Then test it on two friends before sending it out.",
    adapt: "Ask for a Hindi or regional language version, then have a native speaker check it before you use it.",
    links: [{ href: "/tools/survey-sample-size-calculator", label: "Survey sample size calculator" }],
  },
  {
    slug: "customer-interview-guide",
    title: "Prepare a customer interview guide",
    category: "Research and audience",
    when: "You are about to talk to five to ten customers and want good open questions.",
    prompt: `Help me prepare a 20 minute customer interview for [product]. I want to understand [topic, for example how small shop owners decide which payment app to use].

Give me:
1. A one-line opening that explains why I am calling and that there are no wrong answers
2. 10 open questions in a natural order, starting with their past behaviour, not opinions about our product
3. Follow-up prompts like "tell me about the last time that happened"
4. Three questions I should avoid asking and why

Keep the language simple and friendly.`,
    check: "Remove any question that asks people to predict the future (\"would you buy...\"). Past behaviour is far more reliable.",
    adapt: "After the interviews, paste your notes into the review themes prompt to summarise them.",
  },
  {
    slug: "comment-section-summary",
    title: "Summarise comments on a post or video",
    category: "Research and audience",
    when: "A post, reel or YouTube video got hundreds of comments and you need the signal fast.",
    prompt: `Here are comments from a [platform] post by [brand] about [topic]:

"""
[paste comments, with usernames removed]
"""

Summarise them as:
1. Overall mood in one line
2. Top 5 recurring points, with how often each appears and one example comment
3. Questions people asked that the brand has not answered
4. Any complaints that need a reply from customer support
5. Ideas for follow-up content based on what people asked

Do not guess at anything not in the comments.`,
    check: "Scroll the original comments yourself to make sure no big complaint was missed. Sarcasm is often misread.",
    adapt: "Do the same for a competitor's most popular post to learn what their audience cares about.",
    links: [{ href: "/glossary/community-management", label: "Community management (glossary)" }],
  },
  {
    slug: "market-research-question-list",
    title: "Plan desk research for a new market",
    category: "Research and audience",
    when: "You need to understand a category you know nothing about, before a case study or interview.",
    prompt: `I am a marketing student researching the [category, for example ready-to-eat breakfast] market in India for [purpose, for example a case study].

Do not give me statistics. Instead:
1. List the 10 questions I should answer to understand this market (customers, competitors, channels, pricing, regulation)
2. For each question, suggest the type of source where I can find a reliable answer (for example company annual reports, government data, industry body reports, the brands' own websites)
3. List common assumptions about this market that I should check rather than believe

Keep it practical for someone with no paid research tools.`,
    check: "Every number you end up using must come from a source you opened yourself, with the name and date written down.",
    adapt: "Use an AI tool with web search and source links, such as Perplexity, to start answering each question, then open every source.",
  },
  // Content and copy
  {
    slug: "instagram-carousel-outline",
    title: "Outline an Instagram carousel",
    category: "Content and copy",
    when: "You want an educational or storytelling carousel and need the slide-by-slide flow.",
    prompt: `You are a social media content writer for [brand], which [what it does] for [audience]. Brand voice: [for example friendly, witty, no jargon].

Write a carousel of [7] slides on the topic: [topic].
- Slide 1: a hook under 10 words that makes people swipe
- Middle slides: one idea per slide, under 25 words each
- Last slide: a clear call to action to [action, for example save the post or visit the link in bio]
Also write a caption under 120 words and suggest 5 relevant hashtags.

Avoid cliches like "game changer" and "unlock".`,
    check: "Check any fact or tip on the slides is correct. Cut slides that repeat the same point.",
    adapt: "Ask for three different hooks for slide 1 and test which one your audience saves more.",
    links: [{ href: "/tools/hashtag-and-caption-formatter", label: "Caption formatter tool" }],
  },
  {
    slug: "linkedin-post-from-notes",
    title: "Turn rough notes into a LinkedIn post",
    category: "Content and copy",
    when: "You have ideas from a project, event or internship and want a clear post without sounding like everyone else.",
    prompt: `Here are my rough notes about [what happened, for example my first month as a marketing intern]:

"""
[paste notes]
"""

Write a LinkedIn post of 120 to 180 words that:
- Opens with a specific moment or lesson, not "I am thrilled to announce"
- Shares 2 or 3 concrete things I learned, using details from my notes
- Ends with a genuine question for readers
- Uses short paragraphs and no more than 3 hashtags
- Sounds like a real student, not a corporate press release

Do not add any achievements that are not in my notes.`,
    check: "Delete any sentence you would not say out loud. Make sure every claim is true.",
    adapt: "Paste two posts you have written before and ask it to match your style.",
    links: [{ href: "/glossary/hook", label: "Hook (glossary)" }],
  },
  {
    slug: "meta-ad-copy-variants",
    title: "Write Meta ad copy variants",
    category: "Content and copy",
    when: "You need several versions of Facebook or Instagram ad copy to test.",
    prompt: `You are a performance copywriter. Write ad copy for [product] for Meta ads (Facebook and Instagram).

Audience: [who, for example working women 25 to 35 in metro cities]
Main benefit: [benefit]
Proof we can use: [real proof, for example 4.5 rating on our site, free returns]
Offer: [offer or "no offer"]
Voice: [voice]

Write 6 variants, each using a different angle: pain point, benefit, social proof, curiosity, offer, and how it works.
For each give: primary text (under 125 characters), headline (under 40 characters) and a call to action button choice.

Do not invent claims, ratings or numbers. Only use the proof I gave.`,
    check: "Check every claim against what the brand can actually prove. Ads with false claims can be rejected and can break advertising rules.",
    adapt: "Ask it to rewrite the two best variants in Hinglish for a younger audience, then have a native speaker review.",
    links: [{ href: "/tools/ad-metrics-calculator", label: "Ad metrics calculator" }],
  },
  {
    slug: "google-search-ad-copy",
    title: "Draft Google search ad headlines and descriptions",
    category: "Content and copy",
    when: "You are setting up a responsive search ad and need many headline and description options.",
    prompt: `Write copy for a Google Ads responsive search ad.

Business: [business]
Keyword theme: [for example "spoken English classes online"]
Landing page offers: [what the page offers]
Key differentiators: [real differentiators]
Location: [city or India]

Give me:
- 15 headlines, each 30 characters or fewer, with a mix of keyword, benefit, proof and call to action headlines
- 4 descriptions, each 90 characters or fewer
Show the character count next to each line. Do not use claims I have not given you.`,
    check: "Paste each line into a character counter. AI character counts are often wrong, and Google will reject lines that are too long.",
    adapt: "Add your top competitor's ad text and ask for headlines that stand apart from it.",
    links: [{ href: "/glossary/quality-score", label: "Quality score (glossary)" }, { href: "/tools/serp-preview", label: "SERP preview tool" }],
  },
  {
    slug: "email-subject-lines",
    title: "Brainstorm email subject lines",
    category: "Content and copy",
    when: "You have an email ready and need subject lines and preview text to test.",
    prompt: `Here is an email we are sending to [audience] from [brand]:

"""
[paste the email]
"""

Write 12 subject lines under 50 characters, grouped by style: curiosity, benefit, urgency (only if real), personal, and question. For each, write preview text under 90 characters that adds information instead of repeating the subject.

Avoid all caps, too many exclamation marks and spam-trigger words like "free!!!" or "act now".`,
    check: "Make sure the subject line matches what is inside the email. Misleading subjects hurt trust and future open rates.",
    adapt: "Pick two contrasting lines and run them as an A/B test on a small part of your list.",
    links: [{ href: "/tools/email-subject-tester", label: "Email subject line tester" }, { href: "/glossary/open-rate", label: "Open rate (glossary)" }],
  },
  {
    slug: "blog-post-outline",
    title: "Outline a blog post people will actually read",
    category: "Content and copy",
    when: "You have a topic and want a strong structure before writing.",
    prompt: `You are an editor for [brand or blog]. Create an outline for a blog post.

Topic: [topic]
Reader: [who and what they already know]
Goal of the post: [for example help them choose, teach a skill, get them to sign up]
Length: about [1,200] words

Give me:
1. Five title options, each under 60 characters
2. A two-line intro that gets to the point
3. H2 and H3 headings, with 2 or 3 bullet points under each describing what to cover
4. Where an example, image or table would help
5. A short conclusion and call to action
6. Facts or numbers I will need to look up and cite (do not make them up)`,
    check: "Make sure the outline answers the main question early. Find a real source for every fact listed in point 6.",
    adapt: "Paste the top three ranking articles' headings and ask what is missing from all of them.",
    links: [{ href: "/glossary/content-marketing", label: "Content marketing (glossary)" }, { href: "/tools/word-counter-readability", label: "Word counter and readability" }],
  },
  {
    slug: "reel-script",
    title: "Write a 30 second reel or short video script",
    category: "Content and copy",
    when: "You need a short-form video script with a hook, structure and on-screen text.",
    prompt: `Write a script for a [30] second [Instagram reel or YouTube short] for [brand].

Topic: [topic]
Audience: [audience]
Format: [for example talking head, voiceover with b-roll, or text on screen]
Voice: [voice]

Lay it out as a table with columns: time, what we see, what is said, on-screen text.
- The first 2 seconds must hook without a slow intro
- One idea only
- End with a natural call to action: [action]
Also give 3 alternative hooks.`,
    check: "Read the script out loud with a timer. Most scripts are too long for the time limit on the first try.",
    adapt: "Ask for a version that works with sound off, since many people watch on mute.",
    links: [{ href: "/glossary/short-form-video", label: "Short-form video (glossary)" }, { href: "/tools/headline-hook-checker", label: "Headline and hook checker" }],
  },
  {
    slug: "d2c-product-description",
    title: "Write a product description for a D2C store",
    category: "Content and copy",
    when: "You are writing a product page for a website, Amazon or a quick commerce listing.",
    prompt: `Write a product description for [product name] by [brand].

Facts (use only these): [size, ingredients or materials, key features, price, care instructions]
Customer: [who buys it and why]
Where it will appear: [own website, Amazon, Flipkart, etc.]

Give me:
1. A one-line headline focused on the main benefit
2. A short paragraph (under 60 words)
3. 5 bullet points, each starting with the benefit then the feature
4. 3 FAQs a buyer might have, with answers only from the facts given
Do not make health, safety or performance claims I have not provided.`,
    check: "Check every fact against the product label or spec sheet. Claims about health or results need proof and can attract legal trouble.",
    adapt: "Ask for a shorter version that fits the character limits of the specific marketplace you are listing on.",
    links: [{ href: "/glossary/d2c", label: "D2C (glossary)" }],
  },
  {
    slug: "regional-language-adaptation",
    title: "Adapt copy for Hindi, Hinglish or a regional language",
    category: "Content and copy",
    when: "You need the same message to work for a non-English audience without a stiff word-for-word translation.",
    prompt: `Adapt this marketing copy for [language, for example Hinglish, Hindi, Tamil or Marathi] speakers in [region].

Original:
"""
[paste English copy]
"""

Rules:
- Keep the meaning and the call to action, but make it sound natural, like a local person would say it
- Use everyday words, not formal textbook language
- Keep brand names and product names unchanged
- Give 2 versions: one closer to the original and one more casual
- Explain any phrase where the cultural meaning changed`,
    check: "Always get a native speaker to read it before publishing. AI tools can sound unnatural or get regional words wrong.",
    adapt: "Ask for the script in both the native script and in Roman letters, since many people type in Roman script on their phones.",
    links: [{ href: "/glossary/vernacular-marketing", label: "Vernacular marketing (glossary)" }],
  },
  {
    slug: "brand-voice-rewrite",
    title: "Rewrite copy in a brand's voice",
    category: "Content and copy",
    when: "Your draft is correct but does not sound like the brand.",
    prompt: `Here are three examples of [brand]'s published copy, which show its voice:

1. [example]
2. [example]
3. [example]

First, describe this voice in 5 short rules (for example "short sentences", "jokes about everyday Indian life", "never uses jargon").

Then rewrite the draft below using those rules. Keep all facts the same.

Draft:
"""
[paste your draft]
"""`,
    check: "Compare the rewrite with the examples side by side. Remove anything that copies a real example too closely.",
    adapt: "Save the 5 voice rules and paste them at the top of every future prompt for this brand.",
    links: [{ href: "/glossary/brand-voice", label: "Brand voice (glossary)" }],
  },
  // SEO
  {
    slug: "keyword-clustering",
    title: "Cluster keywords by search intent",
    category: "SEO",
    when: "You exported a keyword list and need to group it into pages.",
    prompt: `You are an SEO specialist. Here is a keyword list with monthly search volume from [tool]:

"""
[paste keyword, volume rows]
"""

1. Group the keywords into clusters where one page could rank for all of them
2. For each cluster give: a cluster name, the main keyword, the search intent (informational, commercial, transactional or navigational), and a suggested page type (blog post, category page, landing page, tool, FAQ)
3. Flag keywords that do not fit any cluster
4. Flag clusters that might compete with each other

Use only the volumes I gave. Do not estimate new ones.`,
    check: "Search two or three main keywords on Google and check that the results match the intent the AI chose. Google's results are the real answer.",
    adapt: "Add a column with your existing page URLs and ask which clusters you already cover.",
    links: [{ href: "/glossary/search-intent", label: "Search intent (glossary)" }, { href: "/glossary/keyword-research", label: "Keyword research (glossary)" }],
  },
  {
    slug: "meta-descriptions",
    title: "Write title tags and meta descriptions",
    category: "SEO",
    when: "You have pages that need better titles and descriptions in search results.",
    prompt: `Write SEO title tags and meta descriptions for these pages:

[page URL or name] | [main keyword] | [what the page offers]
[page URL or name] | [main keyword] | [what the page offers]

For each page:
- 2 title options, about 50 to 60 characters, main keyword near the start
- 2 meta description options, about 140 to 155 characters, with a clear benefit and reason to click
- Show character counts
Each title must be unique and must describe what is really on the page.`,
    check: "Preview them in a SERP preview tool and check the counts yourself. Make sure nothing promises something the page does not have.",
    adapt: "Add your brand name at the end of titles if there is room, and ask for versions with and without it.",
    links: [{ href: "/tools/meta-tag-generator", label: "Meta tag generator" }, { href: "/tools/serp-preview", label: "SERP preview tool" }],
  },
  {
    slug: "faq-section-draft",
    title: "Draft an FAQ section for a page",
    category: "SEO",
    when: "A page needs an FAQ that answers real questions and can be marked up with FAQ schema.",
    prompt: `Write an FAQ section for this page: [page topic and URL].

Here are real questions customers have asked (from support, comments or search):
"""
[paste questions]
"""

Pick the 6 to 8 most useful ones. For each:
- Rewrite the question the way people actually type it
- Answer in 40 to 70 words, direct answer in the first sentence
- Only use facts from this information: [paste facts about the product, policies, prices]
If a question cannot be answered from the facts, say "needs input" instead of guessing.`,
    check: "Have someone who knows the product confirm every answer, especially about refunds, prices and delivery.",
    adapt: "Use the questions from Google's \"People also ask\" box for your keyword as extra input.",
    links: [{ href: "/tools/faq-schema-generator", label: "FAQ schema generator" }, { href: "/glossary/schema-markup", label: "Schema markup (glossary)" }],
  },
  {
    slug: "seo-content-brief",
    title: "Create an SEO content brief for a writer",
    category: "SEO",
    when: "You are handing a topic to a writer (or yourself) and want a clear brief.",
    prompt: `Create a content brief for a writer.

Main keyword: [keyword]
Related keywords: [list]
Audience: [audience]
Headings from the top 3 ranking pages:
"""
[paste headings]
"""

Include:
1. Search intent and what the reader wants to walk away with
2. Suggested title and H1
3. Outline with H2s and what each section must cover
4. What we can add that the ranking pages do not (an example, a template, a local angle)
5. Internal links to add: [list your relevant pages]
6. Word count range and tone
7. Facts that must be checked and cited`,
    check: "Make sure point 4 is genuinely different. A copy of what already ranks rarely beats it.",
    adapt: "Add a section asking for an answer-first summary at the top, which helps both readers and AI search.",
    links: [{ href: "/glossary/on-page-seo", label: "On-page SEO (glossary)" }],
  },
  {
    slug: "internal-link-suggestions",
    title: "Suggest internal links between pages",
    category: "SEO",
    when: "You have a site with many pages and want them linked sensibly.",
    prompt: `Here is a list of pages on our site with their main topic:

"""
[URL] | [topic]
[URL] | [topic]
"""

Suggest internal links:
1. For each page, the 2 to 4 most relevant other pages to link to
2. A natural anchor text for each link (not just the exact keyword every time)
3. Which pages look like hubs that should link to many others
4. Any page that seems to have no natural place to be linked from`,
    check: "Click through the suggestions as a reader. A link should help the person reading, not just exist for SEO.",
    adapt: "Paste one full article and ask where inside the text a specific link would fit naturally.",
    links: [{ href: "/glossary/internal-linking", label: "Internal linking (glossary)" }],
  },
  {
    slug: "answer-first-section",
    title: "Write answer-first sections for AI search",
    category: "SEO",
    when: "You want a page to be easy for Google, AI Overviews and AI assistants to quote.",
    prompt: `Rewrite the section below so it answers the question "[question]" clearly.

Current text:
"""
[paste]
"""

Rules:
- First sentence directly answers the question in under 30 words
- Then 2 or 3 short paragraphs or a short list with the detail
- Define any term a beginner would not know
- Keep every fact the same; add none
- Suggest one clear subheading phrased as the question`,
    check: "Check the first sentence is correct on its own, because that is the part most likely to be quoted.",
    adapt: "Run this on your top 5 pages by traffic, then compare their search performance over a few months.",
    links: [{ href: "/glossary/aeo", label: "AEO (glossary)" }, { href: "/glossary/geo", label: "GEO (glossary)" }],
  },
  // Performance
  {
    slug: "ad-testing-angles",
    title: "Find new angles to test in ads",
    category: "Performance",
    when: "Your ads are getting tired and you need fresh ideas to test, not random new copy.",
    prompt: `You are a performance marketer. Our product is [product] for [audience].

What we have already tested:
[list angles or ads with their results, for example "discount angle: CTR 0.9%, CPA ₹420"]

Suggest 8 new test angles. For each give:
- The angle in one line
- The customer belief or problem it is based on
- One example headline
- What metric would tell us it worked
- Whether it is a small tweak or a big swing

Rank them by how different they are from what we have already tried.`,
    check: "Remove any angle that relies on a claim you cannot prove. Check the metric suggested matches your campaign goal.",
    adapt: "Feed in customer review themes from the review prompt to get angles grounded in real customer words.",
    links: [{ href: "/glossary/creative-fatigue", label: "Creative fatigue (glossary)" }, { href: "/tools/ab-test-significance", label: "A/B test significance calculator" }],
  },
  {
    slug: "campaign-export-analysis",
    title: "Analyse a campaign export",
    category: "Performance",
    when: "You have a CSV from Meta Ads Manager or Google Ads and need to find what is working.",
    prompt: `Act as a performance marketing analyst. Below is a campaign export from [platform] for [date range]. Goal of the campaign: [goal, for example purchases at under ₹500 CPA].

"""
[paste a sample of rows with headers, no personal data]
"""

1. Explain what each column means in one line
2. Calculate CTR, CPC, CPM, conversion rate, CPA and ROAS for each row where data allows. Show the formula you used
3. Identify the best and worst performers against the goal, and why that might be
4. Point out anything that looks like a tracking problem
5. Suggest 3 actions, each with the reason and the risk

Say clearly where the sample is too small to judge.`,
    check: "Recalculate two or three numbers in a spreadsheet. If the AI's maths is wrong anywhere, redo it all in the sheet.",
    adapt: "Ask it to write the spreadsheet formulas instead, so you can do the calculations yourself and reuse them each week.",
    links: [{ href: "/tools/ad-metrics-calculator", label: "Ad metrics calculator" }, { href: "/tools/roas-break-even", label: "ROAS break-even calculator" }, { href: "/glossary/roas", label: "ROAS (glossary)" }],
  },
  {
    slug: "creative-fatigue-check",
    title: "Check if an ad is getting tired",
    category: "Performance",
    when: "An ad that used to do well is getting worse and you want to know why.",
    prompt: `Here is weekly data for one ad over [number] weeks:

"""
week | spend | impressions | reach | frequency | clicks | CTR | CPA
[paste rows]
"""

1. Describe the trend in plain words
2. Does this look like creative fatigue, audience saturation, a seasonal change, or something else? Explain the signs for each
3. What extra data would confirm it?
4. What would you test next and in what order?`,
    check: "Compare with what changed in that period (budget, targeting, festivals, a competitor sale). The AI does not know these unless you tell it.",
    adapt: "Add a column for any changes you made each week so the analysis can account for them.",
    links: [{ href: "/glossary/frequency", label: "Frequency (glossary)" }],
  },
  {
    slug: "landing-page-review",
    title: "Review a landing page for conversion",
    category: "Performance",
    when: "Ads get clicks but the landing page does not convert.",
    prompt: `Review this landing page copy for conversion. The page is for [offer] and visitors come from [source, for example Instagram ads about X].

Page copy from top to bottom:
"""
[paste text of the page, including buttons]
"""

Score it from 1 to 5 on: match with the ad, clarity of the offer in 5 seconds, proof, handling of doubts, call to action, and mobile readability. For each score, explain why and give one specific fix. Then list the 3 fixes with the biggest likely impact.`,
    check: "Look at the real page on a phone. Text alone does not show speed, layout or how forms behave.",
    adapt: "Paste the ad copy too, so the review checks the promise in the ad matches the page.",
    links: [{ href: "/glossary/landing-page", label: "Landing page (glossary)" }, { href: "/glossary/cro", label: "CRO (glossary)" }],
  },
  {
    slug: "ab-test-plan",
    title: "Plan an A/B test properly",
    category: "Performance",
    when: "You want to test something and need a clear hypothesis and success rule before you start.",
    prompt: `Help me plan an A/B test.

What I want to test: [for example a new headline on the signup page]
Current performance: [for example 2.1% conversion from about 8,000 visitors a month]
Goal metric: [metric]

Write:
1. A hypothesis in the form "If we change X, then Y will happen, because Z"
2. The exact change in version B (only one thing changes)
3. The primary metric and one guardrail metric
4. What I need to calculate before starting (sample size, run time) and which inputs to use
5. Rules for stopping the test and deciding the winner
6. Common mistakes to avoid`,
    check: "Calculate the sample size yourself with a calculator. Do not trust a number the AI estimates in its head.",
    adapt: "After the test, paste the results and ask it to explain them in plain language for your manager.",
    links: [{ href: "/tools/ab-test-significance", label: "A/B test significance calculator" }, { href: "/glossary/statistical-significance", label: "Statistical significance (glossary)" }],
  },
  // Analytics
  {
    slug: "explain-ga4-report",
    title: "Explain a GA4 report in plain English",
    category: "Analytics",
    when: "You are looking at Google Analytics 4 and do not understand what the numbers mean.",
    prompt: `I am new to Google Analytics 4. Here is data from the [report name, for example Traffic acquisition] report for [date range]:

"""
[paste the table]
"""

1. Explain what each column means in one sentence
2. Explain the difference between users, sessions and engaged sessions using this data
3. Tell me 3 things this data shows and 2 things it cannot tell us
4. Suggest 3 questions I should ask next and which GA4 report would answer each`,
    check: "Check definitions against Google's official Analytics Help pages. GA4 changes over time and AI tools may describe older versions.",
    adapt: "Ask it to write a three-line summary of the same data for a manager who has two minutes.",
    links: [{ href: "/glossary/web-analytics", label: "Web analytics (glossary)" }, { href: "/glossary/session", label: "Session (glossary)" }],
  },
  {
    slug: "sql-query-writer",
    title: "Write a SQL query for marketing data",
    category: "Analytics",
    when: "You need data from a database or BigQuery and know roughly what you want but not the syntax.",
    prompt: `Write a SQL query for [database, for example BigQuery, PostgreSQL or MySQL].

Tables and columns:
- [table name]: [column (type)], [column (type)], ...
- [table name]: [column (type)], ...

What I want: [for example orders per city per week for the last 8 weeks, and how many were from first-time customers]

Please:
1. Write the query with comments explaining each part
2. State any assumption you made about the data
3. Explain how I can check the result is right`,
    check: "Run it on a small date range first and compare a few rows with what you can count by hand.",
    adapt: "Ask it to rewrite the query step by step with common table expressions so it is easier to read and debug.",
  },
  {
    slug: "sheets-formula-helper",
    title: "Get the right Google Sheets or Excel formula",
    category: "Analytics",
    when: "You are stuck on a formula for lookups, conditions or dates.",
    prompt: `I am using [Google Sheets or Excel]. My data:
- Column A: [what it contains, for example date]
- Column B: [for example campaign name]
- Column C: [for example spend in rupees]
- Data is in rows 2 to [last row]

I want to: [for example total spend per campaign for the current month in a separate table]

Give me the formula, explain each part in simple words, and tell me what would make it break (blank cells, text instead of numbers, date formats).`,
    check: "Test the formula on rows where you already know the answer before using it across the sheet.",
    adapt: "Ask for a second version using a pivot table or QUERY function, and keep whichever you understand better.",
    links: [{ href: "/ai/automations/lead-scoring-sheet", label: "Lead scoring sheet playbook" }],
  },
  {
    slug: "utm-naming-convention",
    title: "Set up a UTM naming convention",
    category: "Analytics",
    when: "Campaign links are tagged inconsistently and your reports are messy.",
    prompt: `Help me set up a UTM naming convention for [brand]. We run campaigns on [channels, for example Instagram, Meta ads, Google ads, email, WhatsApp, influencers].

Create:
1. Rules for utm_source, utm_medium, utm_campaign, utm_content and utm_term (lowercase, separators, what goes where)
2. A list of allowed values for source and medium
3. A campaign naming pattern with an example for each channel
4. 5 common mistakes this convention prevents`,
    check: "Make sure the medium values match how GA4 groups channels, or traffic can land in \"Unassigned\". Check Google's help page on default channel groups.",
    adapt: "Turn the rules into a shared sheet with dropdowns so nobody types values freehand.",
    links: [{ href: "/tools/utm-builder", label: "UTM builder tool" }, { href: "/glossary/utm-parameters", label: "UTM parameters (glossary)" }, { href: "/ai/automations/utm-link-tracking-sheet", label: "UTM tracking sheet playbook" }],
  },
  {
    slug: "pick-dashboard-kpis",
    title: "Choose KPIs for a dashboard",
    category: "Analytics",
    when: "You are building a report and do not know which numbers matter.",
    prompt: `I am building a dashboard for [audience, for example the marketing manager of a D2C skincare brand]. Their main goal this quarter: [goal].

Channels we run: [list]
Data we have access to: [for example GA4, Meta Ads, Shopify, email tool]

Suggest:
1. One main metric that best reflects the goal, and why
2. 4 to 6 supporting KPIs, each with its formula and data source
3. Which metrics to leave out because they are vanity metrics for this goal
4. A simple layout: what goes at the top, what goes below`,
    check: "Ask the person who will read the dashboard if these numbers help them make decisions. If not, change them.",
    adapt: "Ask it to write a one-line definition for each KPI to put in the dashboard itself.",
    links: [{ href: "/glossary/kpi", label: "KPI (glossary)" }, { href: "/glossary/vanity-metrics", label: "Vanity metrics (glossary)" }],
  },
  {
    slug: "clean-messy-data",
    title: "Clean messy data in a spreadsheet",
    category: "Analytics",
    when: "A sheet has inconsistent city names, dates or duplicate rows.",
    prompt: `My spreadsheet in [Google Sheets or Excel] has these problems:
[for example city names spelled differently ("Bengaluru", "Bangalore", "blr"), dates in two formats, duplicate leads]

Here are 10 sample rows with made-up data in the same format:
"""
[paste]
"""

Give me step by step instructions and formulas to:
1. Standardise the values
2. Fix the formats
3. Find and remove duplicates safely (keep a backup)
4. Check that nothing was lost`,
    check: "Always work on a copy. Compare the row count before and after each step.",
    adapt: "Ask for a short Google Apps Script that does the same cleaning, if you need to repeat it every week.",
  },
  {
    slug: "weekly-report-summary",
    title: "Write a weekly marketing report summary",
    category: "Analytics",
    when: "You have the numbers and need to explain them to your manager in a few lines.",
    prompt: `Here are this week's marketing numbers compared with last week:

"""
metric | this week | last week
[paste]
"""

Context: [anything that happened, for example a sale started, a post went viral, budget was cut]

Write a summary for my manager:
- 3 lines on what happened and why, using the context
- What went well, what needs attention
- 2 recommended actions for next week
Keep it under 150 words. Do not claim reasons I have not given; say "possible reason" if unsure.`,
    check: "Double check the percentage changes. Make sure each reason is something you know, not a guess written confidently.",
    adapt: "Combine it with the weekly GA4 report automation so the numbers arrive automatically.",
    links: [{ href: "/ai/automations/weekly-ga4-looker-report", label: "Weekly GA4 report playbook" }],
  },
  // Strategy
  {
    slug: "positioning-statement",
    title: "Draft a positioning statement",
    category: "Strategy",
    when: "You need to explain who a brand is for and why it is different.",
    prompt: `Help me write a positioning statement for [brand], which sells [product] in [market].

Target customer: [who]
Their main problem: [problem]
Main competitors: [list]
What we genuinely do better: [real strengths]
Proof: [proof]

1. Write 3 versions using the format: For [target], who [need], [brand] is the [category] that [key benefit], because [reason to believe].
2. Critique each one: is it specific, believable and different from competitors?
3. Recommend one and explain why.`,
    check: "Swap your competitor's name into the statement. If it still works, it is not different enough.",
    adapt: "Ask it to turn the chosen statement into three ad headlines to see if it works in real copy.",
    links: [{ href: "/glossary/positioning", label: "Positioning (glossary)" }, { href: "/glossary/value-proposition", label: "Value proposition (glossary)" }],
  },
  {
    slug: "campaign-brief",
    title: "Write a campaign brief",
    category: "Strategy",
    when: "You are planning a campaign and need a one-page brief for the team or an agency.",
    prompt: `Write a one-page campaign brief.

Brand: [brand]
Business goal: [for example increase repeat orders in Pune by the end of the quarter]
Audience: [audience]
Budget range: [range]
Timeline: [dates]
Channels available: [channels]
Must include or avoid: [mandatories]

Sections: background, objective (specific and measurable), audience insight, key message, proof points, channels and role of each, deliverables, success metrics, timeline, risks.

Mark any section where you need more information from me.`,
    check: "Make sure the objective has a number and a date, and that the insight is about the audience, not the product.",
    adapt: "Compare with the free campaign brief generator on Top Funnel and combine the best parts.",
    links: [{ href: "/tools/campaign-brief-generator", label: "Campaign brief generator" }, { href: "/glossary/campaign-brief", label: "Campaign brief (glossary)" }],
  },
  {
    slug: "competitor-teardown",
    title: "Structure a competitor teardown",
    category: "Strategy",
    when: "You need to compare competitors for a case study, interview task or real project.",
    prompt: `I am analysing competitors of [brand] in [category]. Here is what I collected from their websites, social pages and ads (from public sources like the Meta Ad Library):

"""
[paste notes for each competitor]
"""

Create:
1. A comparison table: target audience, main promise, price positioning, key channels, content style, offers
2. What each competitor does well and poorly
3. Gaps no one is filling
4. 3 opportunities for [brand], each with a first small step

Only use my notes. Mark anything you are inferring.`,
    check: "Re-check each competitor's site on the day you present. Offers and prices change often.",
    adapt: "Collect ads from the Meta Ad Library for each competitor first, since that shows what they are actually spending on.",
    links: [{ href: "/ai/automations/competitor-change-monitor", label: "Competitor monitor playbook" }, { href: "/glossary/share-of-voice", label: "Share of voice (glossary)" }],
  },
  {
    slug: "swot-to-actions",
    title: "Turn a SWOT into actions",
    category: "Strategy",
    when: "You have a SWOT analysis but it is just four lists with no decisions.",
    prompt: `Here is a SWOT analysis for [brand]:

Strengths: [list]
Weaknesses: [list]
Opportunities: [list]
Threats: [list]

Turn it into decisions:
1. Two ways to use strengths to grab opportunities
2. Two ways to fix weaknesses that block opportunities
3. Two ways to use strengths to reduce threats
4. One thing to stop doing
Rank them by impact and effort, and say what we would measure for each.`,
    check: "Check each action uses a real strength. Remove anything that needs resources the brand does not have.",
    adapt: "Ask it to write the top action as a short pitch you could present in 2 minutes.",
  },
  {
    slug: "small-launch-plan",
    title: "Plan a small product launch",
    category: "Strategy",
    when: "A small brand or startup is launching something with a limited budget.",
    prompt: `Create a launch plan for [product] by [brand].

Audience: [audience]
Budget: [range]
Team: [for example 1 marketer and 1 designer]
Launch date: [date]
Assets we have: [for example email list of 3,000, Instagram with 5k followers]

Give me a plan for 4 weeks before launch, launch week and 2 weeks after: goals for each phase, channels, content pieces, who does what, and how we will measure success. Keep it realistic for this team size.`,
    check: "Count the content pieces and check the team can actually make them in time.",
    adapt: "Ask for a lean version that uses only owned channels, in case the paid budget is cut.",
    links: [{ href: "/glossary/go-to-market", label: "Go-to-market (glossary)" }, { href: "/tools/marketing-budget-planner", label: "Marketing budget planner" }, { href: "/practice/launch-protein-bar-pune", label: "Practice: launch a protein bar" }],
  },
  {
    slug: "festive-campaign-ideas",
    title: "Brainstorm festive campaign ideas",
    category: "Strategy",
    when: "Diwali, Holi, Eid, Onam, Pongal or a sale season is coming and you need ideas that are not the usual discount post.",
    prompt: `Brainstorm festive campaign ideas for [brand], which sells [product] to [audience] in [regions].

Festival or season: [festival]
Goal: [goal]
Budget: [range]
Brand voice: [voice]

Give 8 ideas across: emotional storytelling, utility (help people with something), community or user-generated content, and offers. For each: the idea in one line, why it fits the festival and the brand, channels, and one risk.
Be respectful of the festival's cultural and religious meaning. Avoid stereotypes.`,
    check: "Ask someone who celebrates the festival to review the ideas. Cultural mistakes in festive campaigns get noticed fast.",
    adapt: "Ask for ideas for a regional festival in a specific state to stand out from national brands.",
    links: [{ href: "/glossary/festive-marketing", label: "Festive marketing (glossary)" }, { href: "/practice/diwali-campaign-sweets", label: "Practice: Diwali campaign" }],
  },
  {
    slug: "content-pillars",
    title: "Define content pillars for a brand",
    category: "Strategy",
    when: "A brand posts randomly and needs a few clear themes.",
    prompt: `Define content pillars for [brand]'s [platform] account.

Brand: [what it does]
Audience: [audience and what they care about]
Business goal of the account: [goal]
Posts that did well: [examples]
Posts that did poorly: [examples]

Suggest 4 pillars. For each: the name, why the audience would care, 5 post ideas, suggested formats, and how often to post it. Then suggest a weekly mix.`,
    check: "Check that each pillar connects to the business goal, not just to what is trending.",
    adapt: "Paste the pillars into the content calendar generator to build a month of posts.",
    links: [{ href: "/glossary/content-pillars", label: "Content pillars (glossary)" }, { href: "/tools/content-calendar-generator", label: "Content calendar generator" }],
  },
  // Job hunt
  {
    slug: "tailor-cv-to-job-post",
    title: "Tailor your CV to a job post",
    category: "Job hunt",
    when: "You found a role you want and need your CV to match what they asked for.",
    prompt: `Here is a job post for [role] at [company]:
"""
[paste the full job post]
"""

Here is my current CV:
"""
[paste your CV text, with your phone number and address removed]
"""

1. List the 8 most important skills and requirements in the job post
2. For each, show where my CV already proves it, or say "missing"
3. Rewrite my summary and up to 6 bullet points to match the job better, using strong action verbs and numbers already in my CV
4. Suggest which keywords to include naturally

Do not add any skill, tool, project or result I have not mentioned.`,
    check: "Read every rewritten line and ask yourself: can I explain this in an interview with an example? If not, change it back.",
    adapt: "For a missing skill, ask for a small weekend project that would let you honestly add it.",
    links: [{ href: "/cv-templates", label: "Free CV templates" }, { href: "/blog/digital-marketing-fresher-resume-no-experience", label: "Fresher resume guide" }],
  },
  {
    slug: "mock-interview",
    title: "Run a mock marketing interview",
    category: "Job hunt",
    when: "You have an interview coming up and want to practise answering out loud.",
    prompt: `Act as an interviewer for a [role, for example social media executive] at [type of company]. I am a [fresher or student] and this is the job post:
"""
[paste job post]
"""

Interview me one question at a time. Wait for my answer before asking the next one.
- Mix questions about me, marketing basics, a short case question, and tools
- After each answer, give feedback: what was good, what was missing, and a stronger way to say it
- After 8 questions, give me an overall score out of 10 and my top 3 areas to improve.`,
    check: "Real interviewers are less predictable. Use this for practice, and also practise with a friend or mentor.",
    adapt: "Use voice mode in the assistant app if it has one, so you practise speaking instead of typing.",
    links: [{ href: "/blog/marketing-interview-questions-for-freshers", label: "Marketing interview questions" }, { href: "/practice", label: "Practice cases" }],
  },
  {
    slug: "cold-email-to-hiring-manager",
    title: "Write a cold email or LinkedIn message to a hiring manager",
    category: "Job hunt",
    when: "You want to reach out to someone at a company you want to work for.",
    prompt: `Write a short cold email to [person's role, for example the brand manager] at [company].

About me: [student or fresher, what you studied, one or two real projects]
Why this company: [something specific you noticed, for example a recent campaign]
What I am asking for: [for example a 15 minute chat or to be considered for an internship]
Proof: [a link to my portfolio or one piece of work]

Rules: under 120 words, one specific compliment about their work, one clear ask, no flattery or desperation. Give 3 subject line options. Also give a version under 300 characters for a LinkedIn connection note.`,
    check: "Make the specific detail truly specific. If the email could be sent to any company, rewrite it.",
    adapt: "Ask for a polite follow-up message to send if there is no reply after a week.",
    links: [{ href: "/blog/how-to-get-digital-marketing-job-as-fresher-india", label: "How to get a marketing job as a fresher" }, { href: "/jobs", label: "Marketing jobs" }],
  },
  {
    slug: "portfolio-case-study",
    title: "Write up a portfolio case study",
    category: "Job hunt",
    when: "You did a project, internship task or practice case and want to present it well.",
    prompt: `Help me write a portfolio case study from my notes:
"""
[paste what you did, the problem, your approach, tools used and results]
"""

Structure: title, one-line summary, the problem, my role, approach (3 to 5 steps), what I made, results (only real ones; if no results, say what I would measure), what I learned, what I would do differently.

Keep it under 400 words. Make it easy to skim with short headings. Do not exaggerate results or my role.`,
    check: "Every number must be real and something you can explain. If it was a practice project, say so clearly.",
    adapt: "Ask for a 60 word version to use in your CV and LinkedIn featured section.",
    links: [{ href: "/portfolio", label: "Build your portfolio on Top Funnel" }, { href: "/blog/build-marketing-portfolio-with-no-experience", label: "Portfolio with no experience" }],
  },
  {
    slug: "star-interview-answers",
    title: "Shape your stories into STAR interview answers",
    category: "Job hunt",
    when: "You have experiences from college, internships or projects and need to tell them well.",
    prompt: `Here are 3 experiences from my college, internship or projects:
1. [experience]
2. [experience]
3. [experience]

For each, write an interview answer using the STAR format (situation, task, action, result) in under 120 words. Then tell me which common interview questions each story can answer (for example "tell me about a time you handled a deadline").

Keep my words where possible. Do not add results I did not mention.`,
    check: "Practise saying them out loud. If an answer sounds memorised, keep the structure and use your own words.",
    adapt: "Ask what follow-up questions an interviewer might ask about each story, and prepare for those.",
  },
  {
    slug: "linkedin-headline-about",
    title: "Write your LinkedIn headline and About section",
    category: "Job hunt",
    when: "Your LinkedIn profile is empty or just says \"Student at ...\".",
    prompt: `Write a LinkedIn headline and About section for me.

Who I am: [student or fresher, course, college or city]
What marketing work I want: [for example performance marketing or content]
Real skills and tools: [list]
Projects or experience: [list with one line each]
Something personal that shows who I am: [optional]

Give 5 headline options under 220 characters, and an About section of 150 to 220 words written in first person, friendly and specific. End with what I am looking for and how to reach me.`,
    check: "Remove buzzwords like \"passionate\", \"dynamic\" and \"results-driven\" unless a real example backs them up.",
    adapt: "Ask for a shorter bio version you can reuse on your Top Funnel portfolio page.",
    links: [{ href: "/portfolio", label: "Top Funnel portfolio" }],
  },
];

export const promptBySlug = (slug: string) => PROMPTS.find((p) => p.slug === slug);
export const promptPath = (slug: string) => `/ai/prompts/${slug}`;
export const categoryId = (c: PromptCategory) => c.toLowerCase().replace(/[^a-z]+/g, "-");

/** Three or four other prompts: same category first, then neighbours in list order. */
export function relatedPrompts(slug: string, n = 4) {
  const p = promptBySlug(slug);
  if (!p) return [];
  const others = PROMPTS.filter((x) => x.slug !== slug);
  return [...others.filter((x) => x.category === p.category), ...others.filter((x) => x.category !== p.category)].slice(0, n);
}
