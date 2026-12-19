# Top Funnel

A mobile-first career platform for freshers and early-career marketers in India: fresher-friendly jobs, 50 CV templates, free skill roadmaps, Indian brand case studies and a mentor call.

## How it's built

- **Next.js 16** on Vercel. The designed site is `public/site.html`, served at `/`.
- **Supabase** for the database and sign-in (email link or Google).
- `/post-job`: employers sign in and submit a role. It waits for review.
- `/admin`: admins approve or reject roles. Approved roles appear on the site within a minute, through `/api/jobs`.
- Until at least one role is approved, the site shows its sample listings, labelled as samples.

## Set up Supabase (once)

1. Create a project at [supabase.com](https://supabase.com) (region: Mumbai, `ap-south-1`).
2. **SQL Editor:** paste and run `supabase/migrations/0001_jobs.sql`.
3. **Authentication → URL Configuration:** set Site URL to your Vercel URL and add `https://YOUR-SITE/auth/callback` (and `http://localhost:3000/auth/callback`) to Redirect URLs.
4. Optional, **Authentication → Providers → Google:** turn on Google sign-in.
5. **Project Settings → API:** copy the project URL and the anon (publishable) key into Vercel → Settings → Environment Variables as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`, then redeploy.
6. Sign in once on `/login`, then make yourself an admin in the SQL Editor:
   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
   ```

Never put the `service_role` key in this app: nothing here needs it.

## Run locally

```bash
cp .env.example .env.local   # fill in the two values
npm install
npm run dev
```

## Admin area, activity and imports

Run `supabase/migrations/0002_activity_imports.sql`, then `0003_applications.sql`, in the Supabase SQL Editor before deploying this version: the job pages read columns 0002 adds, and the apply form saves to the `applications` table 0003 makes.

- **Make someone an admin.** They sign up at `/login` with their email. Then run, in the SQL Editor:
  `insert into public.admins (user_id) select id from auth.users where email = 'their@email';`
  The header then shows them an Admin link, which goes to `/admin`.
- **Applicants.** The Apply button opens a short form (name, email, optional WhatsApp, city, experience, CV link). It saves to `applications`, then shows the company's own apply link. See them at `/admin/applicants`, change their status, or download a CSV.
- **What `/admin` shows.** Visitors, job views, applies, CV downloads, call requests (with status), every tracked action, sign-ups, the jobs to review, and the imports. Every action the site sends to Google Analytics is also saved in the `events` table, which is how the admin pages can list them.
- **Imports.** `lib/import/sources.ts` lists the company job boards (Greenhouse, Lever, Ashby, SmartRecruiters), the remote job boards (Himalayas, We Work Remotely, Remote OK, Jobicy) and the RSS feeds. Only marketing roles are kept, and only when they are in India or remote and open to India (worldwide or APAC). Jobs from the remote boards credit the board and are kept out of Google's job markup, as their terms ask. Articles keep only the headline, link, date and a short excerpt.
- **Daily run.** `vercel.json` runs `/api/cron/import` every day at 00:30 UTC (6:00 IST). In Vercel, under Settings > Environment Variables, add `SUPABASE_SERVICE_ROLE_KEY` (from Supabase, Settings > API) and `CRON_SECRET` (any long random text), then redeploy. Without them, use the Import buttons on `/admin/imports`.

## Notes

- CV templates, roadmaps, case studies and news are still built into `public/site.html`.
- Case-study cards link to The Hard Copy (thehardcopy.co); summaries are original.
- The "Book a call" form only saves requests on the Claude-hosted version. Moving it to Supabase or Cal.com is phase 4.
