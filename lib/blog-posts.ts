// Blog posts for /blog and /blog/[slug]. Written for marketing freshers in India.
// No salary figures, statistics or quotes on purpose: everything here is practical guidance
// that stays true without a source.

export type BlogSection = { h: string; p: string[]; list?: string[] };
export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  answer: string;
  sections: BlogSection[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const POSTS: BlogPost[] = [
  // 1
  {
    slug: "how-to-get-digital-marketing-job-as-fresher-india",
    title: "How to Get a Digital Marketing Job as a Fresher in India",
    description:
      "A step-by-step plan to land your first digital marketing job in India with no experience: pick a role, learn one tool well, build proof and apply smartly.",
    date: "2026-12-19",
    tags: ["Freshers", "Job search", "Digital marketing"],
    answer:
      "To get a digital marketing job as a fresher in India, pick one role such as SEO, performance or social media, learn the one or two tools that role uses daily, build two or three small projects with real results, and apply to startups and agencies with a short resume that leads with that proof.",
    sections: [
      {
        h: "Why do freshers struggle to get hired in digital marketing?",
        p: [
          "Most freshers apply as generalists. The resume says digital marketing, lists ten tools and a few certificates, and has nothing that shows the person has actually done the work. Hiring managers see hundreds of these and cannot tell them apart.",
          "The fix is not more certificates. It is narrowing down to one role, getting good enough at its core tasks to talk about them in detail, and showing proof. A fresher who has run one small Meta ads campaign and can explain what went wrong will beat a fresher with five course badges.",
        ],
      },
      {
        h: "Step 1: Pick one role to aim for",
        p: [
          "Digital marketing is a group of jobs, not one job. Each has different daily work, different tools and different entry points. Choose the one that fits how you like to work, and aim your resume, projects and applications at it.",
        ],
        list: [
          "SEO: research, writing briefs, fixing pages, reading Google Search Console. Good if you are patient and like detail.",
          "Performance marketing: running paid ads on Google and Meta, managing budgets, reading numbers daily. Good if you like quick feedback.",
          "Content marketing: writing blogs, newsletters, scripts and landing pages. Good if you write clearly and fast.",
          "Social media: planning posts, making short videos, replying to comments, tracking reach. Good if you already live on Instagram or LinkedIn.",
          "CRM and lifecycle: email, WhatsApp and push campaigns to existing users. Good if you like systems and segments.",
        ],
      },
      {
        h: "Step 2: Learn the tools that role uses every day",
        p: [
          "Every role has two or three tools that come up in every interview. Learn those properly instead of skimming fifteen. For SEO, that is Google Search Console, a keyword tool and Google Sheets. For performance, it is Meta Ads Manager, Google Ads and GA4. For content, it is a CMS like WordPress, Google Docs and basic SEO. For social, it is Canva or a video editor, the native analytics in each app and a scheduling tool.",
          "Properly means you can open the tool in an interview and do a task while explaining what you are doing. Free courses get you started, but the learning comes from using the tool on something real.",
        ],
      },
      {
        h: "Step 3: Build proof with small, real projects",
        p: [
          "Proof is what separates you from other applicants. It does not need to be big. It needs to be real and explained clearly: what you tried, what happened and what you learned.",
          "Good options for freshers include running the Instagram page of a local business for a month, writing and ranking a few blog posts on a site you own, running a small paid campaign with your own money for a friend's shop, or setting up GA4 on a college event page and reporting what you found. Write each one up as a one-page case study with screenshots.",
        ],
      },
      {
        h: "Step 4: Write a resume that leads with that proof",
        p: [
          "Keep it to one page. Put a short summary at the top that names the role you want. Then a projects section above education, because your projects are the strongest thing you have. Each line should say what you did and what changed, in numbers where you have them.",
          "List tools by what you did with them, not as a cloud of logos. Link your case studies. Remove anything that does not help you get this specific job.",
        ],
      },
      {
        h: "Step 5: Apply where freshers actually get hired",
        p: [
          "Campus placements help if your college has marketing recruiters, but many do not. Off campus, the best entry points are agencies and early-stage startups. Agencies hire freshers in batches and train them across clients. Startups give you more ownership but expect you to learn on your own.",
          "Search LinkedIn and Naukri with role titles like digital marketing executive, SEO executive, social media executive and marketing associate. Filter by entry level. Check startup career pages directly, because many small teams post only there or on LinkedIn. Do not ignore roles in tier-2 cities or remote roles; there is often less competition.",
          "Send fewer, better applications. For each one, read the company's marketing for ten minutes and add one line to your message about something specific you noticed.",
        ],
      },
      {
        h: "Step 6: Prepare for the interview like it is a work sample",
        p: [
          "Fresher interviews in marketing usually test three things: do you understand the basics of the role, can you think through a simple problem, and do you actually care about this company. Prepare a short walkthrough of each project, revise the core metrics for your role, and look at the company's website, ads and social pages before the call.",
          "Many companies give a short assignment. Treat it seriously, keep it clear and submit on time. A neat, honest assignment often matters more than the interview itself.",
        ],
      },
      {
        h: "What should you do if you are not getting replies?",
        p: [
          "If you have sent many applications and heard nothing, the problem is usually the resume or the targeting, not the market. Ask a working marketer to look at your resume for two minutes. Check that the role on your resume matches the role you are applying for. Swap generic lines for project results.",
          "Meanwhile, keep building. A paid or unpaid internship, freelance work for a small business, or one more strong project all add to your proof and give you something new to talk about.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I get a digital marketing job without a marketing degree?",
        a: "Yes. Most marketing teams in India hire based on skills and proof of work rather than the degree name. Engineers, commerce and arts graduates all move into marketing roles.",
      },
      {
        q: "Is an internship necessary before a full-time job?",
        a: "Not always, but it helps a lot. An internship gives you real work to talk about and often turns into a full-time offer at the same company.",
      },
      {
        q: "Should I join a paid digital marketing course?",
        a: "Only if it gives you live projects and real feedback. Many of the tool skills are taught well by free courses from Google, Meta and HubSpot.",
      },
      {
        q: "Are agency jobs good for freshers?",
        a: "Agencies are a good place to start because you work across several clients and learn quickly. The pace can be demanding, so ask about team size and working hours in the interview.",
      },
      {
        q: "How long does it take to get the first job?",
        a: "It depends on your city, the role you target and how much proof you have. Focusing on one role and building two or three solid projects usually shortens the search.",
      },
    ],
    related: ["/jobs", "/cv-templates/digital-marketing-executive", "/careers"],
  },

  // 2
  {
    slug: "digital-marketing-fresher-resume-no-experience",
    title: "Fresher Digital Marketing Resume With No Experience",
    description:
      "What to put on a digital marketing resume when you have no work experience: summary, projects, tools, certifications and layout, with fresher examples.",
    date: "2026-12-19",
    tags: ["Resume", "Freshers", "Digital marketing"],
    answer:
      "On a digital marketing fresher resume with no experience, lead with projects instead of jobs. Write a two-line summary naming the role you want, list two or three projects with what you did and what changed, show tools by how you used them, and keep education and certifications short, all on one page.",
    sections: [
      {
        h: "What do recruiters look at first on a fresher resume?",
        p: [
          "Recruiters scan a fresher resume quickly. They check the role you are aiming for, whether you have done anything practical, and whether the resume is clear. If the top third of the page does not answer those, most will move on.",
          "That is why the order matters more than the design. Put the most convincing thing you have near the top. For most freshers, that is a project, an internship or freelance work, not the degree.",
        ],
      },
      {
        h: "The layout that works for freshers",
        p: [
          "Use one page, one column, a clean font and clear headings. Fancy two-column designs with icons and skill bars often break when an applicant tracking system reads them, and they waste space. Save it as a PDF with your name in the file name.",
        ],
        list: [
          "Name, phone, email, city, LinkedIn and a portfolio link",
          "Summary: two lines naming the role and your strongest proof",
          "Projects or experience: two to four entries with results",
          "Skills and tools: grouped by what you used them for",
          "Education: degree, college, year",
          "Certifications: only the relevant ones, one line each",
        ],
      },
      {
        h: "How to write a summary that is not generic",
        p: [
          "Skip lines like passionate, hardworking marketer seeking a challenging role. Every resume has them. Instead, say what role you want and the one thing that makes you credible for it.",
          "A good fresher summary reads something like: Fresher aiming for an SEO executive role. Built and grew a personal blog on budget travel through keyword research and on-page fixes, and tracked progress in Search Console. Change the details to match your own work, but keep that structure: role, what you did, how you measured it.",
        ],
      },
      {
        h: "What counts as a project when you have no job?",
        p: [
          "Almost anything where you did real marketing work and can show what happened. It does not need to be paid or large. It needs to be yours and honest.",
        ],
        list: [
          "Running social media for a college club, fest or society",
          "Managing Instagram or Google Business Profile for a local shop or family business",
          "A personal blog or YouTube channel you tried to grow",
          "A small ad campaign with your own money for a friend's product",
          "A marketing teardown of a brand, with clear recommendations",
          "Email or WhatsApp campaigns you ran for an event",
          "Freelance work found through friends, family or freelance platforms",
        ],
      },
      {
        h: "How to write each project line",
        p: [
          "Use the pattern action, method, result. Start with a verb, say how you did it, and end with what changed. If you have numbers, use them. If the numbers are small, use them anyway; honesty reads better than vague claims.",
          "Weak: Handled social media for college fest. Better: Planned and posted a three-week Instagram calendar for the college fest, mixing reels and stories, and tracked which formats drove the most profile visits. Even better if you add the actual change you saw.",
          "Keep each project to two or three lines. Add a link to a case study or a folder of screenshots so the recruiter can check.",
        ],
      },
      {
        h: "How to list tools and skills",
        p: [
          "Do not paste a long list of every tool you have heard of. Interviewers will ask about anything on the page. Group tools by use and list only what you have actually touched.",
          "For example: Analytics: GA4, Google Search Console, Google Sheets. Ads: Meta Ads Manager, Google Ads. Content: WordPress, Canva, Google Docs. That tells the reader what you can do in one glance.",
          "Soft skills like communication and teamwork do not need their own section. Show them through projects instead.",
        ],
      },
      {
        h: "Should you include certifications?",
        p: [
          "Yes, but keep them short and relevant. One line each, with the issuer. Free certifications like Google Analytics through Skillshop or HubSpot's inbound marketing course show you took the initiative, but they will not get you hired alone. Put them below projects, never above.",
          "Remove certifications that have nothing to do with the role. A long list can make it look like you collected badges instead of doing work.",
        ],
      },
      {
        h: "Common mistakes that get fresher resumes rejected",
        p: [
          "Most rejected fresher resumes share the same problems, and all of them are easy to fix.",
        ],
        list: [
          "No clear target role, or a different role on the resume than in the job post",
          "Objective statements and generic adjectives at the top",
          "Skill bars or star ratings that mean nothing",
          "Photos, date of birth, marital status and other personal details that are not needed",
          "Two or three pages for a fresher",
          "Spelling mistakes, especially in brand and tool names",
          "No links to any work",
        ],
      },
    ],
    faq: [
      {
        q: "Should a fresher resume be one page?",
        a: "Yes. One page is enough for a fresher and makes it easier for recruiters to find your strongest points quickly.",
      },
      {
        q: "Do I need a different resume for each job?",
        a: "Keep one base resume per role type, such as SEO or social media. For each application, adjust the summary and reorder projects to match the job post.",
      },
      {
        q: "Should I add my college projects that are not marketing?",
        a: "Only if they show a skill the role needs, like data analysis or writing. Otherwise leave them out to keep the page focused.",
      },
      {
        q: "Is it okay to include unpaid or volunteer work?",
        a: "Yes. Unpaid work for a club, NGO or small business counts as experience if you did real marketing tasks. Describe it the same way you would describe a job.",
      },
      {
        q: "Do I need a portfolio link on my resume?",
        a: "It helps a lot. A simple Google Drive folder or Notion page with your case studies lets recruiters see your work instead of taking your word for it.",
      },
    ],
    related: [
      "/cv-templates",
      "/cv-templates/digital-marketing-executive",
      "/cv-templates/social-media-executive",
      "/jobs",
    ],
  },

  // 3
  {
    slug: "marketing-interview-questions-for-freshers",
    title: "Marketing Interview Questions for Freshers and How to Answer",
    description:
      "Common marketing interview questions for freshers in India, what the interviewer is really checking, and how to structure strong, honest answers to each.",
    date: "2026-12-19",
    tags: ["Interviews", "Freshers"],
    answer:
      "Marketing interviews for freshers usually cover why marketing, a walkthrough of your projects, basic metrics like CTR, CPC and conversion rate, a simple case such as launching a product, and questions about the company. Answer with a clear structure, real examples from your own work, and honest limits where you have not done something yet.",
    sections: [
      {
        h: "What are interviewers really checking in a fresher round?",
        p: [
          "Nobody expects a fresher to know everything. Interviewers are checking whether you understand the basics of the role, whether you can think through a problem in a sensible order, whether you have done any real work, and whether you will learn fast once you join.",
          "That means the best answers are structured and specific. Say what you would do first, second and third. Use your own projects as examples. When you do not know something, say so and explain how you would find out.",
        ],
      },
      {
        h: "Questions about you and your motivation",
        p: [
          "These usually come first. Keep answers under two minutes and connect them to the job.",
        ],
        list: [
          "Tell me about yourself. Give a short version: your background, how you got into marketing, one project you are proud of and why you applied here.",
          "Why marketing? Name a specific moment or project that made you choose it. Avoid saying you are creative without an example.",
          "Why this company? Mention something real you noticed in their ads, content, app or social pages, and what you would like to work on.",
          "Where do you see yourself in a few years? Keep it about skills and responsibility in the same field, not a different career.",
        ],
      },
      {
        h: "Questions about your projects",
        p: [
          "This is where most freshers win or lose. Expect the interviewer to pick one item on your resume and go deep. They want to know what you did yourself, how you decided what to do, and what you learned.",
          "Prepare a short story for each project: the goal, what you did, what happened, and what you would change now. If something did not work, say so. Explaining a failure clearly is often more convincing than claiming a success.",
          "Be careful with numbers. If you put a number on your resume, you should know how you measured it and where the data came from.",
        ],
      },
      {
        h: "Basic metric and concept questions",
        p: [
          "You will usually get a few definition questions. Do not just recite definitions; add when the metric matters and what can make it misleading.",
        ],
        list: [
          "CTR: clicks divided by impressions. It shows whether the ad or result is attractive, not whether it brings customers.",
          "CPC and CPM: cost per click and cost per thousand impressions. Explain that a cheap click is useless if it does not convert.",
          "Conversion rate: conversions divided by visitors or clicks. Mention that you need to define what counts as a conversion first.",
          "CAC and LTV: the cost to get a customer and the value a customer brings over time. A business is healthy when the second is comfortably above the first.",
          "Organic vs paid traffic: free traffic from search and social vs traffic you pay for through ads.",
          "Funnel: the steps from first seeing a brand to buying, such as awareness, consideration, conversion and retention.",
        ],
      },
      {
        h: "Role-specific questions you should expect",
        p: [
          "For SEO roles: how does Google decide what to rank, what is on-page vs off-page SEO, how would you find keywords for a new page, what would you check if traffic suddenly dropped. Walk through Search Console as your first stop.",
          "For performance roles: how would you set up a Meta campaign for a new D2C product, what would you do if CPC rose sharply, how do you decide when to pause an ad. Talk about audiences, creatives and budget in that order.",
          "For content and social roles: how do you decide what to post, how do you measure if content worked, how would you repurpose one blog into social posts. Bring an example you made.",
        ],
      },
      {
        h: "Case questions and how to structure them",
        p: [
          "A common fresher case is: how would you market our product to college students in a tier-2 city, or how would you launch this app with a small budget. There is no single right answer. The interviewer wants to see your thinking.",
          "Use a simple structure. First, ask one or two clarifying questions about the goal and budget. Then describe the audience. Then pick two or three channels and say why. Then say how you would measure success and what you would do after the first two weeks. Saying out loud what you would test, and how, shows good judgement.",
        ],
      },
      {
        h: "How to handle assignments",
        p: [
          "Many Indian startups and agencies give a take-home task: a social calendar, a keyword plan, a campaign plan or a teardown. Ask how much time they expect you to spend and stick close to it.",
          "Keep the output clean and short. Start with a summary of your recommendation, then the detail. State your assumptions. Submit on time. If you use AI tools to help, make sure every line reflects your own thinking, because the next round will ask about it.",
        ],
      },
      {
        h: "Questions to ask at the end",
        p: [
          "Always have two or three questions ready. They show interest and help you judge the job.",
        ],
        list: [
          "What would a good first three months look like in this role?",
          "Who would I work with day to day, and who would review my work?",
          "Which channels matter most to the team right now?",
          "How does the team share learnings from what worked and what did not?",
        ],
      },
    ],
    faq: [
      {
        q: "How should I prepare the night before a marketing interview?",
        a: "Revise your project stories, look at the company's website, ads and social pages, and prepare two questions to ask. Sleep matters more than cramming definitions.",
      },
      {
        q: "What if I do not know the answer to a question?",
        a: "Say you have not worked on it yet, then explain how you would approach it or find out. Interviewers prefer honesty to a confident guess.",
      },
      {
        q: "Do freshers get case questions in marketing interviews?",
        a: "Often, yes, especially at startups and for growth or brand roles. They are usually simple launch or channel questions meant to test structure, not deep knowledge.",
      },
      {
        q: "How long should my answers be?",
        a: "Aim for one to two minutes for most answers. Give the short version first and offer to go deeper if the interviewer wants detail.",
      },
      {
        q: "Should I bring my portfolio to the interview?",
        a: "Yes. Keep links ready to share on screen or in chat, and be ready to walk through one project in a few minutes.",
      },
    ],
    related: ["/careers", "/careers/performance-marketer", "/careers/seo-specialist", "/jobs"],
  },

  // 4
  {
    slug: "seo-vs-performance-marketing-vs-content-for-freshers",
    title: "SEO vs Performance Marketing vs Content: Which Should You Pick?",
    description:
      "A plain comparison of SEO, performance marketing and content marketing for freshers in India: the daily work, skills, entry routes and who each role suits.",
    date: "2026-12-19",
    tags: ["Career choice", "SEO", "Performance marketing", "Content"],
    answer:
      "Pick SEO if you are patient and like research and detail, performance marketing if you like numbers, budgets and fast feedback, and content if you write well and enjoy explaining things. All three hire freshers in India. Try a small project in each for a week before choosing.",
    sections: [
      {
        h: "Why this choice matters for your first job",
        p: [
          "Freshers often apply to all three at once with the same resume. That rarely works, because each role is hired for different skills and the interview questions are different. Choosing one gives your resume, projects and preparation a clear direction.",
          "The choice is not permanent. Many marketers start in one and move to another within a few years. Skills overlap, and knowing how the other two work makes you better at your own.",
        ],
      },
      {
        h: "What does an SEO fresher actually do?",
        p: [
          "SEO is about getting a website to show up in search results for the right searches without paying for ads. As a fresher, you will spend your time on keyword research, writing content briefs for writers, checking pages for issues like missing titles or slow loading, building internal links and reporting on traffic from Google Search Console.",
          "Results come slowly. A change you make today might show up in rankings weeks later. That suits people who are patient, organised and like solving puzzles. It also increasingly includes making content easy for AI answer engines to quote, which rewards clear, direct writing.",
        ],
        list: [
          "Core tools: Google Search Console, GA4, a keyword tool, Google Sheets, a site crawler",
          "Who hires freshers: agencies, SaaS companies, publishers, edtech and D2C brands",
          "Good starting project: build a small site or blog and try to rank a few pages",
        ],
      },
      {
        h: "What does a performance marketing fresher actually do?",
        p: [
          "Performance marketing means running paid ads where every rupee is tracked against a result, like a sale, an install or a lead. As a fresher, you will help set up campaigns on Meta and Google, upload creatives, check spend and results every day, pause ads that are not working and prepare reports.",
          "Feedback is fast. You can see within a day whether an ad is working. That suits people who like numbers and do not mind pressure, because real money is involved and mistakes show up quickly.",
        ],
        list: [
          "Core tools: Meta Ads Manager, Google Ads, GA4, Google Sheets",
          "Who hires freshers: performance agencies, D2C brands, apps, fintech and edtech",
          "Good starting project: run a small campaign with your own money for a friend's product and report the results honestly",
        ],
      },
      {
        h: "What does a content marketing fresher actually do?",
        p: [
          "Content marketing is about creating useful writing, video or audio that brings in the right audience and builds trust. As a fresher, you will write blog posts, newsletters, social captions, landing page copy and sometimes video scripts. You will work closely with SEO and design teams.",
          "Good content roles need clear, simple writing more than fancy vocabulary. You need to research a topic, understand who you are writing for and explain things so they are easy to act on.",
        ],
        list: [
          "Core tools: Google Docs, a CMS like WordPress, basic SEO tools, Canva",
          "Who hires freshers: SaaS companies, startups, agencies, media and edtech",
          "Good starting project: write five strong articles on one topic and publish them on your own blog or LinkedIn",
        ],
      },
      {
        h: "How do you decide which fits you?",
        p: [
          "Ask yourself a few honest questions. Do you enjoy writing for long stretches? Content is likely a fit. Do you like checking numbers and changing things quickly? Try performance. Do you like digging into why something works and fixing many small things? SEO might suit you.",
          "Then test it. Spend one week on a tiny project in each: write and publish one article, do keyword research for one page, and set up a small ad campaign or at least build one in Ads Manager without publishing. Notice which one you kept thinking about after you stopped working.",
        ],
      },
      {
        h: "How do the career paths differ?",
        p: [
          "SEO can lead to senior SEO, technical SEO, content strategy or growth roles. Performance marketing often leads to senior performance roles, growth marketing or marketing management at D2C and app companies. Content can lead to content lead, brand, product marketing or editorial roles.",
          "All three paths open up over time to broader marketing leadership. The skill that ties them together is understanding what your customers search for, click on and read, and being able to measure it.",
        ],
      },
      {
        h: "Can you learn more than one?",
        p: [
          "Yes, and you should, eventually. But for your first job, depth beats breadth. Become clearly good at one, and understand the basics of the other two. An SEO fresher who can write well, or a performance fresher who understands landing page content, stands out.",
        ],
      },
    ],
    faq: [
      {
        q: "Which of the three is easiest for a fresher to get into?",
        a: "It depends on your skills. Content is easier if you already write well, performance is easier if you can show a real campaign, and SEO is easier if you have a site you grew.",
      },
      {
        q: "Is SEO still a good career with AI search?",
        a: "Yes. Search is changing, but companies still need people who understand how content gets found, including in AI answers. The role is adapting, not disappearing.",
      },
      {
        q: "Do I need coding for SEO or performance marketing?",
        a: "Not to start. Basic HTML helps in SEO, and spreadsheet skills help in performance. You can learn more technical skills on the job.",
      },
      {
        q: "Can I switch roles later?",
        a: "Yes. Many marketers move between these roles in their first few years. The skills overlap, so switching is easier than it looks.",
      },
    ],
    related: [
      "/careers/seo-specialist",
      "/careers/performance-marketer",
      "/careers/content-marketer",
      "/careers",
    ],
  },

  // 5
  {
    slug: "build-marketing-portfolio-with-no-experience",
    title: "How to Build a Marketing Portfolio With No Experience",
    description:
      "Marketing portfolio projects you can finish in one month with no job: what to build for SEO, ads, content and social, and how to present each one simply.",
    date: "2026-12-19",
    tags: ["Portfolio", "Freshers", "Projects"],
    answer:
      "To build a marketing portfolio with no experience, pick two or three projects you can finish in a month, such as growing a small blog, running a tiny ad campaign, managing a local business's Instagram or writing a brand teardown. Document each as a one-page case study with the goal, what you did, results and lessons.",
    sections: [
      {
        h: "Why a portfolio matters more than certificates",
        p: [
          "Certificates show you studied. A portfolio shows you can do the work. When two freshers apply for the same role, the one who can share a link and say here is what I tried and what happened usually gets the call.",
          "A portfolio also makes interviews easier. Instead of answering abstract questions, you can walk through something real you did. That gives you confidence and gives the interviewer something specific to ask about.",
        ],
      },
      {
        h: "What makes a good portfolio project?",
        p: [
          "A good project is small enough to finish, real enough to have results, and close enough to the job you want. It does not need a big brand or a big budget. It needs a clear goal, honest numbers and a short explanation of your thinking.",
          "Pick projects that match your target role. If you want an SEO job, do SEO projects. If you want social media, do social projects. One strong relevant project beats five random ones.",
        ],
      },
      {
        h: "Projects for SEO roles",
        p: [
          "SEO projects take time to show results, so start these first.",
        ],
        list: [
          "Start a small blog on a niche you know, publish a handful of posts based on keyword research and track impressions in Google Search Console.",
          "Do an SEO audit of a local business website: titles, page speed, mobile view, Google Business Profile. Share a prioritised fix list.",
          "Write a content brief for a competitive keyword, including search intent, headings, questions to answer and internal links.",
        ],
      },
      {
        h: "Projects for performance marketing roles",
        p: [
          "Paid projects need a little money, but a small budget is enough to learn and to show your process.",
        ],
        list: [
          "Run a small Meta ads campaign for a friend's or family member's product. Test two or three creatives and report what worked.",
          "Build a full campaign structure in Google Ads or Meta Ads Manager for a real brand, with audiences, ad copy and budget split, without publishing it.",
          "Analyse a brand's ads using the Meta Ad Library and write what they seem to be testing and why.",
        ],
      },
      {
        h: "Projects for content and social roles",
        p: [
          "Content and social projects are the easiest to start because you only need time.",
        ],
        list: [
          "Write five strong articles on one topic and publish them on LinkedIn, Medium or your own site.",
          "Manage Instagram for a local cafe, salon, gym or college club for a month. Plan a calendar, post consistently and track reach and profile visits.",
          "Make a series of short videos explaining one topic, and note which ones performed better and why.",
          "Rewrite a brand's landing page or email and explain each change you made.",
        ],
      },
      {
        h: "Projects that work for any marketing role",
        p: [
          "Some projects show general marketing thinking and fit almost any application.",
        ],
        list: [
          "A brand teardown: pick an Indian brand and review its website, ads, social, email and app onboarding, then suggest three improvements.",
          "A competitor comparison: compare two brands in the same category on messaging, channels and pricing pages.",
          "A launch plan: write a simple go-to-market plan for a new product, with audience, channels, budget split and how you would measure success.",
        ],
      },
      {
        h: "A one-month plan you can follow",
        p: [
          "Week one: choose your target role and pick two projects. Set up whatever you need, like a blog, an ads account or permission from a local business. Start the slow project first.",
          "Week two and three: do the work. Publish, post, run ads, collect data. Keep notes and screenshots as you go, because you will forget the details later.",
          "Week four: write up each project as a case study. Add a teardown or launch plan as a third piece if you have time. Put everything in one place and link it on your resume and LinkedIn.",
        ],
      },
      {
        h: "How to present each project",
        p: [
          "Keep every case study to one page or one short scroll. Use the same structure each time so it is easy to read: the goal, what you did, what happened, and what you would do differently next time. Add screenshots of real dashboards where you can.",
          "Write the case study for a busy reader. Put the result in the first line, not the last. Use plain words instead of jargon, and explain any number you show: what it measures, the time period and where it came from. If you worked with someone else, say which parts were yours.",
          "Host it somewhere simple. A Notion page, a Google Drive folder with clear file names, or a basic personal site all work. What matters is that the link opens easily on a phone and the work is clear. Never fake numbers or screenshots; interviewers will ask questions that expose it.",
        ],
      },
    ],
    faq: [
      {
        q: "How many projects should a fresher portfolio have?",
        a: "Two to four strong projects are enough. Quality and relevance to the role matter more than the number.",
      },
      {
        q: "What if my project did not get good results?",
        a: "Include it anyway and explain what you learned. Showing clear thinking about a failed test is valuable and honest.",
      },
      {
        q: "Can I use a real brand in my portfolio?",
        a: "Yes, for teardowns and plans based on public information. Make it clear the work is your own analysis and not done for the brand.",
      },
      {
        q: "Do I need a personal website?",
        a: "No. A well-organised Notion page or Google Drive folder works fine for most fresher roles.",
      },
      {
        q: "How do I find a local business that will let me run its marketing?",
        a: "Start with people you already know: family businesses, a friend's shop, your gym or a cafe you visit. Offer a fixed, short trial, such as one month of Instagram posts, and agree on what you will measure before you begin.",
      },
    ],
    related: [
      "/careers/content-marketer",
      "/careers/social-media-manager",
      "/cv-templates/content-marketing-executive",
      "/cv-templates",
    ],
  },

  // 6
  {
    slug: "remote-marketing-jobs-from-india",
    title: "Remote Marketing Jobs From India: How to Find and Land Them",
    description:
      "How to find remote marketing jobs from India, including roles at global companies that pay in USD: where to search, how to apply and what to set up first.",
    date: "2026-12-19",
    tags: ["Remote jobs", "Job search", "Global roles"],
    answer:
      "To land a remote marketing job from India, build a portfolio that shows independent work, target remote-friendly roles on LinkedIn, startup job boards and company career pages, write clear async-friendly applications, and be ready for written tasks. Global roles paying in USD often hire Indians as contractors, so understand invoicing and tax before you start.",
    sections: [
      {
        h: "What kinds of remote marketing roles hire from India?",
        p: [
          "Remote roles for marketers from India come in a few forms. Indian startups that work fully remote or hybrid, agencies that serve clients across cities, and global companies, often SaaS startups, that hire marketers in India to work with teams in other time zones.",
          "Common remote roles include content writing and content marketing, SEO, social media management, marketing operations, email and CRM, paid ads management and marketing analytics. Roles that produce clear, measurable output are easier to do remotely, so they are posted remote more often.",
        ],
      },
      {
        h: "Is a remote job realistic for a fresher?",
        p: [
          "It is harder than an in-office job, but possible. Remote teams expect you to work independently, manage your own time and communicate clearly in writing. A fresher with no track record is a bigger risk for them.",
          "You can reduce that risk by showing you already work this way. A portfolio of projects you did on your own, a blog or newsletter you publish regularly, or freelance work with clients you never met in person all prove you can deliver without supervision. Some freshers start with a remote internship or freelance work and turn it into a full-time role.",
        ],
      },
      {
        h: "Where to find remote marketing jobs",
        p: [
          "Search in several places and set up alerts so you see new posts early.",
        ],
        list: [
          "LinkedIn: use the remote filter and search for role titles plus India, and follow remote-first companies",
          "Naukri and other Indian job boards: filter for work from home or remote",
          "Startup job platforms such as Wellfound, which list many remote and early-stage roles",
          "Company career pages of SaaS and tech companies you like, especially those known for remote work",
          "Marketing communities, newsletters and Slack or Discord groups where members share openings",
          "Freelance platforms for building a client history first",
        ],
      },
      {
        h: "How to stand out in a remote application",
        p: [
          "Remote hiring managers read a lot of written applications, so your writing is part of the test. Keep your message short, specific and easy to scan. Say which role you want, link your best work, and explain in one or two lines why you fit this company.",
          "Show that you understand the product. Sign up, read their blog, look at their ads, and mention one specific idea. For global companies, show you understand their audience, which may be in the US, UK or Europe, not India.",
          "Make sure your LinkedIn profile, portfolio and resume all match. Remote recruiters often check all three before replying.",
        ],
      },
      {
        h: "What remote interviews usually look like",
        p: [
          "Remote hiring often has more written and take-home steps than in-office hiring. Expect a short screening call, a written assignment such as a content piece, an SEO plan or a campaign plan, and one or two video interviews.",
          "Be on time across time zones. Double-check the meeting time in your own time zone, test your internet and microphone, and use a quiet room. These basics matter more for remote roles because they show how you will work every day.",
        ],
      },
      {
        h: "Working with global companies that pay in USD",
        p: [
          "Many global companies hire people in India as independent contractors rather than employees. Some use an employer-of-record service, which employs you in India on their behalf. Ask which one applies before you accept, because it changes how you are paid, what benefits you get and what paperwork you handle.",
          "As a contractor, you will usually send invoices and receive payment through a bank transfer or a payment platform. You are responsible for your own tax filing. Speak to a chartered accountant early so you understand how foreign income is taxed and documented in India, and keep records of every payment.",
          "Also check the contract for notice period, working hours overlap with the team, who owns the work you create and how payments are scheduled.",
        ],
      },
      {
        h: "Habits that help you keep a remote job",
        p: [
          "Getting the job is half the work. Remote teams judge you by your output and your communication, so build good habits from day one.",
        ],
        list: [
          "Share short written updates on what you did, what is next and where you are stuck",
          "Reply within a reasonable time during your agreed working hours",
          "Write things down: decisions, processes and results",
          "Ask clear questions early instead of guessing",
          "Protect your overlap hours with the team and keep your calendar up to date",
        ],
      },
      {
        h: "Red flags to watch for",
        p: [
          "Remote job posts attract scams. Be careful with any listing that asks you to pay a fee, buy equipment through them, share bank login details or move the conversation to personal messaging apps before a proper interview. Real companies do not charge you to apply. Check the company's website and LinkedIn page and look for real employees before you share personal documents.",
        ],
      },
    ],
    faq: [
      {
        q: "Can freshers get remote marketing jobs from India?",
        a: "Yes, but it is harder than office roles. A strong portfolio, clear writing and proof that you can work independently make a big difference.",
      },
      {
        q: "Which marketing roles are most often remote?",
        a: "Content writing, SEO, social media management, email and CRM, and marketing operations are posted as remote most often because their output is easy to review.",
      },
      {
        q: "How do I get paid by a foreign company as a contractor?",
        a: "Usually through invoices paid by bank transfer or a payment platform. Talk to a chartered accountant about tax and paperwork before your first payment.",
      },
      {
        q: "Do remote jobs have notice periods?",
        a: "Many do. Check the contract for notice terms on both sides, especially for contractor roles where terms vary.",
      },
      {
        q: "How do I avoid remote job scams?",
        a: "Never pay to apply, never share bank logins and verify the company through its website and real employees on LinkedIn.",
      },
    ],
    related: ["/jobs", "/careers/content-marketer", "/careers/seo-specialist", "/cv-templates"],
  },

  // 7
  {
    slug: "convert-marketing-internship-to-full-time-job",
    title: "How to Convert a Marketing Internship Into a Full-Time Job",
    description:
      "How to turn a marketing internship into a full-time offer or PPO in India: what managers look for, how to own results and when to ask about conversion.",
    date: "2026-12-19",
    tags: ["Internships", "Freshers", "PPO"],
    answer:
      "To convert a marketing internship into a full-time job, ask early what conversion depends on, take ownership of one clear piece of work, share results in short written updates, ask for feedback regularly and act on it, and raise the full-time conversation with your manager well before the internship ends.",
    sections: [
      {
        h: "How do internship conversions usually work in India?",
        p: [
          "Some companies run structured programmes where interns are evaluated for a pre-placement offer, or PPO, at the end. Others, especially startups and agencies, convert interns informally when there is budget and a good fit. In both cases, the decision is usually made by your manager and their manager, based on your work and the team's needs.",
          "It helps to know which kind of company you are in. On day one or in the first week, ask politely whether interns are considered for full-time roles and what the team looks for. Most managers respect the question and it gives you a clear target.",
        ],
      },
      {
        h: "What managers look for before making an offer",
        p: [
          "Managers want to know that hiring you full-time will make their life easier. They look for a few simple signals.",
        ],
        list: [
          "Reliability: you deliver what you said, on time, without reminders",
          "Ownership: you take a task from start to finish and care about the result",
          "Learning speed: you do not make the same mistake twice",
          "Communication: you share updates and raise problems early",
          "Attitude: you are easy to work with and ask good questions",
        ],
      },
      {
        h: "The first two weeks: set yourself up",
        p: [
          "Use the first two weeks to understand the business and the team. Learn the product, the customers, the main channels and the metrics your team is judged on. Read past reports and campaign results if you can access them.",
          "Learn how work gets done, too. Find out which tools the team uses, where files live, how approvals work and who signs off on content or spend. Small things like naming files properly and following the team's formats save your manager time, and they notice.",
          "Agree with your manager on what success looks like for your internship. Ask what one or two outcomes would make them happy by the end. Write it down and share it back so you are both clear.",
        ],
      },
      {
        h: "Own one piece of work end to end",
        p: [
          "Interns who convert usually have one thing they clearly owned. It might be the company's Instagram reels, a set of SEO pages, a weekly email, a campaign report or a competitor tracker. Ask for something small enough to own fully and visible enough to matter.",
          "Once you have it, treat it as yours. Plan it, do it, measure it and suggest improvements without being asked. That shift from doing tasks to owning outcomes is what makes managers see you as a full-time hire.",
        ],
      },
      {
        h: "Make your work visible without showing off",
        p: [
          "In busy teams, good work can go unnoticed. Send a short weekly update to your manager: what you did, what the results were, what you learned and what you plan next. Keep it to a few lines.",
          "When something works, share the numbers simply. When something does not, share that too with what you would try next. Managers trust interns who report honestly more than interns who only report good news.",
        ],
      },
      {
        h: "Ask for feedback and act on it",
        p: [
          "Do not wait for the final review to learn how you are doing. Every couple of weeks, ask your manager what you should do more of and what you should change. Then actually change it, and mention later that you did.",
          "This is one of the clearest signals of learning speed, and it gives your manager specific things to say about you when they argue for your offer.",
        ],
      },
      {
        h: "When and how to ask about a full-time role",
        p: [
          "Raise it a few weeks before your internship ends, not on the last day. Keep it simple: say you have enjoyed the work, you would like to continue full-time, and ask what the process is and whether there is anything you should focus on to be considered.",
          "If the answer is not yet, ask what would change it. If there is no budget for a role, ask whether they can extend the internship or refer you to other teams or companies. A good manager will often help even when they cannot hire you themselves.",
        ],
      },
      {
        h: "If you do not get an offer",
        p: [
          "Not getting an offer is common and often has nothing to do with your work. Budgets change and teams freeze hiring. Leave on good terms, ask for a LinkedIn recommendation and a reference, and collect the results of your work for your portfolio, following whatever confidentiality rules the company has.",
          "Your internship is now real experience. Put it at the top of your resume, write up your best project as a case study and start applying with much stronger proof than you had before.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a PPO?",
        a: "A PPO, or pre-placement offer, is a full-time job offer given to an intern before or instead of the regular campus placement process.",
      },
      {
        q: "Can I ask for a full-time role during an unpaid internship?",
        a: "Yes. Ask politely a few weeks before the end, explain what you have done and ask what the process looks like.",
      },
      {
        q: "Does the stipend affect my chances of conversion?",
        a: "No. Conversion depends on your work, the team's needs and budget, not on the stipend you received as an intern.",
      },
      {
        q: "What if my manager leaves during my internship?",
        a: "Ask who will review your work and share your goals and results with them quickly so your progress is not lost.",
      },
      {
        q: "Should I accept a PPO before campus placements finish?",
        a: "That depends on your college's placement rules and how much you want the role. Many colleges restrict students who accept a PPO from sitting for other companies, so check the policy first.",
      },
    ],
    related: ["/jobs", "/careers/growth-marketer", "/careers/brand-manager", "/cv-templates"],
  },

  // 8
  {
    slug: "marketing-certifications-worth-it-for-freshers",
    title: "Which Marketing Certifications Are Worth It for Freshers?",
    description:
      "An honest guide to Google, HubSpot, Meta and other marketing certifications for freshers in India: which ones help, which are optional and how to use them.",
    date: "2026-12-19",
    tags: ["Certifications", "Freshers", "Learning"],
    answer:
      "The marketing certifications most worth it for freshers are the free ones tied to tools you will use: Google Analytics and Google Ads through Skillshop, HubSpot Academy courses, and Meta Blueprint learning. They help you learn and show initiative, but they do not replace projects. Paid certificates are worth it only if they include real projects and feedback.",
    sections: [
      {
        h: "Do certifications actually help you get a marketing job?",
        p: [
          "Certifications help in a limited way. They show you took the initiative to learn, they teach the basic language of a tool, and some recruiters use them as a simple filter for fresher roles. What they do not do is prove you can do the work.",
          "Think of certifications as a supporting line on your resume, not the main event. A fresher with one relevant certification and two real projects is far stronger than a fresher with ten certificates and no projects.",
        ],
      },
      {
        h: "Google certifications through Skillshop",
        p: [
          "Google offers free certifications through its Skillshop platform, including Google Analytics and several Google Ads certifications such as Search, Display and Video. They are free to study and take, and they expire after a period, so you renew them online.",
          "These are worth doing if your target role uses those tools. The Google Analytics certification is useful for almost any digital role because GA4 comes up everywhere. Google Ads certifications are useful for performance marketing and agency roles, where some teams expect them.",
          "Keep in mind that these exams test knowledge of the tool, not judgement. Passing one tells a recruiter you know where the settings are, not that you can run a profitable campaign. That is why pairing each certification with a small project matters.",
          "The real value comes when you use the tool alongside the course. Use the GA4 demo account Google provides to practise reports while you study.",
        ],
      },
      {
        h: "HubSpot Academy",
        p: [
          "HubSpot Academy offers free courses and certifications on inbound marketing, content marketing, email marketing, social media and more. They are well structured and good for understanding marketing concepts and how a funnel fits together.",
          "These are worth it for content, email, CRM and B2B marketing roles, and as a general foundation for freshers who are new to marketing. They are less useful for performance or SEO roles, where hands-on tool work matters more.",
        ],
      },
      {
        h: "Meta Blueprint",
        p: [
          "Meta Blueprint offers free online courses on Facebook and Instagram advertising. Meta also runs certification exams that are proctored and carry a fee, so check the current terms on the Meta Blueprint site before you register.",
          "The free courses are worth doing if you want performance or social media roles. Whether to pay for the exam depends on your situation. For most freshers, running even a small real campaign in Ads Manager and documenting it will do more for your application than the paid exam.",
        ],
      },
      {
        h: "Other free options worth knowing",
        p: [
          "Several marketing tool companies run free academies that are useful for specific roles.",
        ],
        list: [
          "Semrush Academy and Ahrefs courses for SEO and keyword research",
          "Google Search Central documentation for understanding how Google search works",
          "LinkedIn Marketing Labs for LinkedIn ads and B2B marketing",
          "Canva Design School for basic design skills for social and content roles",
        ],
      },
      {
        h: "When is a paid course or certificate worth it?",
        p: [
          "Paid courses in India range from short online programmes to long institute courses. Some are good; many repackage free material. A paid course is worth considering only if it gives you things you cannot easily get for free.",
        ],
        list: [
          "Live projects with real budgets or real clients",
          "Regular feedback from working marketers on your work",
          "A small cohort where you can ask questions and get answers",
          "Honest, verifiable outcomes, such as alumni you can contact on LinkedIn",
        ],
      },
      {
        h: "Red flags in marketing courses",
        p: [
          "Be careful with courses that promise guaranteed placements, push you to pay quickly with limited-time discounts, list dozens of tools in a short time, or cannot connect you with past students. Ask for the syllabus, the names of trainers and a chance to speak with alumni before you pay. Check reviews from people outside the course's own website.",
        ],
      },
      {
        h: "How to show certifications on your resume",
        p: [
          "Keep them in a short section below projects and experience. One line each, with the certificate name and issuer, and the year if relevant. Remove expired or unrelated ones.",
          "Avoid putting certification logos or badges in the header of your resume. They take space and often break applicant tracking systems. On LinkedIn, add them to the Licenses and Certifications section, where recruiters expect to find them.",
          "Better still, connect them to work. If you did the Google Analytics certification, mention a project where you used GA4. That turns a badge into evidence and gives the interviewer something to ask about.",
        ],
      },
    ],
    faq: [
      {
        q: "Is the Google Analytics certification free?",
        a: "Yes. Google offers the Google Analytics certification free through Skillshop. It needs to be renewed after it expires.",
      },
      {
        q: "Are HubSpot certifications recognised by Indian companies?",
        a: "Many marketing teams know HubSpot Academy, especially in SaaS and B2B. It helps as a supporting line, but projects matter more.",
      },
      {
        q: "Should I pay for the Meta certification exam as a fresher?",
        a: "It is optional. The free Blueprint courses plus one real, documented campaign usually help your application more than the paid exam.",
      },
      {
        q: "How many certifications should a fresher have?",
        a: "Two or three relevant ones are enough. More than that adds little and can distract from your projects.",
      },
      {
        q: "Do certifications replace experience?",
        a: "No. They show you have learned the basics. Projects, internships and freelance work show you can do the job.",
      },
      {
        q: "Which certification should I do first?",
        a: "Start with the one tied to the tool your target role uses most. For most digital roles that is Google Analytics, since GA4 comes up in SEO, performance, content and growth work.",
      },
    ],
    related: [
      "/careers/performance-marketer",
      "/careers/marketing-analyst",
      "/cv-templates/digital-marketing-executive",
      "/careers",
    ],
  },
  // 9
  {
    slug: "marketing-portfolio-website-for-free",
    title: "How to build a marketing portfolio website for free (and what to put in it)",
    description:
      "Build a free marketing portfolio website as a student or fresher in India: which free options to use, the six things to include, how to write each project and where to share the link.",
    date: "2026-12-19",
    tags: ["Portfolio", "Freshers", "Projects"],
    answer:
      "You can build a marketing portfolio website for free with a one-page builder such as the Top Funnel portfolio, Notion, Google Sites or Canva websites. Put a one-line headline naming the role you want, two to four projects written as short case studies with goals, actions and results, your tools, certificates and a clear way to contact you.",
    sections: [
      {
        h: "Do you really need a portfolio website as a fresher?",
        p: [
          "You do not need a fancy website, but you do need one link that shows your work. A resume has space for one line per project. A portfolio page has space for the context, the screenshots and the reasoning that actually convince a hiring manager.",
          "A single link is also easier to share. You can put it in your resume header, your LinkedIn featured section, your cold emails and your WhatsApp messages to seniors. One link that always shows your latest work is better than five PDFs sent at different times.",
        ],
      },
      {
        h: "Free ways to build a portfolio website",
        p: [
          "Pick the option you will actually keep updated. The best portfolio is the one that is live and current, not the one with the nicest animation.",
        ],
        list: [
          "Top Funnel portfolio: a free one-page portfolio built for marketing students. Add projects, results, skills and certificates, then share your public link. You can also switch on open to work so recruiters can find you on the talent page.",
          "Notion: free, quick and easy to edit. Publish a page to the web and share the link. Good if you already use Notion for notes.",
          "Google Sites: free and simple, works well on phones, and is easy to connect to Google Drive files and Slides decks.",
          "Canva websites: good if you want a visual layout and already design in Canva. Keep text readable and do not let design hide the content.",
          "A free blog platform such as WordPress.com or Medium: useful if your portfolio is mostly writing samples.",
        ],
      },
      {
        h: "What to put on a marketing portfolio website",
        p: [
          "Keep it to one page if you can. A recruiter should understand who you are and what you have done within a minute of scrolling.",
        ],
        list: [
          "Headline: one line with the role you want and your strongest skill, for example 'Aspiring performance marketer who has run small Meta ad campaigns for local businesses'.",
          "Short intro: two or three lines about your background and what kind of team you want to join.",
          "Projects: two to four case studies. This is the most important section, so put it near the top.",
          "Tools: grouped by what you did with them, such as 'GA4: set up events and built a weekly report'.",
          "Certificates: only the relevant ones, with links that can be verified.",
          "Contact: email, LinkedIn and a line saying what roles and cities you are open to.",
        ],
      },
      {
        h: "How to write each project so it reads like real work",
        p: [
          "Use the same simple structure for every project so the reader knows where to look. Keep each one to a short paragraph per part and add one or two screenshots.",
          "Goal: what you were trying to achieve and for whom. What you did: the specific actions, tools and decisions. Result: what changed, in numbers if you have them, and over what time period. What you learned: what you would do differently next time.",
          "Be honest about scale. Growing a cafe's Instagram from a small base, or getting a few dozen clicks from a tiny ad budget, is perfectly fine for a fresher. What impresses people is clear thinking and honest reporting, not big numbers.",
        ],
      },
      {
        h: "What if you do not have projects yet?",
        p: [
          "Start one this week. Good no-budget options include a brand teardown of an Indian D2C brand, an SEO audit of a local business website, a 30-day content experiment on your own LinkedIn or Instagram, or a mock campaign plan with a full brief. The Top Funnel practice cases give you realistic briefs to work from if you want a starting point.",
          "Two finished projects beat five half-done ones. Finish, write it up, publish, then start the next one.",
        ],
      },
      {
        h: "Common mistakes that make portfolios look weak",
        p: [],
        list: [
          "Only listing certificates with no projects.",
          "Long paragraphs about passion with no evidence of work.",
          "Screenshots with no explanation of what the reader should notice.",
          "Claiming results you cannot explain in an interview.",
          "Broken links, private Google Drive files or pages that only work on desktop.",
          "Not updating it for months after you finish new work.",
        ],
      },
      {
        h: "Where to share your portfolio link",
        p: [
          "Put the link in your resume header next to your email, in the LinkedIn featured section, in your LinkedIn about section and in every cold email or application message. When you reach out to someone, mention one specific project from it instead of just pasting the link.",
        ],
      },
    ],
    faq: [
      {
        q: "Do I need to buy a domain name for my portfolio?",
        a: "No. A free link from a portfolio builder, Notion or Google Sites is fine for freshers. A custom domain is nice to have later but does not change how recruiters judge your work.",
      },
      {
        q: "How many projects should a fresher portfolio have?",
        a: "Two to four well explained projects are enough. Quality and clarity matter more than the count.",
      },
      {
        q: "Can I include college projects and competitions?",
        a: "Yes, if they involved real marketing work such as research, a campaign plan or measurable results. Explain your own part clearly if it was a group project.",
      },
      {
        q: "Should I include a photo?",
        a: "It is optional. A clear, simple photo can make the page feel personal, but it does not replace good project write-ups.",
      },
      {
        q: "Can I show client work from an internship?",
        a: "Usually yes, but ask your manager first and hide anything confidential, such as exact revenue or internal dashboards. You can describe results as percentages or ranges if needed.",
      },
    ],
    related: ["/portfolio", "/talent", "/practice", "/blog/build-marketing-portfolio-with-no-experience", "/cv-templates"],
  },

  // 10
  {
    slug: "digital-marketing-projects-for-students",
    title: "Digital marketing projects for students: 10 ideas you can do this month with no budget",
    description:
      "Ten digital marketing project ideas for students in India that need no budget, with what to do, what to measure and how to show each one in your portfolio.",
    date: "2026-12-19",
    tags: ["Projects", "Portfolio", "Freshers"],
    answer:
      "The best digital marketing projects for students are small, real and finishable in a month: audit a local business's SEO, run a 30-day content experiment, build a newsletter, plan a mock campaign with a full brief, or set up tracking and a simple report. Pick one that matches the role you want and write it up as a case study.",
    sections: [
      {
        h: "What makes a good student marketing project?",
        p: [
          "A good project has a clear goal, a real audience, something you can measure and a deadline. It does not need money. It needs you to make decisions, do the work and report honestly on what happened.",
          "Match the project to the job you want. If you want SEO roles, do an SEO project. If you want performance roles, do something with ads, landing pages or tracking. Hiring managers look for evidence of the specific job, not general enthusiasm.",
        ],
      },
      {
        h: "10 no-budget project ideas",
        p: [
          "Each of these can be finished in two to four weeks alongside college. The role in brackets is the one it suits best.",
        ],
        list: [
          "1. SEO audit of a local business website (SEO): check titles, meta descriptions, page speed, mobile view and Google Business Profile. Write ten prioritised fixes.",
          "2. Write and publish three blog posts targeting long-tail keywords (SEO, content): track impressions and clicks in Google Search Console over a few weeks.",
          "3. A 30-day LinkedIn or Instagram content experiment (social, content): post on a fixed schedule, test two formats and report what got more engagement.",
          "4. Start a small newsletter (content, CRM): pick a niche, publish weekly for a month, and track open and click rates.",
          "5. Brand teardown of an Indian D2C brand (brand, growth): study its website, ads, social and pricing, then suggest three improvements.",
          "6. Mock paid campaign plan (performance): write a full brief with audience, budget split, creatives, UTM links and the metrics you would watch.",
          "7. Ad library research (performance, brand): collect ten ads from one category in the Meta Ad Library and explain the hooks, offers and formats they use.",
          "8. GA4 setup on a site you control (analytics, growth): set up events, mark a key event and build a simple weekly report in Looker Studio.",
          "9. Email welcome flow for a real or imaginary brand (CRM, lifecycle): write three to five emails, test subject lines and explain the logic.",
          "10. Run the marketing for a college fest or club event (generalist): plan, track sign-ups with UTM links and report what drove registrations.",
        ],
      },
      {
        h: "How to measure a project with no budget",
        p: [
          "You can still measure a lot without spending money. Google Search Console and GA4 are free. Instagram and LinkedIn give you built-in analytics. Newsletter tools show open and click rates. A simple Google Form plus UTM links tells you where sign-ups came from.",
          "Before you start, write down what success looks like. For example: 'Get 100 people to register for the fest through Instagram and WhatsApp, and find out which channel brought more.' That one sentence makes your write-up much stronger.",
        ],
      },
      {
        h: "How to write up the project",
        p: [
          "Use four headings: goal, what I did, results and what I learned. Add screenshots of dashboards or posts, and a line on what you would do next. Keep it to one page or one portfolio section.",
          "If the results were weak, say so and explain why. Interviewers often find an honest failure with clear lessons more convincing than a vague success.",
        ],
      },
      {
        h: "Which project should you start with?",
        p: [
          "If you are unsure which role you want, start with the college event or the brand teardown. Both touch several areas and help you find what you enjoy. If you already know your target role, pick the project tagged with it above and finish it before starting a second one.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I do these projects in a group?",
        a: "Yes, but make your own part clear in the write-up. Interviewers will ask what you personally did.",
      },
      {
        q: "Do I need a website to do an SEO project?",
        a: "Not for an audit. For a ranking project, a free blog on WordPress.com, Blogger or a similar platform is enough to learn the basics.",
      },
      {
        q: "Is a mock campaign as good as a real one?",
        a: "A real campaign is stronger, but a well reasoned mock plan still shows how you think. Make it specific, with numbers you can justify.",
      },
      {
        q: "How many projects do I need before applying?",
        a: "Two solid projects are enough to start applying. Keep building while you apply.",
      },
      {
        q: "Can I use AI tools for these projects?",
        a: "Yes, for research and first drafts. Edit everything yourself and be ready to explain every decision in an interview.",
      },
    ],
    related: ["/practice", "/portfolio", "/tools/campaign-brief-generator", "/tools/utm-builder", "/resources"],
  },

  // 11
  {
    slug: "what-is-utm-tracking-for-freshers",
    title: "What is UTM tracking and how should freshers use it?",
    description:
      "UTM tracking explained simply for marketing students and freshers: what the five UTM parameters mean, a worked example, naming rules and the mistakes to avoid.",
    date: "2026-12-19",
    tags: ["Analytics", "Freshers", "Digital marketing"],
    answer:
      "UTM tracking means adding small tags to the end of a link so tools like GA4 can tell where a visitor came from. The tags are utm_source, utm_medium, utm_campaign and optionally utm_content and utm_term. Freshers should use UTMs on every link they share in campaigns, keep the naming consistent and check the results in GA4.",
    sections: [
      {
        h: "Why UTM tracking matters",
        p: [
          "Without UTMs, a lot of traffic shows up in analytics with vague labels, and you cannot tell which post, email or WhatsApp message actually brought people in. With UTMs, you can say which channel and which piece of content worked, which is exactly what managers ask in every campaign review.",
          "UTMs are one of the easiest skills to show in an interview. Building clean links and explaining how you read the report signals that you care about measurement, not just posting.",
        ],
      },
      {
        h: "The five UTM parameters explained",
        p: [],
        list: [
          "utm_source: where the traffic comes from, such as instagram, linkedin, newsletter or whatsapp.",
          "utm_medium: the type of channel, such as social, email, cpc or referral.",
          "utm_campaign: the name of the campaign, such as diwali_sale_2026 or fest_registrations.",
          "utm_content: which version or placement, such as reel_1, story_link or header_button. Useful for comparing creatives.",
          "utm_term: mostly used for paid search keywords. Many freshers can skip it.",
        ],
      },
      {
        h: "A worked example",
        p: [
          "Say you are promoting registrations for a college marketing fest on Instagram, LinkedIn and WhatsApp. Your registration page is example.com/register. An Instagram story link could look like this: example.com/register?utm_source=instagram&utm_medium=social&utm_campaign=fest_2026&utm_content=story_1.",
          "Make one link for each place you share it. After a week, open GA4, go to the traffic acquisition report and look at session source, medium and campaign. If, for example, WhatsApp brought more registrations than Instagram, you know where to focus the next push.",
        ],
      },
      {
        h: "Naming rules that keep your data clean",
        p: [
          "Most UTM problems come from inconsistent names. Instagram, instagram and IG show up as three different sources in reports. Agree on a few simple rules and write them in a shared sheet.",
        ],
        list: [
          "Use lowercase for everything.",
          "Use underscores or hyphens instead of spaces, and pick one.",
          "Keep a fixed list of sources and mediums and reuse them.",
          "Name campaigns with a topic and year or month, such as summer_offer_2026.",
          "Log every link you create in one spreadsheet with the date and owner.",
        ],
      },
      {
        h: "Mistakes freshers make with UTMs",
        p: [],
        list: [
          "Adding UTMs to internal links on your own website. This overwrites the original source of the visit.",
          "Using different spellings for the same source.",
          "Forgetting UTMs on emails and WhatsApp messages, which then show up as direct traffic.",
          "Sharing very long UTM links in captions. Use a link shortener or link in bio tool that keeps the parameters.",
          "Never checking the report after the campaign.",
        ],
      },
      {
        h: "How to show UTM skills on your resume and portfolio",
        p: [
          "Instead of listing 'UTM tracking' as a skill, describe what you did with it. For example: 'Built UTM links for a college fest campaign across three channels and used GA4 to report which channel drove the most registrations.' Add a screenshot of your UTM sheet and the GA4 report to your portfolio.",
        ],
      },
    ],
    faq: [
      {
        q: "Do UTMs affect SEO?",
        a: "Using UTMs on links you share in social, email and ads does not hurt SEO. Avoid using them on internal links within your own site.",
      },
      {
        q: "Are UTM parameters case sensitive?",
        a: "Yes, in most analytics tools. That is why using lowercase everywhere is the safest rule.",
      },
      {
        q: "Do I need UTMs for Google Ads?",
        a: "Google Ads can tag clicks automatically when it is linked to GA4. You still need UTMs for most other platforms and for links you share manually.",
      },
      {
        q: "Where do I see UTM data in GA4?",
        a: "Look in the traffic acquisition report and change the dimension to session source, session medium or session campaign.",
      },
      {
        q: "Is there a free UTM builder?",
        a: "Yes. The Top Funnel UTM builder lets you build clean links and keeps the naming consistent.",
      },
    ],
    related: ["/tools/utm-builder", "/glossary/utm-parameters", "/glossary/attribution-model", "/glossary/web-analytics", "/careers/marketing-analyst"],
  },

  // 12
  {
    slug: "performance-marketing-metrics-for-beginners",
    title: "Performance marketing for beginners: the metrics that matter (CTR, CPC, CPA, ROAS)",
    description:
      "The performance marketing metrics every beginner should know, explained with one simple worked example: CPM, CTR, CPC, conversion rate, CPA and ROAS, plus how they connect.",
    date: "2026-12-19",
    tags: ["Performance marketing", "Freshers", "Analytics"],
    answer:
      "The core performance marketing metrics are CTR (clicks divided by impressions), CPC (spend divided by clicks), conversion rate (conversions divided by clicks), CPA (spend divided by conversions) and ROAS (revenue divided by spend). Together they tell you whether ads are being seen, clicked, converting and earning back more than they cost.",
    sections: [
      {
        h: "Why these metrics matter",
        p: [
          "Performance marketing is about spending money on ads and getting measurable results back. Every decision, such as pausing an ad, changing a creative or moving budget, is based on these numbers. In interviews for performance roles, you will almost always be asked to define and calculate them.",
          "The key idea is that each metric covers one step of the journey. If you know which step is weak, you know what to fix.",
        ],
      },
      {
        h: "The metrics, one by one",
        p: [],
        list: [
          "Impressions: how many times the ad was shown.",
          "CPM (cost per thousand impressions): spend divided by impressions, times 1,000. Tells you how expensive it is to reach people.",
          "CTR (click-through rate): clicks divided by impressions. Tells you how interesting the ad is to the people seeing it.",
          "CPC (cost per click): spend divided by clicks.",
          "Conversion rate: conversions divided by clicks. Tells you how well the landing page and offer work.",
          "CPA (cost per acquisition): spend divided by conversions. Tells you what each sale, lead or sign-up costs.",
          "ROAS (return on ad spend): revenue divided by spend. Tells you how much revenue each rupee of ads brought back.",
        ],
      },
      {
        h: "A worked example with round numbers",
        p: [
          "These numbers are illustrative only. Imagine a campaign spends ₹10,000, gets 1,00,000 impressions, 1,000 clicks and 50 purchases, with ₹30,000 in revenue.",
          "CPM is ₹10,000 divided by 1,00,000, times 1,000, which is ₹100. CTR is 1,000 divided by 1,00,000, which is 1%. CPC is ₹10,000 divided by 1,000, which is ₹10. Conversion rate is 50 divided by 1,000, which is 5%. CPA is ₹10,000 divided by 50, which is ₹200. ROAS is ₹30,000 divided by ₹10,000, which is 3, often written as 3x.",
          "You can check your own calculations with the Top Funnel ad metrics calculator.",
        ],
      },
      {
        h: "How the metrics connect",
        p: [
          "The metrics multiply into each other. CPA equals CPC divided by conversion rate. So in the example, ₹10 divided by 5% gives ₹200. This means you can lower CPA in two ways: get cheaper clicks, usually by improving the ad and its CTR, or convert more clicks, usually by improving the landing page or offer.",
          "When results drop, walk down the chain. Did CPM rise? Did CTR fall? Did conversion rate fall? The first metric that changed usually points to the cause.",
        ],
      },
      {
        h: "Is a 3x ROAS good?",
        p: [
          "It depends on the profit margin. A business only makes money from ads if the margin on the revenue covers the ad spend. A simple way to estimate break-even ROAS is 1 divided by the gross margin. If, for example, a product has a 40% margin, break-even ROAS is 1 divided by 0.4, which is 2.5. Anything above that is profitable on the first order, before other costs.",
          "This is why there is no universal good ROAS or good CTR. Always compare against the business's margin, its past results and its goal. The ROAS break-even calculator on Top Funnel works this out for you.",
        ],
      },
      {
        h: "Metrics beginners often confuse",
        p: [],
        list: [
          "ROAS vs ROI: ROAS uses revenue and ad spend only. ROI looks at profit after all costs.",
          "Reach vs impressions: reach is unique people, impressions count repeat views.",
          "CPA vs CAC: CPA is per conversion on a campaign. CAC is the total cost to acquire a customer across all marketing and sales.",
          "CTR vs conversion rate: CTR is about the ad. Conversion rate is about what happens after the click.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a good CTR for Meta or Google ads?",
        a: "There is no single number. It varies by platform, industry, placement and audience. Compare against the account's own past results and improve from there.",
      },
      {
        q: "Should freshers learn Google Ads or Meta Ads first?",
        a: "Either works. Many Indian D2C and app teams lean on Meta, while lead generation and service businesses often rely on Google Search. Check which one appears more in the job posts you want.",
      },
      {
        q: "What is the difference between CPA and CPL?",
        a: "CPL is cost per lead, used when the goal is a form fill or enquiry. CPA is a broader term for cost per any chosen action, including purchases.",
      },
      {
        q: "Do I need Excel for performance marketing?",
        a: "Yes. Most daily reporting happens in Google Sheets or Excel. Learn basic formulas, pivot tables and charts.",
      },
      {
        q: "How do I practise without an ad budget?",
        a: "Use the worked example above with different numbers, study ads in the Meta Ad Library, and try the ROAS budget split case on the practice page.",
      },
    ],
    related: ["/tools/ad-metrics-calculator", "/tools/roas-break-even", "/careers/performance-marketer", "/practice/roas-budget-split", "/glossary/roas"],
  },

  // 13
  {
    slug: "tell-me-about-a-campaign-you-ran-no-experience",
    title: "How to answer 'tell me about a campaign you ran' with no experience",
    description:
      "A simple structure to answer 'tell me about a campaign you ran' in a marketing interview when you are a fresher with no job experience, with an example answer.",
    date: "2026-12-19",
    tags: ["Interviews", "Freshers"],
    answer:
      "If you have never run a paid campaign, talk about any project where you tried to get a specific group of people to do something: a college event, a club page, a personal content experiment or a mock campaign. Use a clear structure: the goal, the audience, what you did, what happened in numbers and what you learned.",
    sections: [
      {
        h: "What the interviewer is really asking",
        p: [
          "This question is not only about experience. The interviewer wants to see whether you think like a marketer: do you start from a goal, do you know your audience, do you make choices on purpose and do you measure what happened. A small project explained with that logic often beats a big brand name with a vague answer.",
          "So the real task is to pick the right story and tell it in a structured way.",
        ],
      },
      {
        h: "What counts as a campaign when you are a fresher",
        p: [
          "A campaign is any planned effort to get a specific audience to take an action within a period of time. That includes much more than paid ads.",
        ],
        list: [
          "Promoting a college fest, workshop or club event.",
          "Growing a personal or club Instagram or LinkedIn page over a month.",
          "Selling something for a family business or a friend's small shop.",
          "A newsletter or blog you grew with a plan.",
          "A competition entry where you built a full campaign plan.",
          "A mock campaign you planned in detail for a real brand.",
        ],
      },
      {
        h: "A simple structure: goal, audience, action, result, learning",
        p: [
          "Keep the answer to about two minutes. Spend most of the time on what you did and why.",
        ],
        list: [
          "Goal: what you wanted to achieve, ideally a number and a deadline.",
          "Audience: who you were targeting and what you knew about them.",
          "Action: the channels, messages and choices you made, and why.",
          "Result: what happened, in numbers if possible, including what did not work.",
          "Learning: what you would do differently next time.",
        ],
      },
      {
        h: "An example answer",
        p: [
          "This is an illustrative example with made-up numbers. 'In my second year I handled promotions for our college marketing club's workshop. The goal was 150 registrations in two weeks from students across three colleges. Our audience was first and second year students who mostly use Instagram and class WhatsApp groups.",
          "I made separate UTM links for Instagram, WhatsApp and posters with QR codes, and posted a short reel, three stories and a carousel. Halfway through, the tracking showed WhatsApp was bringing far more sign-ups than Instagram, so I asked class representatives in other colleges to share a shorter message with a deadline.",
          "We ended with around 170 registrations. If I did it again, I would start the WhatsApp outreach earlier and test two different reel hooks instead of one.'",
        ],
      },
      {
        h: "What if you truly have nothing to talk about?",
        p: [
          "Then build something before the interview. Pick a brand you like and plan a campaign for it with a full brief: goal, audience, budget split, channels, creatives and metrics. Say clearly in the interview that it is a mock plan. Interviewers respect honesty and preparation.",
          "You can use the Top Funnel campaign brief generator to structure it and the practice cases to get realistic briefs.",
        ],
      },
      {
        h: "Mistakes to avoid",
        p: [],
        list: [
          "Describing only the tasks without the goal or result.",
          "Saying 'we' for everything so the interviewer cannot tell what you did.",
          "Making up numbers. Interviewers often ask follow-up questions that expose them.",
          "Hiding what went wrong. A clear lesson shows maturity.",
          "Going on for five minutes. Keep it tight and let them ask more.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I talk about a mock campaign in an interview?",
        a: "Yes, as long as you say it is a mock plan. Explain your reasoning in detail so it still shows how you think.",
      },
      {
        q: "What if my campaign results were bad?",
        a: "That is fine. Explain what you expected, what happened, why you think it happened and what you would change. That is what real marketers do in reviews.",
      },
      {
        q: "Should I prepare more than one campaign story?",
        a: "Prepare two: one that went well and one with a clear lesson. Many interviewers ask about a failure too.",
      },
      {
        q: "How technical should my answer be?",
        a: "Match the role. For performance roles, mention metrics like CTR and CPA. For brand or content roles, focus more on audience insight and message.",
      },
      {
        q: "Is the STAR method useful here?",
        a: "Yes. Situation, task, action and result works well. The goal, audience, action, result and learning structure above is a marketing-flavoured version of it.",
      },
    ],
    related: ["/practice", "/tools/campaign-brief-generator", "/blog/marketing-interview-questions-for-freshers", "/glossary/campaign-brief", "/portfolio"],
  },

  // 14
  {
    slug: "seo-for-beginners-india-what-to-learn-first",
    title: "SEO for beginners in India: what to learn first",
    description:
      "A beginner's order for learning SEO in India: search intent, keyword research, on-page basics, Google Search Console, technical basics and content, with free tools and practice ideas.",
    date: "2026-12-19",
    tags: ["SEO", "Freshers", "Learning"],
    answer:
      "Start SEO by learning how search intent works, then keyword research, then on-page basics like title tags, headings and internal links. After that, learn Google Search Console, a little technical SEO and how to write content that answers questions well. Practise everything on a small site of your own.",
    sections: [
      {
        h: "Why the order matters",
        p: [
          "SEO looks huge when you start: algorithms, backlinks, schema, page speed, AI search. Most of that only makes sense once you understand the basics. Learning in the right order helps you do useful work quickly and makes interviews much easier.",
        ],
      },
      {
        h: "Step 1: Search intent",
        p: [
          "Search intent is what the person searching actually wants. Someone searching 'best running shoes under 3000' wants to compare options. Someone searching 'how to tie running shoes' wants instructions. Google tries to show the type of page that fits the intent, so your page has to match it too.",
          "Practise by searching ten queries and noting what type of page ranks for each: guides, product pages, lists, videos or local results.",
        ],
      },
      {
        h: "Step 2: Keyword research",
        p: [
          "Keyword research is finding the words people use to search for a topic and choosing which ones to target. As a beginner, focus on long-tail keywords, which are longer, more specific phrases with less competition.",
          "Free starting points include Google autocomplete, the People also ask box, Google Trends and the free tiers of keyword tools. Indian searches often mix English and Hindi or other languages, so check how your audience actually phrases things.",
        ],
      },
      {
        h: "Step 3: On-page SEO basics",
        p: [],
        list: [
          "Title tag: the clickable headline in search results. Put the main keyword near the start and keep it readable.",
          "Meta description: the short summary under the title. It does not directly rank but affects whether people click.",
          "Headings: one H1 for the page topic, H2s for sections that answer sub-questions.",
          "Internal links: link related pages on your site to each other with descriptive anchor text.",
          "Images: compress them and add alt text that describes the image.",
        ],
      },
      {
        h: "Step 4: Google Search Console",
        p: [
          "Search Console is free and shows which queries your pages appear for, how many impressions and clicks they get and whether Google can index them. It is the tool SEO executives use most often in India, so learn it well.",
          "Set it up on a small site you own and spend time in the performance report. Look for queries with many impressions but few clicks, and try improving the title tag for those pages.",
        ],
      },
      {
        h: "Step 5: Technical SEO basics",
        p: [
          "You do not need to code, but you should understand a few ideas: what crawling and indexing mean, what a sitemap and robots.txt do, why page speed and mobile layout matter, and what canonical tags are for. This helps you talk to developers and spot common problems in audits.",
        ],
      },
      {
        h: "Step 6: Content that answers questions",
        p: [
          "Good SEO content answers the searcher's question quickly and completely. Lead with a direct answer, then cover the details people will ask next. This also helps your pages get quoted by AI answer engines, which is why ideas like AEO and GEO are now part of many SEO roles.",
        ],
      },
      {
        h: "What to practise on",
        p: [
          "Start a small blog on a topic you know well and publish a handful of posts targeting long-tail keywords. Track them in Search Console for a few weeks. Alternatively, audit a local business website and write prioritised fixes. Either becomes a portfolio project.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I learn SEO for free?",
        a: "Yes. Google's own Search Central documentation, free courses and free tools cover what a beginner needs. Practice on a real site matters more than paid courses.",
      },
      {
        q: "Do I need to know coding for SEO?",
        a: "No, not for most entry-level roles. Basic HTML helps you understand title tags, headings and links, and is easy to pick up.",
      },
      {
        q: "How long does SEO take to show results?",
        a: "It usually takes weeks to months for new pages to rank, depending on competition and the site's history. That is why starting early on a practice site helps.",
      },
      {
        q: "Is SEO still worth learning with AI search?",
        a: "Yes. AI answers still draw from web pages, and the basics of clear, helpful, well structured content apply to both. Many SEO roles now include optimising for AI answers too.",
      },
      {
        q: "What job titles should I search for?",
        a: "Look for SEO executive, SEO analyst, SEO associate and content and SEO executive roles.",
      },
    ],
    related: ["/careers/seo-specialist", "/tools/serp-preview", "/resources/analytics-seo-tools", "/glossary/search-intent", "/practice/seo-plan-coaching-institute"],
  },

  // 15
  {
    slug: "marketing-internship-cold-email-templates",
    title: "Marketing internship cold email and cover letter that get replies (with templates)",
    description:
      "How to write a marketing internship cold email or short cover letter as a student in India, with three copy-ready templates, subject lines and follow-up tips.",
    date: "2026-12-19",
    tags: ["Internships", "Job search", "Freshers"],
    answer:
      "A marketing internship cold email that gets replies is short, specific and about the company, not you. Use a clear subject line, one line on who you are, one specific observation about their marketing, one piece of proof such as a project link, and a small ask. Keep it under 150 words and follow up once after a few days.",
    sections: [
      {
        h: "Why most internship emails get ignored",
        p: [
          "Most students send the same long email to everyone: a paragraph about passion, a list of skills and an attached resume. Founders and marketing managers get many of these and cannot tell them apart.",
          "The emails that get replies show that the sender looked at the company's marketing and can already add something. That takes ten minutes of research per email, which is why fewer, better emails work better than mass mailing.",
        ],
      },
      {
        h: "The structure of a good cold email",
        p: [],
        list: [
          "Subject line: specific and short, such as 'Marketing intern idea for your Instagram reels'.",
          "Line 1: who you are, in one sentence.",
          "Line 2 and 3: one specific thing you noticed about their marketing and a small idea.",
          "Line 4: one piece of proof, such as a portfolio link or a relevant project.",
          "Line 5: a small, clear ask, such as a 15 minute call or whether they are open to interns.",
        ],
      },
      {
        h: "Template 1: For a startup founder",
        p: [
          "Subject: Content intern with an idea for [brand] on LinkedIn",
          "Hi [Name], I am a final year BBA student in [city] looking for a content marketing internship. I noticed [brand] posts product updates on LinkedIn but rarely shares customer stories, which seem to get more comments when you do. I would love to help turn a few customer conversations into short posts. Here is my portfolio with a 30-day LinkedIn experiment I ran: [link]. Would you be open to a 15 minute call this week?",
          "Thanks, [Your name]",
        ],
      },
      {
        h: "Template 2: For a marketing manager at a larger company",
        p: [
          "Subject: Performance marketing internship, [Your name]",
          "Hi [Name], I am a [degree] student at [college] interested in performance marketing. I have been studying [brand]'s ads in the Meta Ad Library and wrote a one-page note on three creative patterns I noticed: [link]. I have also run a small campaign for a local business and tracked it in GA4. If your team takes interns this season, I would be grateful for a chance to apply or to be pointed to the right person.",
          "Thanks, [Your name], [LinkedIn link]",
        ],
      },
      {
        h: "Template 3: Short cover letter for a posted internship",
        p: [
          "Dear [Name or Hiring team], I am applying for the [role] internship. I am a [year and degree] student who has spent the last few months [one line of relevant work, for example 'running the Instagram page for our college fest and tracking registrations with UTM links']. I like that [company] [one specific thing about their product or marketing]. In this role I could help with [two tasks from the job post]. My portfolio is here: [link]. Thank you for considering my application.",
          "Keep any cover letter to one short paragraph or three short ones. Recruiters skim.",
        ],
      },
      {
        h: "How to find the right person to email",
        p: [
          "For startups, email the founder or the first marketing hire. For larger companies, look for a marketing manager or team lead in the area you want, not HR. LinkedIn shows team members, and many companies list a careers or hello email on their website. Do not guess personal emails or send to many people at the same company at once.",
        ],
      },
      {
        h: "Following up without being annoying",
        p: [
          "If you get no reply, send one short follow-up after four or five working days. Add something new if you can, such as a second idea or a recent project. If there is still no reply, move on. Silence is common and usually means busy, not a rejection of you as a person.",
        ],
      },
    ],
    faq: [
      {
        q: "Should I attach my resume to a cold email?",
        a: "A link is usually better than an attachment. Put your portfolio or a resume link in the email so it opens easily on a phone.",
      },
      {
        q: "Is it okay to cold email on LinkedIn instead?",
        a: "Yes. Keep LinkedIn messages even shorter, and send a connection request with a short note first.",
      },
      {
        q: "Should I ask for a paid internship?",
        a: "You can ask whether the internship is paid once there is interest. Many students in India take unpaid or stipend-based internships for experience, but you should decide what works for you.",
      },
      {
        q: "How many cold emails should I send?",
        a: "Quality matters more than number. A handful of researched emails each week usually works better than hundreds of copies.",
      },
      {
        q: "Can I use AI to write my cold email?",
        a: "Use it for a first draft if you like, but rewrite it in your own words and add the specific observation yourself. Generic AI emails are easy to spot.",
      },
    ],
    related: ["/jobs", "/portfolio", "/tools/email-subject-tester", "/blog/convert-marketing-internship-to-full-time-job", "/cv-templates"],
  },

  // 16
  {
    slug: "linkedin-profile-for-marketing-freshers",
    title: "LinkedIn profile for marketing freshers: a section-by-section guide",
    description:
      "How to set up a LinkedIn profile as a marketing student or fresher in India: photo, headline, about, featured, experience, projects, skills and how to post without overthinking it.",
    date: "2026-12-19",
    tags: ["LinkedIn", "Freshers", "Job search"],
    answer:
      "A strong LinkedIn profile for a marketing fresher has a clear photo, a headline that names the role you want and your strongest proof, a short about section, your best project in the featured section, projects written with results and a focused skills list. Then post a few times a month about what you are learning or building.",
    sections: [
      {
        h: "Why LinkedIn matters for marketing freshers",
        p: [
          "Recruiters and hiring managers in India check LinkedIn before calling candidates, and many marketing roles are posted or shared there first. For marketing roles in particular, your profile is also a small sample of how well you present yourself, which is part of the job.",
        ],
      },
      {
        h: "Photo and banner",
        p: [
          "Use a clear, well lit photo where your face is visible. It does not need to be formal. For the banner, a simple Canva design with the role you want and one line about what you do works well, or a plain colour if you prefer.",
        ],
      },
      {
        h: "Headline",
        p: [
          "The headline shows up everywhere: in search, comments and connection requests. Do not just write 'Student at XYZ college'. Name the role you want and add proof.",
        ],
        list: [
          "Weak: 'MBA student | Marketing enthusiast'",
          "Better: 'Aspiring SEO executive | Grew a college blog through long-tail keywords | GA4 and Search Console'",
          "Better: 'Social media marketing | Ran Instagram for a local cafe for 3 months | Reels and Canva'",
        ],
      },
      {
        h: "About section",
        p: [
          "Write three short paragraphs. First, what role you are aiming for and why. Second, what you have actually done, with one or two specifics. Third, what you are looking for and how to reach you. Write in first person and keep it plain.",
        ],
      },
      {
        h: "Featured section",
        p: [
          "This is the most underused section on fresher profiles. Add your portfolio link, your best case study and maybe one post that did well. It lets a recruiter see proof in one click.",
        ],
      },
      {
        h: "Experience and projects",
        p: [
          "Add internships, freelance work, college club roles and volunteering. For each, write two or three lines on what you did and what changed. If you have no experience, use the projects section for your portfolio work and write it the same way.",
          "Use the same keywords that appear in job posts for your target role, such as content calendar, Meta Ads, keyword research or email campaigns. Recruiters search with these words.",
        ],
      },
      {
        h: "Skills, certificates and education",
        p: [
          "Pick around ten skills that match your target role and pin the top three. Add relevant certificates such as Google Analytics or HubSpot. Keep education accurate and short.",
        ],
      },
      {
        h: "What to post as a fresher",
        p: [
          "You do not need to be an influencer. A few posts a month is enough. Good topics include a short breakdown of an ad or campaign you liked, what you learned from a project, a small experiment and its results, or notes from a course or event. Keep posts short and add your own opinion.",
          "Before posting, check your hook and length with the social post checker. Comment thoughtfully on posts by marketers you follow; it builds visibility without needing to post daily.",
        ],
      },
      {
        h: "Open to work and settings",
        p: [
          "Turn on open to work and choose the exact titles you want, such as digital marketing executive or SEO executive. Set your location and whether you are open to remote roles. Customise your public profile URL so it looks clean on your resume.",
        ],
      },
    ],
    faq: [
      {
        q: "Should I use the open to work photo frame?",
        a: "It is a personal choice. Some freshers find it brings more recruiter messages. You can also set open to work visible only to recruiters.",
      },
      {
        q: "How many connections do I need?",
        a: "There is no magic number. Connect with classmates, seniors, marketers in your target companies and people you meet at events, with a short note.",
      },
      {
        q: "Should my LinkedIn match my resume exactly?",
        a: "The facts should match. LinkedIn can have more detail, extra projects and a more personal about section.",
      },
      {
        q: "Is LinkedIn Premium worth it for freshers?",
        a: "It is not necessary. A clear profile, a portfolio link and consistent outreach matter far more.",
      },
      {
        q: "Can I write my LinkedIn posts in Hindi or another Indian language?",
        a: "Yes, if that is your audience. Many marketing roles value people who can write well for regional audiences.",
      },
    ],
    related: ["/portfolio", "/tools/social-post-checker", "/tools/hashtag-and-caption-formatter", "/talent", "/jobs"],
  },

  // 17
  {
    slug: "marketing-case-study-interview-round-preparation",
    title: "How to prepare for a marketing case study interview round",
    description:
      "How marketing case study rounds and take-home assignments work for freshers in India, a simple framework to answer them, a worked example and how to practise.",
    date: "2026-12-19",
    tags: ["Interviews", "Freshers", "Projects"],
    answer:
      "To prepare for a marketing case study round, learn one simple framework: clarify the goal, understand the audience, diagnose the problem with numbers, suggest a few prioritised ideas and say how you would measure them. Then practise on realistic cases with a timer, and present your answer in a clear, short structure.",
    sections: [
      {
        h: "What a marketing case round looks like",
        p: [
          "Case rounds come in two forms. A live case is a problem you discuss in the interview, usually for 20 to 40 minutes. A take-home assignment is a brief you solve over a day or a few days and submit as a doc or deck.",
          "Typical fresher cases include launching a product in a new city, fixing a drop in ad performance, planning a festive campaign, growing an Instagram page, reducing app churn or writing a content strategy. The interviewer cares more about your thinking than the final answer.",
        ],
      },
      {
        h: "A simple framework that works for most cases",
        p: [],
        list: [
          "Clarify: restate the problem and ask questions. What is the goal, the budget, the timeline and how is success measured?",
          "Audience: who is the customer, what do they need and where do they spend time?",
          "Diagnose: if there is data, find where the problem is. If there is not, state your assumptions clearly.",
          "Ideas: suggest three to five ideas, then prioritise two or three by impact and effort.",
          "Measure: say which metrics you would track and what result would tell you it worked.",
        ],
      },
      {
        h: "A worked example",
        p: [
          "Case: 'A cafe's Instagram reach has dropped over the last two months. What would you do?' This is an illustrative example.",
          "Clarify: is the real goal reach, or footfall and orders? Has anything changed, such as posting frequency or content type? Diagnose: compare the last two months with the previous two. Check posting frequency, format mix, reel watch time and which posts still do well. Suppose posting dropped from five times a week to two and reels were replaced by static photos.",
          "Ideas: go back to a steady posting schedule, bring back short reels with strong first-second hooks, and run a simple user generated content push with a small in-cafe offer. Measure: reach, saves and shares per post, and a code or question at the counter to track visits from Instagram.",
        ],
      },
      {
        h: "How to handle numbers in a case",
        p: [
          "Many cases include a few numbers such as spend, clicks and conversions. Calculate the basic metrics, CTR, CPC, conversion rate, CPA and ROAS, and look for the step that changed most. Say your calculation out loud in a live case so the interviewer can follow.",
          "If you need to estimate, use simple round numbers and state your assumptions. A clear estimate with logic beats a precise number with no explanation.",
        ],
      },
      {
        h: "Take-home assignments: how to present them",
        p: [
          "Start with a one-slide or one-paragraph summary of your recommendation. Then show the analysis, the ideas, a rough plan or calendar and how you would measure success. Keep it short: a reviewer may have several to read.",
          "Submit on time, name the file properly, and make sure links work. A neat, honest submission often matters more than a long one.",
        ],
      },
      {
        h: "How to practise",
        p: [
          "Practise at least five cases before your interviews, with a timer. The Top Funnel practice page has realistic case briefs with hints, a framework and a sample answer outline. Say your answers out loud or record yourself, and ask a friend to act as interviewer.",
        ],
      },
    ],
    faq: [
      {
        q: "Is there a right answer in a marketing case?",
        a: "Usually not. Interviewers look for structure, logic, use of data and practical ideas. Two very different answers can both score well.",
      },
      {
        q: "Can I ask questions during a live case?",
        a: "Yes, and you should. Clarifying questions at the start show good judgement.",
      },
      {
        q: "How long should a take-home assignment be?",
        a: "Follow the brief. If there is no limit, aim for something a reviewer can read in about ten minutes.",
      },
      {
        q: "Should I use frameworks like 4Ps or SWOT?",
        a: "Use them only if they help. Naming a framework without applying it to the specific problem adds little.",
      },
      {
        q: "Is it okay if the company uses my assignment ideas?",
        a: "Keep assignments reasonably scoped. If a task looks like several days of real client work, it is fair to ask about the scope before starting.",
      },
    ],
    related: ["/practice", "/practice/instagram-audit-local-cafe", "/practice/ctr-drop-diagnosis", "/tools/funnel-calculator", "/blog/marketing-interview-questions-for-freshers"],
  },

  // 18
  {
    slug: "content-marketing-vs-social-media-marketing-career",
    title: "Content marketing vs social media marketing: which job should you choose?",
    description:
      "The difference between content marketing and social media marketing jobs for freshers in India: daily work, skills, tools, how you are measured and how to choose.",
    date: "2026-12-19",
    tags: ["Career choice", "Content", "Social media"],
    answer:
      "Content marketing focuses on long-form, search and owned channels such as blogs, newsletters, guides and landing pages, and is measured on traffic, leads and sign-ups over time. Social media marketing focuses on platforms like Instagram, LinkedIn and YouTube, with short formats, trends and community, and is measured on reach, engagement and follower growth. Choose content if you enjoy writing and depth; choose social if you enjoy speed, visuals and trends.",
    sections: [
      {
        h: "How the two roles overlap",
        p: [
          "Both roles create content and both need clear writing, an understanding of the audience and basic analytics. In small startups, one person often does both. As teams grow, the work splits because the skills, pace and metrics are different.",
        ],
      },
      {
        h: "What a content marketer does day to day",
        p: [],
        list: [
          "Plans and writes blog posts, guides, newsletters, case studies and landing page copy.",
          "Works closely with SEO: keyword research, briefs and updating old content.",
          "Edits writing from freelancers or subject experts.",
          "Tracks traffic, rankings, sign-ups and leads from content.",
          "Repurposes long pieces into shorter formats for other channels.",
        ],
      },
      {
        h: "What a social media marketer does day to day",
        p: [],
        list: [
          "Plans a content calendar for Instagram, LinkedIn, YouTube or X.",
          "Writes captions, scripts short videos and briefs designers or creators.",
          "Spots trends quickly and adapts them to the brand.",
          "Replies to comments and messages and manages the community.",
          "Tracks reach, engagement rate, saves, shares and follower growth.",
          "Often works with influencers and creators.",
        ],
      },
      {
        h: "Skills and tools compared",
        p: [
          "Content roles reward strong long-form writing, research, structure and SEO basics. Tools include Google Docs, WordPress or another CMS, Google Search Console and a keyword tool.",
          "Social roles reward short-form writing, visual sense, video editing, speed and comfort with trends. Tools include Canva, a mobile video editor, native platform analytics and a scheduling tool.",
        ],
      },
      {
        h: "How each role is measured",
        p: [
          "Content results usually build slowly. A blog post might take weeks or months to rank, but then bring traffic for a long time. Social results are faster and more visible, but each post has a short life and the algorithm changes often.",
          "Think about which rhythm you enjoy. Some people like slow, compounding work. Others need the quick feedback of a post doing well today.",
        ],
      },
      {
        h: "How to choose",
        p: [
          "Try both for two weeks. Write two blog posts targeting search keywords, and run a two-week posting experiment on Instagram or LinkedIn. Notice which one you want to keep doing. That is usually the better choice than picking based on what sounds more exciting.",
          "Also check job posts in your city. Look at how many content and social roles there are and what they ask for.",
        ],
      },
      {
        h: "Can you switch later?",
        p: [
          "Yes. The skills overlap a lot, and many marketers move between the two. Starting in one and learning the basics of the other makes you more useful in small teams.",
        ],
      },
    ],
    faq: [
      {
        q: "Which role is easier to get as a fresher?",
        a: "Both have entry-level roles in India. Social media executive roles are common at agencies and D2C brands, while content roles are common at SaaS, edtech and fintech companies.",
      },
      {
        q: "Do social media marketers need to be on camera?",
        a: "Not usually. Most roles are about planning, writing and managing. Being comfortable on camera can help at small brands, but it is rarely required.",
      },
      {
        q: "Is content marketing only about writing blogs?",
        a: "No. It includes newsletters, guides, case studies, landing pages, scripts and sometimes podcasts or videos.",
      },
      {
        q: "Which role has better long-term growth?",
        a: "Both can lead to senior roles. Content often grows into content strategy, SEO or product marketing. Social often grows into brand, community or creator partnerships.",
      },
      {
        q: "Should my portfolio be different for each role?",
        a: "Yes. Content portfolios should show writing samples and traffic results. Social portfolios should show posts, reels and engagement results.",
      },
    ],
    related: ["/careers/content-marketer", "/careers/social-media-manager", "/cv-templates/content-marketing-executive", "/cv-templates/social-media-executive", "/blog/seo-vs-performance-marketing-vs-content-for-freshers"],
  },

  // 19
  {
    slug: "free-marketing-tools-for-students",
    title: "Free tools every marketing student should know",
    description:
      "The free marketing tools students in India should learn first, grouped by job: analytics and SEO, design and video, social, email, ads research and AI, with how to practise each.",
    date: "2026-12-19",
    tags: ["Tools", "Learning", "Freshers"],
    answer:
      "Every marketing student should know a small set of free tools: Google Sheets, GA4 and Google Search Console for data, Canva and a mobile video editor for design, the native analytics in Instagram and LinkedIn, a free email tool such as Mailchimp's free plan, the Meta Ad Library for ad research and one AI assistant. Learn the ones your target role uses daily first.",
    sections: [
      {
        h: "Why fewer tools, learned well, is better",
        p: [
          "Students often list fifteen tools on a resume. Interviewers then ask one question about any of them and the answer is thin. Learning four or five tools well, enough to do a real task while explaining what you are doing, is far more convincing.",
        ],
      },
      {
        h: "Data and analytics",
        p: [],
        list: [
          "Google Sheets: the most used tool in marketing. Learn formulas, pivot tables, charts and clean formatting.",
          "GA4: website analytics. Learn reports, events and key events.",
          "Looker Studio: free dashboards that connect to GA4 and Sheets.",
          "Google Search Console: search performance and indexing for SEO.",
          "Google Trends: compare search interest over time and by state.",
        ],
      },
      {
        h: "Design and video",
        p: [],
        list: [
          "Canva: social posts, carousels, simple ads and presentations.",
          "A mobile video editor, or the built-in Instagram and YouTube editors: reels and short videos.",
          "Figma: useful if you want to work closely with design or on landing pages.",
        ],
      },
      {
        h: "Social and content",
        p: [],
        list: [
          "Instagram, LinkedIn and YouTube native analytics: learn what reach, engagement and retention mean on each.",
          "A scheduling tool with a free plan: plan and queue posts.",
          "Notion or Google Docs: content calendars and briefs.",
        ],
      },
      {
        h: "Email and CRM",
        p: [
          "Email tools with free plans, such as Mailchimp, Brevo or HubSpot's free CRM, let you build lists, design emails and see open and click rates. Building one small newsletter teaches you more than reading about email marketing.",
        ],
      },
      {
        h: "Ads research",
        p: [
          "The Meta Ad Library and Google Ads Transparency Center are free and show the ads brands are running. Use them to study hooks, offers and formats in a category. You do not need an ad budget to learn a lot about performance creative.",
        ],
      },
      {
        h: "AI tools",
        p: [
          "Use one AI assistant well for research, outlines, first drafts and idea lists. Always edit the output, check facts and add your own judgement. Be ready to explain in interviews how you used AI and where you did not.",
        ],
      },
      {
        h: "Free tools on Top Funnel",
        p: [
          "Top Funnel also has free browser tools built for students: a UTM builder, an ad metrics calculator, a ROAS break-even calculator, a SERP preview, a social post checker, an A/B test significance calculator, an email subject line tester, a caption formatter, a funnel calculator and a campaign brief generator. The resources page lists many more free tools, courses and communities by category.",
        ],
      },
    ],
    faq: [
      {
        q: "Which tool should I learn first?",
        a: "Google Sheets. It is used in almost every marketing role for reporting and planning.",
      },
      {
        q: "Do I need paid tools like Semrush or Ahrefs as a student?",
        a: "No. Their free versions and free alternatives cover the basics. Companies will give you access to paid tools on the job.",
      },
      {
        q: "How do I show tool skills on my resume?",
        a: "Write what you did with the tool, such as 'Built a weekly GA4 report in Looker Studio', instead of listing logos.",
      },
      {
        q: "Are free certifications from tool companies worth it?",
        a: "They help you learn and add a supporting line on your resume. Projects that use the tool matter more.",
      },
      {
        q: "Is Canva enough for design as a marketer?",
        a: "For most non-design marketing roles, yes. It covers social posts, simple ads and presentations.",
      },
    ],
    related: ["/resources", "/tools", "/resources/analytics-seo-tools", "/resources/design-video-tools", "/resources/ai-tools-for-marketers"],
  },

  // 20
  {
    slug: "marketing-job-from-non-marketing-degree",
    title: "How to get a marketing job from a non-marketing degree (BCom, BTech, BA, BSc)",
    description:
      "How graduates from BCom, BTech, BA, BSc and other non-marketing degrees can move into marketing jobs in India, which roles suit each background and how to build proof.",
    date: "2026-12-19",
    tags: ["Career choice", "Freshers", "Job search"],
    answer:
      "You can get a marketing job without a marketing degree by choosing a role that uses the strengths of your degree, learning that role's core tools, and building two or three projects that show you can do the work. Most marketing teams in India hire on skills and proof, so your portfolio matters more than your degree name.",
    sections: [
      {
        h: "Why your degree matters less than you think",
        p: [
          "Marketing is a practical field. Hiring managers want to know whether you can write a good post, read a report, run a campaign or understand a customer. A marketing degree teaches theory, but it does not prove those skills either. That levels the field for people from other backgrounds.",
          "What you need is a clear story: why marketing, which role and what you have done to prepare.",
        ],
      },
      {
        h: "Which marketing roles suit which degrees",
        p: [
          "Every background brings something useful. Lead with it.",
        ],
        list: [
          "BCom and BBA: comfort with numbers, business basics and costs. Good fits: performance marketing, marketing analytics, growth and ecommerce marketing.",
          "BTech and BSc: analytical thinking and comfort with tools. Good fits: SEO, especially technical SEO, marketing analytics, growth, product marketing for tech companies and marketing automation.",
          "BA in English, journalism or mass communication: writing and storytelling. Good fits: content marketing, social media, brand and communications.",
          "BA in psychology, sociology or economics: understanding people and behaviour. Good fits: consumer research, brand, CRM and lifecycle, and growth.",
          "Design and fine arts: visual sense. Good fits: social media, brand, creative strategy.",
        ],
      },
      {
        h: "Step 1: Pick one role and learn its core tools",
        p: [
          "Use the career guides to see what each role does, the skills it needs and a free roadmap. Pick one, then learn the two or three tools that role uses daily. Do not try to learn all of marketing at once.",
        ],
      },
      {
        h: "Step 2: Build proof that bridges your degree and marketing",
        p: [
          "The strongest projects combine your background with marketing. A BTech graduate could do a technical SEO audit. A BCom graduate could build a ROAS and budget model for a D2C brand. An English graduate could start a newsletter and grow it. A psychology graduate could do a customer research project with interviews and a persona.",
          "Write each one up as a case study and put them on one portfolio page.",
        ],
      },
      {
        h: "Step 3: Tell your story clearly",
        p: [
          "In interviews you will be asked why you are moving into marketing. Prepare a two or three line answer that connects your degree to the role. For example: 'In engineering I enjoyed analysing data and solving problems. When I ran the website for our college fest, I got interested in why some pages got more traffic, which led me to SEO.'",
          "Keep it honest and specific. A clear reason plus proof is much stronger than general passion.",
        ],
      },
      {
        h: "Step 4: Apply to the right places",
        p: [
          "Agencies and startups are usually most open to non-marketing graduates because they hire on skills. Look for executive, associate and analyst titles, and read the job post to make sure it is an entry-level role. Use your degree as an advantage in the application, such as 'engineering graduate with hands-on SEO projects'.",
        ],
      },
      {
        h: "Should you do an MBA first?",
        p: [
          "An MBA can help for brand management and some corporate marketing roles, especially at large FMCG companies that hire through campus. For most digital, content, SEO, performance and growth roles, you can start without one. Many people work for a few years first and then decide.",
        ],
      },
    ],
    faq: [
      {
        q: "Can an engineering graduate get a marketing job?",
        a: "Yes. Engineers often do well in SEO, analytics, growth and product marketing, where analytical skills matter.",
      },
      {
        q: "Is a digital marketing course necessary after a non-marketing degree?",
        a: "Not necessary. Free courses plus real projects are often enough. Choose a paid course only if it gives live projects and feedback.",
      },
      {
        q: "Will I get a lower role because of my degree?",
        a: "Freshers usually start at executive or associate level regardless of degree. Your proof of work decides how quickly you move up.",
      },
      {
        q: "How do I explain my degree on a marketing resume?",
        a: "List it plainly in education. Lead the resume with a summary and projects that show marketing skills.",
      },
      {
        q: "Can I switch to marketing after working in another field?",
        a: "Yes. Use your work experience as a strength, such as sales, operations or tech, and add marketing projects to show the new skills.",
      },
    ],
    related: ["/careers", "/portfolio", "/cv-templates", "/blog/how-to-get-digital-marketing-job-as-fresher-india", "/jobs"],
  },

  // 21
  {
    slug: "ab-testing-explained-for-marketing-freshers",
    title: "A/B testing explained for marketing freshers (with a worked example)",
    description:
      "What A/B testing is, how to run a fair test, how to read results and statistical significance, with a worked example and common mistakes, written for marketing freshers.",
    date: "2026-12-19",
    tags: ["Analytics", "Growth", "Freshers"],
    answer:
      "A/B testing means showing two versions of something, such as an email subject line, ad or landing page, to similar groups of people at the same time and comparing which performs better on one chosen metric. To trust the result, change only one thing, decide the metric in advance, get enough data and check statistical significance before declaring a winner.",
    sections: [
      {
        h: "Why A/B testing matters in marketing",
        p: [
          "A/B testing replaces opinions with evidence. Instead of arguing about which headline is better, you test both and let users decide. It is used in email, ads, landing pages, app onboarding and pricing pages. Growth, performance and CRM roles mention it often in job posts, and interviewers like freshers who understand it.",
        ],
      },
      {
        h: "How to run a fair A/B test",
        p: [],
        list: [
          "Write a hypothesis: 'If we change X, metric Y will improve because Z.'",
          "Change only one thing between version A and version B.",
          "Pick one primary metric in advance, such as click rate or sign-up rate.",
          "Split traffic randomly and run both versions at the same time.",
          "Decide how long to run it or how much data you need before you start.",
          "Do not stop early just because one version is ahead on day one.",
        ],
      },
      {
        h: "A worked example",
        p: [
          "These numbers are illustrative. A brand tests two landing page headlines. Version A is shown to 10,000 visitors and gets 200 sign-ups, a 2% conversion rate. Version B is shown to 10,000 visitors and gets 250 sign-ups, a 2.5% conversion rate.",
          "Version B looks better by 0.5 percentage points, which is a 25% relative lift. Running these numbers through a significance calculator shows the difference is very likely real at the usual 95% confidence level, so the team could reasonably roll out version B.",
          "Now imagine the same conversion rates with only 1,000 visitors each: 20 sign-ups against 25. The rates are identical, but the calculator would show this is not significant. With so little data, the difference could easily be chance. Same percentages, different conclusion, which is why sample size matters.",
        ],
      },
      {
        h: "What statistical significance means in plain words",
        p: [
          "Statistical significance tells you how unlikely it is that the difference you saw happened by random chance alone. At 95% confidence, you accept a small risk of being wrong. It does not tell you the difference is large or important, only that it is probably not noise.",
          "You do not need to do the maths by hand. The Top Funnel A/B test significance calculator does it for you. What you need is to understand when to trust a result and when to keep testing.",
        ],
      },
      {
        h: "Common A/B testing mistakes",
        p: [],
        list: [
          "Changing several things at once, so you do not know what caused the result.",
          "Stopping the test as soon as one version looks ahead.",
          "Testing on very small traffic and calling a winner anyway.",
          "Running versions at different times, such as A on a weekday and B on a festival weekend.",
          "Picking the metric after seeing the results.",
          "Ignoring a downstream metric, such as a clickbait subject line that raises opens but lowers purchases.",
        ],
      },
      {
        h: "Easy A/B tests freshers can run",
        p: [
          "Test two subject lines on a newsletter, two hooks on similar reels, two thumbnails on YouTube Shorts, or two button texts on a college event page. Write up the hypothesis, setup, result and what you learned. Even a small test explained well is a strong portfolio piece for growth and CRM roles.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the difference between A/B testing and multivariate testing?",
        a: "A/B testing compares two versions with one change. Multivariate testing changes several elements at once to test combinations, and needs much more traffic.",
      },
      {
        q: "How long should an A/B test run?",
        a: "Long enough to reach the sample size you planned, and usually at least a full week to cover weekday and weekend behaviour.",
      },
      {
        q: "What does a 95% confidence level mean?",
        a: "It means that if there were really no difference, you would see a result this extreme less than 5% of the time. It is a common threshold, not a rule.",
      },
      {
        q: "Can I A/B test with low traffic?",
        a: "You can, but only large differences will show up as significant. Focus on bigger changes rather than small tweaks.",
      },
      {
        q: "Do I need to know statistics for growth roles?",
        a: "You need the basic ideas: sample size, conversion rate and significance. Calculators handle the formulas.",
      },
    ],
    related: ["/tools/ab-test-significance", "/glossary/ab-testing", "/glossary/statistical-significance", "/careers/growth-marketer", "/tools/email-subject-tester"],
  },

  // 22
  {
    slug: "marketing-job-titles-india-explained",
    title: "Marketing job titles in India explained: executive, associate, specialist, manager and more",
    description:
      "What marketing job titles mean in India: intern, trainee, executive, associate, analyst, specialist, manager, lead and head, which ones are entry level and how titles differ by company.",
    date: "2026-12-19",
    tags: ["Career choice", "Job search", "Freshers"],
    answer:
      "In India, entry-level marketing roles are usually called intern, trainee, executive, associate or analyst. Specialist and senior executive roles usually need some experience. Manager, lead and head roles manage budgets, strategy or people. Titles vary a lot between companies, so always read the responsibilities and experience required instead of relying on the title.",
    sections: [
      {
        h: "Why titles are confusing",
        p: [
          "There is no standard ladder across Indian companies. A startup may call a fresher a growth manager, while a large company may call someone with years of experience an executive. Agencies, MNCs, startups and FMCG companies all use titles differently. That is why reading the job description carefully matters more than the title.",
        ],
      },
      {
        h: "Entry-level titles",
        p: [],
        list: [
          "Marketing intern: a fixed-term role, often during or right after college. The best way to get first experience.",
          "Management trainee or graduate trainee: common at large companies and FMCG, often through campus hiring, with rotations across teams.",
          "Executive: the most common fresher title in India, such as digital marketing executive, SEO executive or social media executive. Hands-on daily work.",
          "Associate: similar to executive, common at startups, consulting-style firms and MNCs. Sometimes slightly more ownership.",
          "Analyst: an entry-level role focused on data, such as marketing analyst or performance analyst.",
          "Coordinator: common in events, brand and corporate marketing. Supports campaigns and handles logistics.",
        ],
      },
      {
        h: "Mid-level titles",
        p: [],
        list: [
          "Senior executive or senior associate: the next step after a couple of years, with more ownership.",
          "Specialist: deep in one area, such as SEO specialist, paid media specialist or CRM specialist.",
          "Assistant manager or deputy manager: common in larger Indian companies, between executive and manager.",
          "Strategist: common in agencies, such as content strategist or social media strategist.",
        ],
      },
      {
        h: "Senior titles",
        p: [],
        list: [
          "Manager: owns a channel, a brand, a budget or a small team. Brand manager, performance marketing manager and product marketing manager are common examples.",
          "Lead: senior expert who may or may not manage people. Common at startups.",
          "Head of marketing, director or vice president: owns marketing strategy and budget for a business or region.",
          "CMO: chief marketing officer, the most senior marketing role in a company.",
        ],
      },
      {
        h: "Titles that sound senior but can be entry level",
        p: [
          "Some startups use manager titles for early hires because the team is small. 'Growth manager' or 'community manager' can sometimes be an entry-level role. Check the years of experience, who you report to and whether you manage anyone. Do not skip a role just because the title sounds too senior, and do not assume a role is senior just because of the title.",
        ],
      },
      {
        h: "Which titles should freshers search for?",
        p: [
          "Search for executive, associate, analyst, trainee and intern roles in your target area. For example: SEO executive, content marketing associate, performance marketing analyst, social media executive, CRM executive and brand marketing trainee. Use entry-level or zero to one year filters on job sites.",
        ],
      },
      {
        h: "Does your first title matter?",
        p: [
          "Less than the work you do. A role with good learning, a supportive manager and real responsibility is worth more than a bigger title. Later, your resume and interviews will focus on what you did and achieved, not the exact words on your first offer letter.",
        ],
      },
    ],
    faq: [
      {
        q: "Is executive or associate a better title?",
        a: "Neither is better by default. Both are common entry-level titles. Compare the responsibilities, team and learning instead.",
      },
      {
        q: "What does a marketing executive do?",
        a: "Usually hands-on work in one area, such as running social pages, writing content, managing ads or sending email campaigns, with guidance from a manager.",
      },
      {
        q: "Can a fresher become a marketing manager directly?",
        a: "Usually not at established companies. At very small startups it can happen, but the role is often closer to an executive role with a bigger title.",
      },
      {
        q: "What is the difference between a specialist and a manager?",
        a: "A specialist is usually an expert in one area doing the work themselves. A manager usually owns a budget, a channel or a team.",
      },
      {
        q: "Are management trainee roles only for MBA graduates?",
        a: "Many are, especially at large FMCG companies. Some companies also hire graduates from other degrees as trainees.",
      },
    ],
    related: ["/jobs", "/careers", "/cv-templates/digital-marketing-executive", "/cv-templates/marketing-analyst", "/blog/marketing-interview-questions-for-freshers"],
  },
];

export const postBySlug = (s: string) => POSTS.find((p) => p.slug === s);
