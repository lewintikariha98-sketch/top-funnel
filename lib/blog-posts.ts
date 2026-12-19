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
];

export const postBySlug = (s: string) => POSTS.find((p) => p.slug === s);
