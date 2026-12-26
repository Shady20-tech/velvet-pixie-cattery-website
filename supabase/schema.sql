-- ---------------------------------------------------------------------------
-- Velvet Pixie Cattery — schema
--
-- Run in the Supabase SQL editor (or `supabase db push`) on a fresh project.
-- Order matters: staff + helper functions, tables, RLS, storage, triggers.
--
-- Conventions
--   * Public read for content tables, write only for staff.
--   * `applications` accepts anonymous INSERT and nothing else.
--   * Reviews are only readable once `status = 'published'`.
--   * Timestamps are timestamptz; dates are date (no time zone ambiguity).
-- ---------------------------------------------------------------------------

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- 1. Staff
-- ---------------------------------------------------------------------------
-- Admin access is granted by row, not by a hardcoded email. Add the breeder's
-- auth user id here after creating it in Authentication → Users.
create table if not exists public.staff (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

alter table public.staff enable row level security;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.staff where user_id = auth.uid());
$$;

create policy "staff can read staff" on public.staff
  for select to authenticated
  using (public.is_staff());

-- ---------------------------------------------------------------------------
-- 2. Breeding cats (Kings & Queens)
-- ---------------------------------------------------------------------------
create table if not exists public.cats (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  registered_name text not null,
  breed text not null check (breed in ('devon-rex', 'sphynx')),
  role text not null check (role in ('king', 'queen')),
  sex text not null check (sex in ('male', 'female')),
  birthdate date not null,
  color text not null,
  pattern text,
  eye_colour text,
  weight_kg numeric(4, 2),
  titles jsonb not null default '[]'::jsonb,
  registration jsonb not null default '{}'::jsonb,
  summary text,
  personality text,
  traits jsonb not null default '[]'::jsonb,
  pedigree_json jsonb not null default '{}'::jsonb,
  hcm_scan_date date,
  hcm_result text check (hcm_result in ('clear', 'pending', 'affected')) default 'pending',
  hcm_detail text,
  felv_fiv_status text default 'pending',
  felv_fiv_date date,
  felv_fiv_detail text,
  cms_pkd_results jsonb not null default '{}'::jsonb,
  health_pdf_url text,
  photos_json jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  sort_order integer not null default 100,
  created_at timestamptz not null default now()
);

create index if not exists cats_breed_idx on public.cats (breed);
create index if not exists cats_featured_idx on public.cats (is_featured) where is_featured;

alter table public.cats enable row level security;

create policy "cats are public" on public.cats
  for select to anon, authenticated
  using (true);

create policy "staff manage cats" on public.cats
  for all to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ---------------------------------------------------------------------------
-- 3. Litters
-- ---------------------------------------------------------------------------
create table if not exists public.litters (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  breed text not null check (breed in ('devon-rex', 'sphynx')),
  birthdate date not null,
  sire_id uuid references public.cats (id) on delete set null,
  dam_id uuid references public.cats (id) on delete set null,
  status text not null check (status in ('current', 'past', 'planned')) default 'current',
  description text,
  go_home_from date,
  photos_json jsonb not null default '[]'::jsonb,
  sort_order integer not null default 100,
  created_at timestamptz not null default now()
);

-- Litters gained photos after the first release; keep old databases in step.
alter table public.litters add column if not exists photos_json jsonb not null default '[]'::jsonb;

create index if not exists litters_status_idx on public.litters (status);
create index if not exists litters_birthdate_idx on public.litters (birthdate desc);

alter table public.litters enable row level security;

create policy "litters are public" on public.litters
  for select to anon, authenticated
  using (true);

create policy "staff manage litters" on public.litters
  for all to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ---------------------------------------------------------------------------
-- 4. Kittens
-- ---------------------------------------------------------------------------
create table if not exists public.kittens (
  id uuid primary key default gen_random_uuid(),
  litter_id uuid not null references public.litters (id) on delete cascade,
  slug text not null unique,
  name text not null,
  sex text not null check (sex in ('male', 'female')),
  color text not null,
  pattern text,
  status text not null
    check (status in ('available', 'under_evaluation', 'reserved', 'placed'))
    default 'available',
  temperament text,
  photos_json jsonb not null default '[]'::jsonb,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists kittens_litter_idx on public.kittens (litter_id);
create index if not exists kittens_status_idx on public.kittens (status);

alter table public.kittens enable row level security;

create policy "kittens are public" on public.kittens
  for select to anon, authenticated
  using (true);

create policy "staff manage kittens" on public.kittens
  for all to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ---------------------------------------------------------------------------
-- 5. Applications
-- ---------------------------------------------------------------------------
-- Anonymous INSERT only. Nothing here is ever readable from the browser: the
-- API route writes with the service role, staff read through the policy below.
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  kitten_id uuid references public.kittens (id) on delete set null,
  kitten_preference text,
  breed_preference text check (breed_preference in ('devon-rex', 'sphynx', 'either')),
  applicant_name text not null,
  email text not null,
  phone text,
  location text not null,
  household_members text,
  home_type text check (home_type in ('own', 'rent', 'other')),
  landlord_approval boolean,
  has_other_pets boolean not null default false,
  other_pets_details text,
  vet_reference text,
  breed_experience text,
  timeline text,
  breeding_rights boolean not null default false,
  indoor_only_agreement boolean not null default false,
  no_declaw_agreement boolean not null default false,
  spay_neuter_agreement boolean not null default false,
  vet_exam_agreement boolean not null default false,
  lifetime_return_agreement boolean not null default false,
  referral_source text,
  message text,
  status text not null
    check (status in ('pending', 'approved', 'waitlisted', 'declined'))
    default 'pending',
  created_at timestamptz not null default now()
);

