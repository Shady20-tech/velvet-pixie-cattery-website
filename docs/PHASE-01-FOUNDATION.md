# Phase 1 — Project Foundation, Design System & Layout Shell

Status: **complete** · Last updated: Phase 1 handoff
Repo: `Shady20-tech/velvet-pixie-cattery-website` · Branch: `main`
Site: **Velvet Pixie Cattery** — TICA/CFA-registered Devon Rex & Sphynx, United States

> This file is the running record of the phased build. Each phase appends a section here so the
> next session can resume without re-deriving decisions. **Read this file before starting Phase 2.**

---

## 1. What Phase 1 delivered

| Deliverable | Where it lives |
| --- | --- |
| Next.js App Router + TypeScript + Tailwind scaffold | `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs` |
| Design tokens (palette, type scale, radii, shadows, motion) | `src/app/globals.css` |
| Brand / contact / navigation source of truth | `src/lib/site.ts` |
| SEO + JSON-LD helpers | `src/lib/seo.ts` |
| Environment contract (Supabase, Resend stubs) | `src/lib/env.ts`, `.env.example` |
| Announcement bar, sticky header with mobile menu, footer | `src/components/layout/*` |
| Reusable editorial UI primitives | `src/components/ui/*` |
| Home page (9 sections) | `src/app/page.tsx` + `src/components/home/*` |
| All routes scaffolded and navigable | `src/app/<route>/page.tsx` |
| Metadata, sitemap, robots, OG image, 404 | `src/app/layout.tsx`, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `not-found.tsx` |

### Routes shipped (all static, all linked from nav/footer)

`/` · `/kings-and-queens` · `/kittens` · `/past-litters` · `/process` · `/apply` ·
`/care-guides` · `/reviews` · `/faq` · `/admin` (noindex placeholder) · `not-found` ·
`robots.txt` · `sitemap.xml` · `/opengraph-image`

### Copy rules enforced in Phase 1

The site is **not** a shop. Never introduce "Buy", "Buy Now", "Add to Cart", "Shop", "Checkout",
"Product", or price-per-item language. Approved verbs: **Reserve**, **Apply**, **Adoption
Application**, **Waitlist**, **Match**. Every CTA routes to `/apply` or `/kittens#waitlist`.

---

## 2. Design system (locked tokens)

Defined once in `src/app/globals.css` under Tailwind v4 `@theme`, so they are available as
utilities (`bg-ivory`, `text-plum`, `border-stone`, `font-display`, …). Do not hardcode hex values
in components.

| Token | Value | Use |
| --- | --- | --- |
| `--color-ivory` | `#FAF8F5` | Page background (warm alabaster) |
| `--color-alabaster` | `#F3EEE7` | Alternating section wash |
| `--color-espresso` | `#1E1B18` | Primary text, dark bands, footer |
| `--color-espresso-soft` | `#3A3532` | Secondary headings |
| `--color-espresso-muted` | `#6B625B` | Body copy on light surfaces |
| `--color-plum` | `#5C3D4E` | Primary accent / CTA fill |
| `--color-plum-deep` | `#452C3A` | Gradient base for dark bands |
| `--color-champagne` | `#C6A77A` | Hairline accents, eyebrows, numerals |
| `--color-stone` | `#E8E2D9` | Card and section borders |
| `--color-stone-deep` | `#D6CCBF` | Stronger dividers |

Typography: `Cormorant Garamond` (`font-display`, italic used for the second clause of headings)
and `Inter` (`font-sans`) loaded through `next/font/google` in `src/app/layout.tsx` and exposed as
CSS variables.

Editorial primitives (all in `globals.css`): `.shell` (max-width + gutters), `.eyebrow` (letterspaced
label), `.display-1/2/3` (fluid serif scale), `.lead`, `.card`, `.link-underline`, `.rule`,
`.hairline`, `.media-frame`, `.reveal` transitions, plus `@keyframes fade-up` / `fade-in`.

Motion: CSS-only fade/slide reveals via `<Reveal>` (`IntersectionObserver`, no animation library),
respecting `prefers-reduced-motion`.

---

## 3. File map

