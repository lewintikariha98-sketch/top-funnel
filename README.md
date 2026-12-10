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

## Notes

- CV templates, roadmaps, case studies and news are still built into `public/site.html`.
- Case-study cards link to The Hard Copy (thehardcopy.co); summaries are original.
- The "Book a call" form only saves requests on the Claude-hosted version. Moving it to Supabase or Cal.com is phase 4.