create index if not exists applications_status_idx on public.applications (status, created_at desc);
create index if not exists applications_user_idx on public.applications (user_id);
create index if not exists applications_email_idx on public.applications (email);

alter table public.applications enable row level security;

-- Only a signed-in account may apply, and only in its own name. The API route
-- writes with the service role, so this policy is the second line of defence.
create policy "signed-in applicants submit applications" on public.applications
  for insert to authenticated
  with check (user_id = auth.uid());

create policy "staff read applications" on public.applications
  for select to authenticated
  using (public.is_staff());

create policy "staff update applications" on public.applications
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ---------------------------------------------------------------------------
-- 6. Reviews
-- ---------------------------------------------------------------------------
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  client_name text not null,
  location text,
  contact_email text,
  kitten_name text,
  breed text check (breed in ('devon-rex', 'sphynx')),
  litter_id uuid references public.litters (id) on delete set null,
  rating smallint check (rating between 1 and 5),
  content text not null,
  media_url text,
  media_type text check (media_type in ('image', 'video')),
  status text not null check (status in ('pending', 'published')) default 'pending',
  created_at timestamptz not null default now()
);

create index if not exists reviews_status_idx on public.reviews (status, created_at desc);
create index if not exists reviews_user_idx on public.reviews (user_id);

alter table public.reviews enable row level security;

-- Public can only ever read published reviews; submissions are pending.
create policy "published reviews are public" on public.reviews
  for select to anon, authenticated
  using (status = 'published');

create policy "signed-in adopters submit reviews" on public.reviews
  for insert to authenticated
  with check (status = 'pending' and user_id = auth.uid());

create policy "staff manage reviews" on public.reviews
  for all to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ---------------------------------------------------------------------------
-- 7. Care guides
-- ---------------------------------------------------------------------------
create table if not exists public.care_guides (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  breed text check (breed in ('devon-rex', 'sphynx')),
  category text,
  excerpt text,
  content_mdx text not null,
  cover_image_url text,
  read_time text,
  author text default 'Velvet Pixie Cattery',
  vet_reviewed boolean not null default false,
  takeaways_json jsonb not null default '[]'::jsonb,
  sort_order integer not null default 100,
  published_at date,
  updated_at timestamptz not null default now()
);

create index if not exists care_guides_published_idx on public.care_guides (published_at desc);

alter table public.care_guides enable row level security;

create policy "published care guides are public" on public.care_guides
  for select to anon, authenticated
  using (published_at is not null);

create policy "staff manage care guides" on public.care_guides
  for all to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- ---------------------------------------------------------------------------
-- 8. updated_at trigger
-- ---------------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists care_guides_touch_updated_at on public.care_guides;
create trigger care_guides_touch_updated_at
  before update on public.care_guides
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- 9. Storage
-- ---------------------------------------------------------------------------
-- cat-media  : kitten and parent photography, public read, staff write.
-- health-pdfs: screening reports handed to adopters, public read, staff write.
insert into storage.buckets (id, name, public)
values ('cat-media', 'cat-media', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('health-pdfs', 'health-pdfs', true)
on conflict (id) do nothing;

-- review-media : watermarked adopter photos, public read, staff write.
insert into storage.buckets (id, name, public)
values ('review-media', 'review-media', true)
on conflict (id) do nothing;

create policy "cat media is public" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'cat-media');

create policy "health pdfs are public" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'health-pdfs');

create policy "review media is public" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'review-media');

create policy "staff upload cat media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'cat-media' and public.is_staff());

create policy "staff update cat media" on storage.objects
  for update to authenticated
  using (bucket_id = 'cat-media' and public.is_staff())
  with check (bucket_id = 'cat-media' and public.is_staff());

create policy "staff delete cat media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'cat-media' and public.is_staff());

create policy "staff upload health pdfs" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'health-pdfs' and public.is_staff());

create policy "staff update health pdfs" on storage.objects
  for update to authenticated
  using (bucket_id = 'health-pdfs' and public.is_staff())
  with check (bucket_id = 'health-pdfs' and public.is_staff());

create policy "staff delete health pdfs" on storage.objects
  for delete to authenticated
  using (bucket_id = 'health-pdfs' and public.is_staff());

create policy "staff upload review media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'review-media' and public.is_staff());

create policy "staff update review media" on storage.objects
  for update to authenticated
  using (bucket_id = 'review-media' and public.is_staff())
  with check (bucket_id = 'review-media' and public.is_staff());

create policy "staff delete review media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'review-media' and public.is_staff());
