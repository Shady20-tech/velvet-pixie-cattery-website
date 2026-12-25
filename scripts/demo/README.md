# Demo mode

A preview build with working accounts, for showing the site to someone before a
real Supabase project exists. **Never deployed.** Vercel never runs any of this;
it only starts when you type the commands below.

## Run it

```bash
npm run demo:stub     # terminal 1 — fake Supabase on :54321, seeded from src/data
npm run demo:build    # terminal 2 — build with the demo keys
npm run demo:start    # then serve; PORT=3000 by default
```

Open the URL, then sign in with one of the demo accounts.

## Accounts

| Email | Password | What you see |
| --- | --- | --- |
| `breeder@velvetpixiecattery.com` | `VelvetPixie2026` | Staff. `/admin` opens the cattery desk: applications inbox, cats, litters, review queue, guides. |
| `adopter@velvetpixiecattery.com` | `VelvetPixie2026` | Signed-in visitor. The application, enquiry and review forms are unlocked. |

Both accounts are hard-coded in `supabase-stub.mjs`. Registration works too: any
new address is accepted and auto-confirmed, so you can sign in immediately
afterwards. A real deployment sends the confirmation link through Resend
instead.

## What the stub is

One Node process that answers the three Supabase APIs the site actually uses:

- **GoTrue** — password sign-in, refresh, signup, resend, verify, logout.
- **PostgREST** — the subset of filters the app sends (`eq`, `neq`, `is`,
  `not is null`, `in`, `gte`/`lte`, `like`, `order`, `limit`, `offset`, exact
  counts, `single`/`maybeSingle`, inserts, updates, deletes).
- **Storage** — in-memory upload and public read, enough for the photo path.

It seeds `cats`, `litters`, `kittens`, `reviews` and `care_guides` from
`src/data/*.ts`, so the preview shows exactly what the unconfigured site shows,
plus four demo applications and one pending review so the desk has something to
work on. Rows are given deterministic UUIDs so the admin edit forms validate.

State is in memory. Restarting the stub resets everything.

## Known limits

- **Photo uploads fail.** The uploader calls Supabase from the browser, and the
  browser cannot reach the stub running on your machine at `localhost:54321`
  unless you are browsing on that same machine. Everything else is server-side
  and works.
- **No email is sent.** Confirmations, enquiry notifications and Resend
  receipts are all skipped; the stub records what the app asked for at
  `http://localhost:54321/__log`, and the seeded tables are visible at
  `http://localhost:54321/__db`.
- **No RLS.** The stub ignores row-level security entirely. The real policies
  live in `supabase/migrations/`.

## Clean up

`npm run demo:build` leaves demo keys inside `.next`. Rebuild without the
runner (`npm run build`) before you deploy, or Vercel's own build will overwrite
it anyway.
