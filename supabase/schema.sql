-- Book Tracker schema for a new Supabase project.
-- Run this in Supabase: SQL Editor → New query.

create table if not exists public.genres (
  id bigint generated always as identity primary key,
  name text not null unique
);

insert into public.genres (name) values
  ('Роман'),
  ('Детектив'),
  ('Фантастика'),
  ('Фэнтези'),
  ('Научная литература'),
  ('Биография'),
  ('Поэзия'),
  ('Другое')
on conflict (name) do nothing;

create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  author text not null,
  genre_id bigint references public.genres(id),
  image_url text,
  progress integer not null default 0,
  rating integer,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  year integer not null,
  books_goal integer not null default 0,
  unique (user_id, year)
);

alter table public.genres enable row level security;
alter table public.books enable row level security;
alter table public.goals enable row level security;

drop policy if exists "genres are readable by everyone" on public.genres;
create policy "genres are readable by everyone"
  on public.genres for select
  using (true);

drop policy if exists "users manage own books" on public.books;
create policy "users manage own books"
  on public.books for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "users manage own goals" on public.goals;
create policy "users manage own goals"
  on public.goals for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

insert into storage.buckets (id, name, public)
values ('covers', 'covers', true)
on conflict (id) do update set public = true;

drop policy if exists "public read covers" on storage.objects;
create policy "public read covers"
  on storage.objects for select
  using (bucket_id = 'covers');

drop policy if exists "users upload own covers" on storage.objects;
create policy "users upload own covers"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'covers'
    and starts_with(name, auth.uid()::text || '-')
  );

drop policy if exists "users update own covers" on storage.objects;
create policy "users update own covers"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'covers'
    and starts_with(name, auth.uid()::text || '-')
  )
  with check (
    bucket_id = 'covers'
    and starts_with(name, auth.uid()::text || '-')
  );

drop policy if exists "users delete own covers" on storage.objects;
create policy "users delete own covers"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'covers'
    and starts_with(name, auth.uid()::text || '-')
  );