```
src/
├─ app/
│  ├─ layout.tsx            # fonts, metadata template, JSON-LD, header/footer shell
│  ├─ page.tsx              # home (composes components/home/*)
│  ├─ globals.css           # design tokens + editorial utilities
│  ├─ sitemap.ts robots.ts opengraph-image.tsx icon.svg not-found.tsx
│  ├─ admin/page.tsx        # Phase 5 placeholder, noindex
│  ├─ apply/page.tsx        # application form (static, Phase 4 wiring)
│  ├─ care-guides/ kittens/ kings-and-queens/ past-litters/ process/ reviews/ faq/
├─ components/
│  ├─ layout/  announcement-bar.tsx  site-header.tsx  site-footer.tsx
│  ├─ home/    hero, trust-strip, cattery-intro, breed-section, kittens-preview,
│  │           process-preview, health-band, faq-preview, closing-cta
│  └─ ui/      button-link, section-heading, page-intro, media-frame, logo, ornament,
│              reveal, faq-list, phase-note, page-cta
└─ lib/  site.ts  seo.ts  env.ts  content.ts
docs/PHASE-01-FOUNDATION.md  ← this file
```

`src/lib/content.ts` holds typed editorial data (breeds, principles, process steps, health
safeguards, FAQ, care guides, waitlist steps). Phase 4 replaces the kitten/listing parts with
Supabase queries while keeping the same shapes.

---

## 4. Placeholders that still need owner input

Grep for `PLACEHOLDER` before launch. Values live in `src/lib/site.ts` unless noted.

- `registrations.tica` / `registrations.cfa` — real TICA and CFA cattery registration numbers.
- `location.region` — US state (used in footer, JSON-LD `addressRegion`).
- Social links in `siteConfig.socials` — confirm handles before going live.
- All photography — every `<MediaFrame>` is a labelled placeholder ("Portrait reserved",
  "Photography reserved"); no stock or AI-generated cat photos are used anywhere.
- Reviews on `/reviews` are clearly marked as reserved slots until real adopter quotes exist.
- Legal copy (contract terms, health guarantee wording) is drafted but must be reviewed by the
  owner/vet before launch.

---

## 5. Environment contract (Phase 4 hooks)

`.env.example` already documents every variable Phase 4 will need:

```
NEXT_PUBLIC_SITE_URL
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
RESEND_API_KEY
RESEND_FROM_ADOPTIONS / RESEND_FROM_HEALTH / RESEND_FROM_HELLO
ADOPTIONS_INBOX / HEALTH_INBOX / HELLO_INBOX
NEXT_PUBLIC_TICA_REGISTRATION / NEXT_PUBLIC_CFA_REGISTRATION
```

`src/lib/env.ts` reads them with safe fallbacks so the site builds with an empty environment.
Nothing in Phase 1 makes a network call — the application form and waitlist are `preventDefault`
previews with a clear "wired in Phase 4" note.

---

## 6. SEO / AEO / GEO foundation

- `src/app/layout.tsx`: `metadataBase`, title template `%s | Velvet Pixie Cattery`, OpenGraph,
  Twitter card, canonical, `robots` defaults.
- `createMetadata()` in `src/lib/seo.ts` emits per-page canonical, OG/Twitter, keywords, and uses
  `title: { absolute }` so the root template is never applied twice.
- JSON-LD: `Organization` + `WebSite` graph in the root layout (`@id`s, logo, three email
  `ContactPoint`s, address placeholders, registration identifiers), and `FAQPage` on `/faq` via
  `faqJsonLd()` in `src/lib/seo.ts`. Keep FAQ markup on `/faq` only to avoid duplicate FAQ entities.
- `robots.ts` disallows `/admin` and `/api/`; `sitemap.ts` is generated from `routes` in
  `src/lib/site.ts` — add new public routes there, not in the sitemap file.
- `/admin` is `noindex, nofollow`.

---

## 7. Verification (Phase 1 exit criteria)

```
npm run lint        # eslint .            → 0 errors, 0 warnings
npm run typecheck   # tsc --noEmit        → clean
npm run build       # next build          → 16/16 routes prerendered as static
```

