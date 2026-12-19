-- Top Funnel, phase 2: activity log, call bookings, imported jobs and articles, sign-up list.
-- Paste this whole file into Supabase > SQL Editor and run it once. Safe to run again.

-- ---------- events: every tracked action (applies, CV downloads, job views...) ----------
create table if not exists public.events (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (name ~ '^[a-z][a-z0-9_]{1,39}$'),
  params     jsonb not null default '{}'::jsonb check (pg_column_size(params) <= 2000),
  path       text check (char_length(path) <= 200),
  visitor    text check (char_length(visitor) <= 64),
  user_id    uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists events_created on public.events (created_at desc);
create index if not exists events_name_created on public.events (name, created_at desc);
alter table public.events enable row level security;

drop policy if exists "anyone logs events" on public.events;
create policy "anyone logs events" on public.events
  for insert to anon, authenticated
  with check (user_id is null or user_id = auth.uid());

drop policy if exists "admins read events" on public.events;
create policy "admins read events" on public.events
  for select to authenticated using (public.is_admin());

drop policy if exists "admins delete events" on public.events;
create policy "admins delete events" on public.events
  for delete to authenticated using (public.is_admin());

-- ---------- bookings: "Book a call" requests ----------
create table if not exists public.bookings (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 60),
  contact    text not null check (char_length(contact) between 5 and 80),
  topic      text not null check (char_length(topic) between 2 and 40),
  day        text not null check (char_length(day) between 2 and 40),
  time       text not null check (char_length(time) between 2 and 20),
  note       text not null default '' check (char_length(note) <= 300),
  status     text not null default 'Requested' check (status in ('Requested','Confirmed','Done','Declined')),
  visitor    text check (char_length(visitor) <= 64),
  user_id    uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists bookings_created on public.bookings (created_at desc);
alter table public.bookings enable row level security;

drop policy if exists "anyone requests a call" on public.bookings;
create policy "anyone requests a call" on public.bookings
  for insert to anon, authenticated
  with check (status = 'Requested' and (user_id is null or user_id = auth.uid()));

drop policy if exists "admins read bookings" on public.bookings;
create policy "admins read bookings" on public.bookings
  for select to authenticated using (public.is_admin());

drop policy if exists "admins update bookings" on public.bookings;
create policy "admins update bookings" on public.bookings
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins delete bookings" on public.bookings;
create policy "admins delete bookings" on public.bookings
  for delete to authenticated using (public.is_admin());

-- ---------- jobs: room for imported jobs ----------
alter table public.jobs alter column posted_by drop not null;
alter table public.jobs add column if not exists source       text;        -- null = posted on Top Funnel
alter table public.jobs add column if not exists source_id    text;
alter table public.jobs add column if not exists last_seen_at timestamptz;
create unique index if not exists jobs_source_uid on public.jobs (source, source_id);

alter table public.jobs drop constraint if exists jobs_status_check;
alter table public.jobs add constraint jobs_status_check check (status in ('pending','approved','rejected','closed'));

drop policy if exists "admins add jobs" on public.jobs;
create policy "admins add jobs" on public.jobs
  for insert to authenticated with check (public.is_admin());

-- ---------- articles: imported case studies and news ----------
create table if not exists public.articles (
  id           uuid primary key default gen_random_uuid(),
  kind         text not null default 'news' check (kind in ('case','news')),
  source       text not null check (char_length(source) between 2 and 60),
  title        text not null check (char_length(title) between 3 and 220),
  url          text not null unique check (url ~* '^https?://'),
  excerpt      text not null default '' check (char_length(excerpt) <= 300),
  tag          text check (char_length(tag) <= 30),
  published_at timestamptz,
  status       text not null default 'live' check (status in ('live','hidden')),
  created_at   timestamptz not null default now()
);
create index if not exists articles_kind_pub on public.articles (kind, published_at desc);
alter table public.articles enable row level security;

drop policy if exists "read live articles" on public.articles;
create policy "read live articles" on public.articles
  for select using (status = 'live' or public.is_admin());

drop policy if exists "admins add articles" on public.articles;
create policy "admins add articles" on public.articles
  for insert to authenticated with check (public.is_admin());

drop policy if exists "admins edit articles" on public.articles;
create policy "admins edit articles" on public.articles
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins delete articles" on public.articles;
create policy "admins delete articles" on public.articles
  for delete to authenticated using (public.is_admin());

-- ---------- sign-ups, readable by admins only ----------
create or replace function public.admin_users()
returns table (id uuid, email text, provider text, created_at timestamptz, last_sign_in_at timestamptz, is_admin boolean)
language sql
stable
security definer
set search_path = public, auth
as $$
  select u.id, u.email::text, coalesce(u.raw_app_meta_data->>'provider', 'email'), u.created_at, u.last_sign_in_at,
         exists (select 1 from public.admins a where a.user_id = u.id)
  from auth.users u
  where public.is_admin()
  order by u.created_at desc
  limit 2000;
$$;
revoke execute on function public.admin_users() from public, anon;

-- ---------- API access (row-level security above still decides which rows) ----------
grant insert on public.events to anon, authenticated;
grant select, delete on public.events to authenticated;
grant insert on public.bookings to anon, authenticated;
grant select, update, delete on public.bookings to authenticated;
grant insert on public.jobs to authenticated;
grant select on public.articles to anon, authenticated;
grant insert, update, delete on public.articles to authenticated;
grant execute on function public.admin_users() to authenticated;
-- The daily import job runs with the service role key (it skips row-level security).
grant all on public.events, public.bookings, public.jobs, public.articles to service_role;
