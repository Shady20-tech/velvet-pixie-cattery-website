-- ---------------------------------------------------------------------------
-- Velvet Pixie Cattery — development seed
--
-- Invented records, for local/staging only. They exist so the mappers and the
-- pages can be exercised against real Postgres. Do not run this against the
-- production project: the health results and adopter quotes are not real.
--
-- Run after schema.sql:
--   supabase db execute --file supabase/seed.sql
-- or paste into the SQL editor.
-- ---------------------------------------------------------------------------

truncate table public.kittens, public.litters, public.cats, public.reviews,
  public.care_guides restart identity cascade;

-- Kings & Queens -------------------------------------------------------------
insert into public.cats (
  slug, name, registered_name, breed, role, sex, birthdate, color, pattern,
  eye_colour, weight_kg, titles, registration, summary, personality, traits,
  pedigree_json, hcm_scan_date, hcm_result, felv_fiv_status, cms_pkd_results,
  health_pdf_url, photos_json, is_featured
) values
(
  'devon-king-ash', 'Ash', 'Velvet Pixie Aether', 'devon-rex', 'king', 'male',
  '2022-04-18', 'Blue', 'mink', 'Aquamarine', 3.60,
  '["TICA Champion"]'::jsonb,
  '{"tica": null, "cfa": null}'::jsonb,
  'Our foundation Devon king. Soft, rippled coat, and the temperament that makes the breed worth having.',
  'Confident with strangers, sociable, and gentle with kittens even when they climb him.',
  '[{"label":"Coat","value":"Short, wavy, dense"},{"label":"Build","value":"Medium, fine-boned"},{"label":"Energy","value":"High, playful into adulthood"}]'::jsonb,
  '{"sire":{"name":"Ch. Silvermoon Kestrel","detail":"Blue mink · Devon Rex"},"dam":{"name":"Velvet Pixie Nightjar","detail":"Blue tortie · Devon Rex"}}'::jsonb,
  '2026-03-11', 'clear', 'No evidence of HCM. Interpretation 1.42, IVSd 4.1 mm.', 'negative', '2026-01-22', 'Negative on both.',
  '{"cms":{"status":"clear","date":"2024-02-08","detail":"Clear — not affected, not a carrier."},"pkd":{"status":"clear","date":"2024-02-08","detail":"Clear."},"pkd_def":{"status":"clear","date":"2024-02-08","detail":"Clear."}}'::jsonb,
  null,
  '[]'::jsonb, true
),
(
  'sphynx-queen-saffy', 'Saffy', 'Velvet Pixie Saffron Silk', 'sphynx', 'queen', 'female',
  '2023-01-15', 'Cream', 'bicolour', 'Gold', 3.50,
  '[]'::jsonb,
  '{"tica": null, "cfa": null}'::jsonb,
  'Our youngest queen and the friendliest cat in the house. Raised here, so visiting children are furniture.',
  'Warm, tolerant, and always in the middle of whatever is happening.',
  '[{"label":"Skin","value":"Fine down, weekly bath"},{"label":"Build","value":"Petite, rounded"},{"label":"Energy","value":"Playful, food-motivated"}]'::jsonb,
  '{"sire":{"name":"Velvet Pixie Onyx Ember","detail":"Black solid · Sphynx"},"dam":{"name":"Velvet Pixie Juniper","detail":"Blue bicolour · Sphynx"}}'::jsonb,
  '2026-05-06', 'clear', 'No evidence of HCM. Interpretation 1.33, IVSd 3.9 mm.', 'negative', '2026-01-22', 'Negative on both.',
  '{"cms":{"status":"clear","date":"2024-05-20","detail":"Clear — not affected, not a carrier."},"pkd":{"status":"clear","date":"2024-05-20","detail":"Clear."}}'::jsonb,
  null,
  '[]'::jsonb, true
);

-- Litter ---------------------------------------------------------------------
with sire as (select id from public.cats where slug = 'devon-king-ash'),
     dam as (select id from public.cats where slug = 'sphynx-queen-saffy')