Manual browser pass at 1440px on `/`, `/apply`, `/kittens`, `/kings-and-queens`:
nav fits on one line, no horizontal scroll, no overlapping labels, all reveals fire, footer emails
render on one line, page titles show a single brand suffix.

### Gotchas discovered (do not regress)

1. **Dev preview host** — `next.config.ts` sets
   `allowedDevOrigins: ["*.prod-runtime.all-hands.dev"]`. Without it, `/_next/*` assets are blocked
   and client JS never hydrates (reveal animations leave content invisible).
2. **Apostrophes in JSX text** — `react/no-unescaped-entities` fails the build; use `&apos;` /
   `&rsquo;`.
3. **Page titles** — always go through `createMetadata()`; it returns `title: { absolute }` so the
   root template does not duplicate the cattery name.
4. **Nav breakpoint** — the full 7-link nav + CTA only fits at `xl` (1280px+). Below that the
   hamburger is the single source of navigation; keep labels `whitespace-nowrap`.
5. **Reveal components** — anything wrapped in `<Reveal>` is invisible until hydrated. Never wrap
   above-the-fold critical copy in `Reveal`; the hero uses `animate-fade-up` instead.

---

## 8. Phase 2 starting point

Phase 1 intentionally ships **placeholder content only**. Phase 2 should:

1. Replace `MediaFrame` placeholders with real, optimised imagery (`next/image`, `public/` or
   Supabase Storage later) — keep the labelled-frame fallback for missing photos.
2. Populate `src/lib/content.ts` with verified breeder copy: real Kings & Queens profiles
   (pedigree, registration, HCM scan dates, temperament), breed-specific care guides, and the
   adoption contract summary.
3. Add per-page `FAQPage` / `BreadcrumbList` JSON-LD where the brief calls for it.
4. Keep the token system, `.shell` layout, and CTA language untouched so later phases stay
   visually consistent.

---

# Phase 2 — High-Trust Homepage & Trust Architecture

Status: **complete** · Repo: `Shady20-tech/velvet-pixie-cattery-website` · Branch: `main`

Goal: a visitor should decide the cattery is real and reachable **within three seconds** — registry,
health testing, contact address and a face, before any kitten is shown.

## 1. Homepage order (locked)

| # | Section | Component | Job |
| --- | --- | --- | --- |
| 1 | Hero | `home/hero.tsx` | Editorial headline, 4:5 breeder-photo frame, dual CTA, TICA/CFA ribbon chips |
| 2 | Health banner | `home/health-banner.tsx` | "100% HCM Echocardiogram & DNA Health-Tested Parents" + sample-report modal |
| 3 | Registry strip | `home/registry-strip.tsx` | 5 verifications: TICA, CFA, HCM annual, FeLV/FIV, lifetime take-back |
| 4 | Cattery intro | `home/cattery-intro.tsx` | Who we are, one litter at a time |
| 5 | Breeds | `home/breed-section.tsx` | Devon Rex / Sphynx side by side, each linking to its care guide **and** parent profiles |
| 6 | Kings & Queens | `home/parents-preview.tsx` | 4 cards: breed + role, registered name, HCM scan badge, panel note |
| 7 | Adoption steps | `home/adoption-steps.tsx` | 4 steps: apply → approve/waitlist → updates & vet checks → home at 12–16 weeks |
| 8 | Kittens preview | `home/kittens-preview.tsx` | Waitlist-first state while no litter is public |
| 9 | Testimonials | `home/testimonials-preview.tsx` | Photo / video / written review slots, each tied to a completed adoption |
| 10 | Scam callout | `home/scam-callout.tsx` | One domain, one inbox; never crypto/gift cards/wire to an individual |
| 11 | FAQ preview | `home/faq-preview.tsx` | Top objections answered inline |
| 12 | Closing CTA | `home/closing-cta.tsx` | Apply / waitlist |

`home/trust-strip.tsx` and `home/process-preview.tsx` were replaced by the registry strip and the
4-step adoption section.

## 2. Assets (`public/`)

