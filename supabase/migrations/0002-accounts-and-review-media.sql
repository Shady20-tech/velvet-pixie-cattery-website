-- ---------------------------------------------------------------------------
-- Phase 5 upgrade — run once on a project created before accounts existed.
--
-- Fresh installs get all of this from schema.sql; this file is only for a
-- database that already ran the Phase 4 schema. Every statement is idempotent.
-- ---------------------------------------------------------------------------

-- 1. Applications belong to the account that submitted them.
alter table public.applications
  add column if not exists user_id uuid references auth.users (id) on delete set null;

create index if not exists applications_user_idx on public.applications (user_id);

drop policy if exists "anyone can submit an application" on public.applications;

drop policy if exists "signed-in applicants submit applications" on public.applications;
create policy "signed-in applicants submit applications" on public.applications
  for insert to authenticated
  with check (user_id = auth.uid());

-- 2. Reviews belong to the account that wrote them.
alter table public.reviews
  add column if not exists user_id uuid references auth.users (id) on delete set null;

create index if not exists reviews_user_idx on public.reviews (user_id);

drop policy if exists "anyone can submit a review" on public.reviews;

drop policy if exists "signed-in adopters submit reviews" on public.reviews;
create policy "signed-in adopters submit reviews" on public.reviews
  for insert to authenticated
  with check (status = 'pending' and user_id = auth.uid());

-- 3. Media bucket for watermarked testimonial photos.
insert into storage.buckets (id, name, public)
values ('review-media', 'review-media', true)
on conflict (id) do nothing;

drop policy if exists "review media is public" on storage.objects;
create policy "review media is public" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'review-media');

drop policy if exists "staff upload review media" on storage.objects;
create policy "staff upload review media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'review-media' and public.is_staff());

drop policy if exists "staff update review media" on storage.objects;
create policy "staff update review media" on storage.objects
  for update to authenticated
  using (bucket_id = 'review-media' and public.is_staff())
  with check (bucket_id = 'review-media' and public.is_staff());

drop policy if exists "staff delete review media" on storage.objects;
create policy "staff delete review media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'review-media' and public.is_staff());
