-- Top Funnel, phase 4: student marketing portfolios (/portfolio, /p/<handle>, /talent).
-- Paste this whole file into Supabase > SQL Editor and run it once, after 0003. Safe to run again.
-- Only creates and changes public.portfolios. No other table is touched.

create table if not exists public.portfolios (
  user_id        uuid primary key references auth.users (id) on delete cascade,
  handle         text not null unique check (handle ~ '^[a-z0-9](?:[a-z0-9-]{1,28})[a-z0-9]$'),
  name           text not null default '' check (char_length(name) <= 80),
  headline       text not null default '' check (char_length(headline) <= 120),
  city           text not null default '' check (char_length(city) <= 60),
  bio            text not null default '' check (char_length(bio) <= 1200),
  role           text not null default 'Other' check (role in ('Growth','Brand','Content','Performance','Product','SEO','Social','Other')),
  experience     text not null default 'Fresher' check (experience in ('Fresher','Intern','1–3 yrs')),
  open_to_work   boolean not null default true,
  published      boolean not null default false,
  links          jsonb not null default '{}'::jsonb check (jsonb_typeof(links) = 'object'),
  skills         text[] not null default '{}' check (coalesce(array_length(skills, 1), 0) <= 20),
  projects       jsonb not null default '[]'::jsonb check (jsonb_typeof(projects) = 'array' and jsonb_array_length(projects) <= 8),
  certifications jsonb not null default '[]'::jsonb check (jsonb_typeof(certifications) = 'array' and jsonb_array_length(certifications) <= 10),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create unique index if not exists portfolios_handle_lower on public.portfolios (lower(handle));
create index if not exists portfolios_directory on public.portfolios (published, open_to_work, updated_at desc);

-- Keeps updated_at current on every edit.
create or replace function public.portfolios_touch()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists portfolios_touch on public.portfolios;
create trigger portfolios_touch before update on public.portfolios
  for each row execute function public.portfolios_touch();

alter table public.portfolios enable row level security;

drop policy if exists "anyone reads published portfolios" on public.portfolios;
create policy "anyone reads published portfolios" on public.portfolios
  for select to anon, authenticated using (published);

drop policy if exists "owners read own portfolio" on public.portfolios;
create policy "owners read own portfolio" on public.portfolios
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "admins read all portfolios" on public.portfolios;
create policy "admins read all portfolios" on public.portfolios
  for select to authenticated using (public.is_admin());

drop policy if exists "owners create own portfolio" on public.portfolios;
create policy "owners create own portfolio" on public.portfolios
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "owners update own portfolio" on public.portfolios;
create policy "owners update own portfolio" on public.portfolios
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "owners delete own portfolio" on public.portfolios;
create policy "owners delete own portfolio" on public.portfolios
  for delete to authenticated using (auth.uid() = user_id);

grant select on public.portfolios to anon;
grant select, insert, update, delete on public.portfolios to authenticated;
grant all on public.portfolios to service_role;
