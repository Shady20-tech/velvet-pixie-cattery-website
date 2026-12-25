# Deploying Velvet Pixie Cattery

This is the runbook for putting `velvetpixiecattery.com` live on Vercel with Supabase, Resend and
Cloudflare, and for proving afterwards that the deploy is actually healthy. It assumes the code in
`main` is what you intend to ship.

Every step that can silently half-work is followed by a check. Do the checks — a deploy that
returns 200 but has no `og:image` is not a deploy.

---

## 0. Before you start

| Account | Free tier? | What it is for |
| --- | --- | --- |
| [Vercel](https://vercel.com) | Yes | Hosting the Next.js app |
| [Supabase](https://supabase.com) | Yes | Postgres, storage buckets, accounts |
| [Resend](https://resend.com) | Yes (limited) | Transactional email (confirmation links, application notices) |
| [Cloudflare](https://cloudflare.com) | Yes | DNS for the domain, free Email Routing for the three inboxes |
| [Formspree](https://formspree.io) | Yes | Delivery fallback for the forms, so a Resend outage cannot lose an adopter |

You also need the domain's nameservers pointed at Cloudflare, and the GitHub repository connected to
Vercel.

---

## 1. Supabase

1. Create a project (pick the region closest to Tampa — `us-east-1`).
2. **SQL editor → paste and run `supabase/schema.sql`.** Then run
   `supabase/migrations/0002-accounts-and-review-media.sql` if your project predates it (running it
   twice is safe; every statement is idempotent).
3. Confirm the objects exist:

   ```sql
   select table_name from information_schema.tables
   where table_schema = 'public' order by 1;

   select id, public from storage.buckets order by 1;
   ```

   Expect the tables `applications`, `care_guides`, `cats`, `kittens`, `litters`, `reviews`, `staff`
   and the buckets `cat-media`, `health-pdfs`, `review-media`.

4. **Create the breeder's account:** Authentication → Users → *Add user*, with
   `adoptions@velvetpixiecattery.com`, and let Supabase send the invite.
5. **Grant that account the cattery desk:**

   ```sql
   insert into public.staff (user_id, email)
   values ('<auth user uuid>', 'adoptions@velvetpixiecattery.com');
   ```

   Without this row the admin area redirects to `/admin/login` forever, because nothing is writable
   without `is_staff()`.

6. **Copy the keys** from Project Settings → API: `Project URL`, `anon public`, `service_role`.
   The `service_role` key bypasses RLS. It belongs in Vercel's environment variables and nowhere
   else — never in a `NEXT_PUBLIC_*` name and never in the browser.

7. **Auth settings:** Authentication → URL Configuration. Set *Site URL* to
   `https://www.velvetpixiecattery.com` and add `https://www.velvetpixiecattery.com/auth/confirm`
   to *Redirect URLs*. Skip this and confirmation links will bounce to `localhost`.

8. Turn on **daily backups** (Database → Backups) if your plan includes them.

---

## 2. Resend

1. Add the domain `velvetpixiecattery.com` in Resend → Domains.
2. Resend gives you DKIM/SPF records; add them in Cloudflare (step 3) exactly as shown. Verify the
   domain before sending anything real — unverified domains only deliver to your own address.
3. Create an API key with sending permission, then set `RESEND_API_KEY` in Vercel.
4. Keep the three senders separate. They are already in `.env.example`:
   `RESEND_FROM_ADOPTIONS`, `RESEND_FROM_HEALTH`, `RESEND_FROM_HELLO`.

**Check:** send a test from Resend's dashboard to a Gmail address and confirm SPF and DKIM pass in
"Show original". A message that lands in spam is a DNS problem, not a code problem.

---

## 3. Cloudflare DNS and email routing

### 3.1 The site

| Type | Name | Value | Proxy |
| --- | --- | --- | --- |
| `A` | `@` | `76.76.21.21` (Vercel's value — confirm in Vercel → Domains) | DNS only at first |
| `CNAME` | `www` | `cname.vercel-dns.com` | DNS only at first |

Leave the proxy grey (DNS only) until the certificate has issued and the domain verifies in Vercel.
Turning the orange cloud on first is the most common cause of "redirect too many times" on Vercel.

### 3.2 The three inboxes, free

Cloudflare → Email → Email Routing → enable, then create three custom addresses, each forwarding to
the breeder's private inbox:

| Address | Purpose |
| --- | --- |
| `adoptions@velvetpixiecattery.com` | Applications, waitlist, reservation questions, automated confirmations |
| `health@velvetpixiecattery.com` | Vet records, HCM scans, guarantee documents, spay/neuter proof |
| `hello@velvetpixiecattery.com` | General enquiries, press, past-client photos, scam checks |

Cloudflare adds the MX and TXT records for you; do not add a second MX elsewhere or mail will split.

### 3.3 Resend

Add the DKIM, SPF (`send.velvetpixiecattery.com` subdomain records) and DMARC TXT records Resend
provides. Email Routing and Resend coexist because Resend sends from a subdomain.

**Check:** email all three addresses from an outside account and confirm each arrives, then hit
"reply" and confirm the reply address is the same address.

---

## 4. Vercel

1. **Import the repository.** Framework preset: Next.js. No build overrides are needed.
2. **Environment variables** (Production and Preview). Everything from `.env.example`:

   | Variable | Scope | Notes |
   | --- | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | all | `https://www.velvetpixiecattery.com` — drives canonicals, sitemap, email links |
   | `NEXT_PUBLIC_SUPABASE_URL` | all | Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | all | Public by design; RLS does the work |
   | `SUPABASE_SERVICE_ROLE_KEY` | production only | Server-side writes and the moderation queue |
   | `RESEND_API_KEY` | production only | |
   | `RESEND_FROM_ADOPTIONS` / `_HEALTH` / `_HELLO` | production | `Velvet Pixie <adoptions@…>` form |
   | `ADMIN_NOTIFY_EMAIL` | production | Where the notification copy of an application goes |
   | `FORMSPREE_FORM_ID` / `FORMSPREE_ENQUIRY_FORM_ID` | production | Fallback delivery |

3. **Deploy.** The first build prerenders the public pages; with no Supabase keys it renders the
   `src/data` fallback, which is by design.
4. **Add the domain** in Vercel → Settings → Domains: `velvetpixiecattery.com` and
   `www.velvetpixiecattery.com`, with `www` as the primary. Vercel redirects the apex to it.
5. **Deployment protection:** if preview deployments are protected, generate a *Protection Bypass for
   Automation* secret before running the audits against a preview URL:

   ```bash
   curl -H "x-vercel-protection-bypass: <secret>" https://<preview-url>
   ```

6. **Re-deploy after the environment variables are saved.** A build that ran before the keys existed
   has baked-in fallbacks.

---

## 5. Verify the deploy

Run these against the live domain, in order. Do not skip step 3.

```bash
# 1. The site answers
curl -sI https://www.velvetpixiecattery.com | head -3

# 2. The SEO/AEO audit: titles, descriptions, canonicals, og:image, JSON-LD,
#    alt text, placeholders, inbound internal links — every page in the sitemap.
BASE_URL=https://www.velvetpixiecattery.com npm run audit:site

# 3. Lighthouse with score floors (needs Chrome; set CHROME_PATH if it is not on PATH).
BASE_URL=https://www.velvetpixiecattery.com CHROME_PATH=/usr/bin/chromium npm run audit:lighthouse

# 4. Robots and sitemap
curl -s https://www.velvetpixiecattery.com/robots.txt
curl -s https://www.velvetpixiecattery.com/sitemap.xml | head -20
```

Then, by hand:

- [ ] `/` shows the announcement bar, the hero, and a footer with all three emails.
- [ ] The social buttons point at the breeder's real profiles (see the Phase 7 hand-off — the
      handles in `src/lib/site.ts` are guesses).
- [ ] `/apply` asks you to sign in; creating an account sends a Resend confirmation email whose link
      returns to the live domain, not `localhost`.
- [ ] A submitted application appears in `/admin/applications` and a notification email arrives at
      `ADMIN_NOTIFY_EMAIL`.
- [ ] `/admin` is reachable only with the `staff` account, and `/admin` is `noindex`.
- [ ] `/privacy` and `/terms` render with their "on this page" rails.
- [ ] Paste `/`, `/faq` and one care guide into the [Rich Results Test](https://search.google.com/test/rich-results)
      — expect Organization/WebSite/LocalBusiness, FAQPage and Article, with no errors.
- [ ] Share a page in a messaging app and confirm the card image appears (this is the `og:image` bug
      from Phase 6 — it must stay fixed).

Finally: add the property to Google Search Console and Bing Webmaster Tools and submit
`https://www.velvetpixiecattery.com/sitemap.xml`.

---

## 6. Routine operations

| Task | How |
| --- | --- |
| Add a cat, litter, kitten, review or care guide | `/admin` — the public pages revalidate on write |
| Change copy that is not in the database | Edit the file in `src/`, push to `main` |
| Re-check SEO after content changes | `BASE_URL=… npm run audit:site` |
| Re-check performance | `BASE_URL=… npm run audit:lighthouse` |
| Rotate the Resend key | Resend → API keys → revoke, create, update Vercel, redeploy |
| Rotate the Supabase service key | Supabase → Settings → API → *Reset*, update Vercel, redeploy |
| Restore data | Supabase → Backups |

---

## 7. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| Pages show invented cats after deploy | Supabase env vars missing or saved after the build | Set them, then redeploy |
| No social card when a link is shared | A page's metadata overrode `openGraph` without `images` | Pass `images` through `createMetadata()` |
| Confirmation email links go to `localhost` | Supabase *Site URL* / *Redirect URLs* not updated | Fix in Authentication → URL Configuration |
| `/admin` bounces to `/admin/login` while signed in | No `staff` row for that user | `insert into public.staff …` |
| Forms say delivery is unavailable | No `RESEND_API_KEY` and no `FORMSPREE_FORM_ID` | Set at least one; the forms fail closed on purpose |
| A fix "does nothing" locally | A stale `next start` is serving an older prerender | `for pid in $(pgrep -f next-server); do kill -9 $pid; done`, then `next build && next start` |
| Lighthouse mobile LCP hovers at ~3 s | 200 KB of HTML plus three preloaded fonts on simulated slow 4G | Expected; unthrottled LCP is ~0.2 s. Do not chase it by dropping `swap` |
| A `[PLACEHOLDER]` string appears on the site | A new field bypassed `publishedValue()` | Use `publishedValue()` or fill the real value |

---

## 8. What is still a placeholder

These are deliberately unresolved and are safe to leave until the owner supplies them:

- `siteConfig.registrations.tica` / `.cfa` — the announcement bar hides the "Reg #" until they are
  real, and the JSON-LD omits `identifier`.
- The social handles in `siteConfig.socials` — confirm or remove.
- `src/data/*` — the fallback records are staging copy; real records go in through `/admin`.
