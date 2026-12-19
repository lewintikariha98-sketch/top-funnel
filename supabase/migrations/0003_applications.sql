-- Top Funnel, phase 3: the people who apply for jobs.
-- Paste this whole file into Supabase > SQL Editor and run it once, after 0002. Safe to run again.

create table if not exists public.applications (
  id          uuid primary key default gen_random_uuid(),
  job_id      uuid references public.jobs (id) on delete set null, -- set for jobs stored in the jobs table
  job_ref     text not null check (char_length(job_ref) between 1 and 80), -- the site's id for the job, e.g. "db-<uuid>"
  job_title   text not null check (char_length(job_title) between 1 and 160),
  company     text not null check (char_length(company) between 1 and 120),
  apply_url   text check (char_length(apply_url) <= 1000),
  name        text not null check (char_length(name) between 1 and 80),
  email       text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 120),
  phone       text not null default '' check (char_length(phone) <= 20),
  city        text not null default '' check (char_length(city) <= 60),
  experience  text not null default '' check (experience in ('', 'Student', 'Fresher', '0–1 yrs', '1–3 yrs', '3+ yrs')),
  cv_url      text not null default '' check (cv_url = '' or (cv_url ~* '^https://' and char_length(cv_url) <= 500)),
  note        text not null default '' check (char_length(note) <= 500),
  status      text not null default 'New' check (status in ('New', 'Contacted', 'Shortlisted', 'Hired', 'Not a fit')),
  visitor     text check (char_length(visitor) <= 64),
  user_id     uuid default auth.uid() references auth.users (id) on delete set null,
  created_at  timestamptz not null default now()
);
create index if not exists applications_created on public.applications (created_at desc);
create index if not exists applications_job on public.applications (job_ref);
-- One application per person per job; a second try is treated as already sent.
create unique index if not exists applications_once on public.applications (job_ref, lower(email));
alter table public.applications enable row level security;

drop policy if exists "anyone applies" on public.applications;
create policy "anyone applies" on public.applications
  for insert to anon, authenticated
  with check (status = 'New' and (user_id is null or user_id = auth.uid()));

drop policy if exists "admins read applications" on public.applications;
create policy "admins read applications" on public.applications
  for select to authenticated using (public.is_admin());

drop policy if exists "admins update applications" on public.applications;
create policy "admins update applications" on public.applications
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins delete applications" on public.applications;
create policy "admins delete applications" on public.applications
  for delete to authenticated using (public.is_admin());

grant insert on public.applications to anon, authenticated;
grant select, update, delete on public.applications to authenticated;
grant all on public.applications to service_role;

-- ---------- newsletter_signups: "The Sunday Funnel" newsletter sign-ups ----------
create table if not exists public.newsletter_signups (
  id         uuid primary key default gen_random_uuid(),
  email      text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 120),
  status     text not null default 'subscribed' check (status in ('subscribed', 'unsubscribed')),
  visitor    text check (char_length(visitor) <= 64),
  user_id    uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);
create unique index if not exists newsletter_signups_email on public.newsletter_signups (lower(email));
alter table public.newsletter_signups enable row level security;

drop policy if exists "anyone subscribes" on public.newsletter_signups;
create policy "anyone subscribes" on public.newsletter_signups
  for insert to anon, authenticated
  with check (status = 'subscribed' and (user_id is null or user_id = auth.uid()));

drop policy if exists "admins manage subscribers" on public.newsletter_signups;
create policy "admins manage subscribers" on public.newsletter_signups
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

grant insert on public.newsletter_signups to anon, authenticated;
grant select, update, delete on public.newsletter_signups to authenticated;
grant all on public.newsletter_signups to service_role;