| File | Source | Notes |
| --- | --- | --- |
| `brand/velvet-pixie-logo.png` | supplied logo (`imgur.com/gJi8Htg`) | 1024×1024, light background — use `mix-blend-multiply` on ivory, never on dark |
| `brand/velvet-pixie-logo-256.png` | derived | embedded in the OG image as base64 (satori cannot read `/public` paths) |
| `brand/tica-badge.jpg`, `brand/cfa-badge.jpg` | supplied (`MCIi9gt`, `vWHRS4i`) | show ribbons, cropped to 9×9 circles in hero + registry strip |
| `images/hero-breeder-slot.png` | generated placeholder | 960×1200 (4:5) plum editorial plate, labelled "Real breeder photo slot" |
| `documents/sample-health-report.pdf` | generated sample | 1 page, watermarked `SAMPLE`, carries the domain + `health@` address |

App icons come from the real logo: `src/app/icon.png` (512) and `src/app/apple-icon.png` (180).
`src/app/icon.svg` was removed so the raster logo wins.

**Placeholder policy (do not relax):** no stock photography, no invented cat names, no invented
testimonials, no invented registration numbers. Empty slots are labelled as slots. The sample PDF is
banner-stamped "not a veterinary record" because a realistic-looking fake health report is a
liability, not a trust signal.

## 3. New components / APIs

- `ui/document-preview.tsx` (client) — native `<dialog>` + `showModal()`, PDF in an iframe,
  Open/Download/Close actions, scroll lock, backdrop-click and Escape to close. Backdrop styling
  lives in `globals.css` (`dialog.document-dialog::backdrop`), not in Tailwind — the `backdrop:`
  variant is unreliable across Tailwind v4 versions.
- `ui/page-intro.tsx` now accepts `path`; when present it emits `BreadcrumbList` JSON-LD via
  `breadcrumbJsonLd()` (`lib/seo.ts`). All eight interior pages pass it.
- `lib/content.ts` gained `verifications`, `parentsPreview`, `adoptionSteps`, `testimonialSlots`.
  Keep placeholder markers (`[Month Year]`, "Registered name pending") until verified data lands.
- `/care-guides` gained a "Choose by breed" block with `#devon-rex` / `#sphynx` anchors so the home
  breed cards can deep-link.

## 4. Gotchas added this phase

1. **Anchor offset** — `html { scroll-padding-top: 7rem }` in `globals.css`; without it, in-page
   links (`/process#health-guarantee`, `/care-guides#sphynx`) land under the sticky header.
2. **Hero image must be `next/image` with `priority`** — it is the LCP element; `sizes` is
   `(min-width: 1024px) 44vw, 92vw`.
3. **PDF iframes** render in Chrome/Firefox/Edge but not on iOS Safari. Always keep the Open and
   Download links visible next to the preview.
4. **Registry strip grid** — 5 items: use `grid-cols-1 sm:grid-cols-2 lg:grid-cols-5` with
   `last:sm:col-span-2 last:lg:col-span-1`, otherwise the `gap-px` stone background leaks as an
   empty beige cell.
5. **OG image** — `readFile(process.cwd() + "/public/...")` then inline base64; a relative `src`
   silently renders nothing in satori.

## 5. Verification

```
npm run typecheck   # clean
npm run lint        # clean
npm run build       # 17 routes prerendered (icon.png + apple-icon.png added)
```

Manual pass (1440px and 390px): hero, health banner, registry strip, breeds, parents, steps,
kittens, testimonials, scam callout, FAQ. Sample-report modal opens, renders the PDF, closes on
backdrop/Escape/button. `/documents/sample-health-report.pdf` → 200.

## 6. Phase 3 starting point

1. Replace `images/hero-breeder-slot.png` and every `MediaFrame` with real cattery photography
   (`next/image`, 4:5 and 3:4 crops, `alt` text describing the actual cat).
2. Publish real parent records — registered names, colour codes, scan dates — in
   `lib/content.ts`, then swap the home preview to read the same data as `/kings-and-queens`.
3. Keep the three inboxes (`adoptions@`, `health@`, `hello@`) as the only contact channels; the
   scam callout copy depends on it.
4. Do not add pricing, "buy" language, or star ratings until real data exists.
