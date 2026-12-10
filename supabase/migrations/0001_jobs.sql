-- Top Funnel, phase 1: admins, jobs and private poster contacts.
-- Paste this whole file into Supabase > SQL Editor and run it once.

-- ---------- admins ----------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);
alter table public.admins enable row level security;

-- Lets policies ask "is the signed-in user an admin?" without exposing the table.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

drop policy if exists "admins see their own row" on public.admins;
create policy "admins see their own row" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- ---------- jobs ----------
create table if not exists public.jobs (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (char_length(title) between 3 and 90),
  company     text not null check (char_length(company) between 2 and 60),
  location    text not null check (char_length(location) between 2 and 60),
  remote      boolean not null default false,
  salary      text not null check (char_length(salary) between 2 and 40),
  category    text not null check (category in ('Growth','Brand','Content','Performance','Product')),
  level       text not null check (level in ('Internship','Fresher','1–3 yrs','3+ yrs')),
  description text not null check (char_length(description) between 40 and 4000),
  apply_url   text not null check (apply_url ~* '^(https://|mailto:)'),
  color       text not null default '#3b4cff' check (color ~* '^#[0-9a-f]{6}$'),
  status      text not null default 'pending' check (status in ('pending','approved','rejected')),
  posted_by   uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now(),
  reviewed_at timestamptz
);
create index if not exists jobs_status_created on public.jobs (status, created_at desc);
alter table public.jobs enable row level security;

drop policy if exists "read approved, own or all if admin" on public.jobs;
create policy "read approved, own or all if admin" on public.jobs
  for select using (status = 'approved' or posted_by = auth.uid() or public.is_admin());

drop policy if exists "signed-in users submit pending jobs" on public.jobs;
create policy "signed-in users submit pending jobs" on public.jobs
  for insert to authenticated
  with check (posted_by = auth.uid() and status = 'pending' and reviewed_at is null);

drop policy if exists "admins review jobs" on public.jobs;
create policy "admins review jobs" on public.jobs
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins delete jobs" on public.jobs;
create policy "admins delete jobs" on public.jobs
  for delete to authenticated using (public.is_admin());

-- ---------- poster contact (never public) ----------
create table if not exists public.job_contacts (
  job_id        uuid primary key references public.jobs (id) on delete cascade,
  contact_name  text not null check (char_length(contact_name) between 2 and 80),
  contact_email text not null check (contact_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  created_at    timestamptz not null default now()
);
alter table public.job_contacts enable row level security;

drop policy if exists "poster adds contact for own job" on public.job_contacts;
create policy "poster adds contact for own job" on public.job_contacts
  for insert to authenticated
  with check (exists (select 1 from public.jobs j where j.id = job_id and j.posted_by = auth.uid()));

drop policy if exists "poster or admin reads contact" on public.job_contacts;
create policy "poster or admin reads contact" on public.job_contacts
  for select to authenticated
  using (public.is_admin() or exists (select 1 from public.jobs j where j.id = job_id and j.posted_by = auth.uid()));

-- ---------- API access (row-level security above still decides which rows) ----------
grant usage on schema public to anon, authenticated;
grant select on public.jobs to anon, authenticated;
grant insert, update, delete on public.jobs to authenticated;
grant select, insert on public.job_contacts to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------- make yourself an admin ----------
-- 1. Sign in once on the live site (/login) so your account exists.
-- 2. Replace the email below with yours and run just this statement:
-- insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