insert into public.litters (title, breed, birthdate, sire_id, dam_id, status, description, go_home_from)
select 'Litter VII', 'devon-rex', '2026-11-06', sire.id, dam.id, 'current',
       'Four kittens, all thriving, raised in the corner of the living room so the vacuum and the doorbell are normal.',
       '2027-01-29'
from sire, dam;

insert into public.kittens (litter_id, slug, name, sex, color, pattern, status, temperament, photos_json, notes)
select l.id, v.slug, v.name, v.sex, v.color, v.pattern, v.status, v.temperament, '[]'::jsonb, v.notes
from public.litters l
cross join (values
  ('kitten-pip',   'Pip',  'female', 'Blue',     'mink',     'available',        'Bold, first to investigate, sleeps on shoulders.', 'The smallest of the four and the one who starts everything.'),
  ('kitten-wren',  'Wren', 'female', 'Cinnamon', 'tabby',    'under_evaluation', 'Quiet, watchful, warms up once the room settles.', 'Staying with us a little longer while we watch her growth.'),
  ('kitten-sable', 'Sable','male',   'Black',    'smoke',    'reserved',         'Calm, food-motivated, endlessly patient with children.', 'Reserved by a family in Denver after a video call.'),
  ('kitten-moth',  'Moth', 'male',   'Blue',     'solid',    'available',        'Playful, chatty, follows you into every room.', 'The most people-focused kitten in the litter.')
) as v(slug, name, sex, color, pattern, status, temperament, notes)
where l.title = 'Litter VII';

-- Reviews --------------------------------------------------------------------
insert into public.reviews (client_name, location, kitten_name, breed, rating, content, media_type, status, created_at)
values
(
  'The Okonkwo family', 'Raleigh, NC', 'Otto', 'devon-rex', 5,
  'The wait was longer than we expected — about fourteen months from application to pickup. In hindsight that is the point: no litter was rushed to fill a queue. We would wait again.',
  'image', 'published', '2026-07-02'
),
(
  'Sam & Dev', 'Chicago, IL', 'Tamsin', 'sphynx', 5,
  'We were nervous about a hairless cat in a cold apartment. The answer was practical, not dismissive: heated bed, sweater fit, and a video call to check the room before we committed.',
  'video', 'published', '2026-09-18'
),
(
  'A household in Ohio', 'Columbus, OH', 'Moth', 'devon-rex', 4,
  'Submitted through the review form and waiting on approval.',
  'image', 'pending', '2026-12-01'
);

-- Care guide -----------------------------------------------------------------
insert into public.care_guides (
  slug, title, breed, category, excerpt, content_mdx, read_time, vet_reviewed, takeaways_json, published_at
) values
(
  'sphynx-bath-routine',
  'Sphynx bathing, without the drama',
  'sphynx',
  'Skin & grooming',
  'A weekly routine that keeps hairless skin healthy and the ears clean, in seven steps.',
  $$## Why hairless skin needs a routine

A Sphynx is not a cat without a coat. The skin produces sebum exactly as a coated cat does, and it has nowhere to put it. Oil collects in the folds and under the chin.

> **What never goes on a cat**
> Human shampoo, dish soap, tea tree oil, and anything containing essential oils or permethrin.

## The bath, step by step

1. Warm the room first. 24 °C and a towel ready.
2. Fill a basin or sink to ankle depth at 37–38 °C.
3. Wet the body with a cloth or jug, keeping water out of the ears.
4. Apply a cat-specific, fragrance-free cleanser, work into the folds, rinse twice.
5. Wrap the cat in a warm towel immediately.
6. Clean the ears after the bath, not before.
7. Reward every time.

## Ears, weekly, five minutes

- Squeeze cat ear cleaner onto a cotton pad, not into the canal.
- Wipe the outer folds and the visible part of the canal.
- Never push a cotton bud into the ear canal.
- One pad per ear.
$$,
  '6 min', true,
  '["Bathe every 1–2 weeks with a cat-specific cleanser","Clean ears weekly, cotton pad on the folds only","Warmth is a welfare need, not a luxury"]'::jsonb,
  '2026-10-02'
);
