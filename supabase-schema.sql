-- RUMYAN1X reviews: run this entire script in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 70),
  project text not null check (char_length(project) between 2 and 100),
  rating smallint not null check (rating between 1 and 5),
  review text not null check (char_length(review) between 20 and 1200),
  permission_to_contact boolean not null default false,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.review_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;
alter table public.review_admins enable row level security;

-- Anyone can submit, but new reviews are always pending.
drop policy if exists "Anyone can submit pending reviews" on public.reviews;
create policy "Anyone can submit pending reviews" on public.reviews
for insert to anon, authenticated
with check (status = 'pending' and permission_to_contact = true);

-- Public can read approved reviews only.
drop policy if exists "Public reads approved reviews" on public.reviews;
create policy "Public reads approved reviews" on public.reviews
for select to anon, authenticated
using (status = 'approved');

-- Admins can read all reviews, change status, and delete.
drop policy if exists "Admins read all reviews" on public.reviews;
create policy "Admins read all reviews" on public.reviews
for select to authenticated
using (exists (select 1 from public.review_admins a where a.user_id = auth.uid()));

drop policy if exists "Admins update reviews" on public.reviews;
create policy "Admins update reviews" on public.reviews
for update to authenticated
using (exists (select 1 from public.review_admins a where a.user_id = auth.uid()))
with check (exists (select 1 from public.review_admins a where a.user_id = auth.uid()));

drop policy if exists "Admins delete reviews" on public.reviews;
create policy "Admins delete reviews" on public.reviews
for delete to authenticated
using (exists (select 1 from public.review_admins a where a.user_id = auth.uid()));

-- Only admins can inspect the admin allowlist.
drop policy if exists "Admins read admin list" on public.review_admins;
create policy "Admins read admin list" on public.review_admins
for select to authenticated
using (user_id = auth.uid());

-- Least-privilege grants: the Data API needs them on projects that do not expose new
-- tables automatically. RLS above still decides which rows each role can reach.
revoke all on public.reviews, public.review_admins from anon, authenticated;
grant select (id, name, project, rating, review, status, created_at) on public.reviews to anon;
grant select, update (status), delete on public.reviews to authenticated;
grant insert (name, project, rating, review, permission_to_contact, status) on public.reviews to anon, authenticated;
grant select on public.review_admins to authenticated;

-- IMPORTANT: after creating your Auth user, replace USER_UUID below with its ID
-- from Supabase Dashboard -> Authentication -> Users, then run this statement:
-- insert into public.review_admins (user_id) values ('USER_UUID') on conflict do nothing;
