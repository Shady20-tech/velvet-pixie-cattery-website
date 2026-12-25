# Supabase — Velvet Pixie Cattery

## 1. Create the project

1. Create a project at [supabase.com](https://supabase.com) (free tier is enough to start).
2. Project Settings → API: copy the project URL, the `anon` key and the `service_role` key into
   `.env.local` (see `.env.example`).

## 2. Apply the schema

Paste `supabase/schema.sql` into the SQL editor and run it, or use the CLI:

```bash
supabase link --project-ref <ref>
supabase db execute --file supabase/schema.sql
```

It creates: `staff`, `cats`, `litters`, `kittens`, `applications`, `reviews`, `care_guides`, the
`is_staff()` helper, all RLS policies, both storage buckets and the `updated_at` trigger.

## 3. Grant yourself admin

Create a user in Authentication → Users, then insert its id:

```sql
insert into public.staff (user_id, email)
values ('<auth user uuid>', 'adoptions@velvetpixiecattery.com');
```

Nothing is writable without a `staff` row — the service-role key bypasses RLS, a logged-in browser
session does not.

## 4. Import records

There is no seed file in this repository, deliberately: staging rows written by hand (invented names,
birthdates, echocardiogram results, adopter quotes) must never reach a deployed database. Add records
through the Supabase table editor or the admin surface, and only real, verified ones.

While Supabase is unconfigured, `src/lib/cms.ts` falls back to `src/data/`, so the site renders either
way. If you want local staging rows for development, keep them in `supabase/seed.sql` — that path is
gitignored.

## 5. Row-level security summary

| Table          | anon                        | authenticated           |
| -------------- | --------------------------- | ----------------------- |
| `cats`         | read                        | full, if `is_staff()`   |
| `litters`      | read                        | full, if `is_staff()`   |
| `kittens`      | read                        | full, if `is_staff()`   |
| `reviews`      | read published, insert own  | full, if `is_staff()`   |
| `care_guides`  | read published              | full, if `is_staff()`   |
| `applications` | insert only                 | read/update if `is_staff()` |
| `staff`        | none                        | read if `is_staff()`    |

`applications` is deliberately write-only for the public: the API route inserts and the breeder
reads, but no browser can enumerate applicants.

## 6. Storage

`cat-media` and `health-pdfs` are public-read, staff-write. **Health PDFs are public by product
decision**: anyone with the URL can read a screening report. If that stops being acceptable, flip the
bucket to private and serve signed URLs from a server component — the `cats.health_pdf_url` column
would then hold a storage path rather than a public URL.

## 7. Email and forms

Supabase stores; it does not send. Applications go out through Formspree (always, when configured)
and Resend (confirmation to the applicant, notification to `adoptions@velvetpixiecattery.com`).
See `../docs/PHASE-01-FOUNDATION.md` § Phase 4.
