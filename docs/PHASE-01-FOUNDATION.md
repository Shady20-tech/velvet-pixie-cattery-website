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

---

# Phase 2.5 — Brand logo, type scale and accessibility pass

Status: **complete** · Requested by the owner: use the supplied logo, and make every text
readable for visitors with low vision.

## 1. Logo implementation

| Asset | How it is used |
| --- | --- |
| `public/brand/velvet-pixie-logo.png` | Source of truth: Sphynx head, gold ribbon, "VELVET PIXIE / CATTERY" wordmark, near-white ground |
| `public/brand/velvet-pixie-mark.png` | Cropped head + ribbon only (560×560), used in the header and footer |
| `public/brand/velvet-pixie-logo-256.png` | Embedded in the OG image |
| `src/app/icon.png`, `src/app/apple-icon.png` | Favicon / touch icon, generated from the logo |

The header keeps a **text** wordmark next to the mark on purpose: at a 44–48px header height the
wordmark baked into the logo would render around 6px tall, which fails the whole point of this
phase. The mark is decorative (`alt=""`) because the surrounding link already carries
`aria-label="Velvet Pixie Cattery — home"`.

The logo's ground is near-white, so the header uses `mix-blend-multiply` to dissolve it into the
ivory header. The footer is dark, so the inverse tone sits the mark on an ivory tile instead —
multiply on a dark background would go muddy.

## 2. Type scale

Every `text-[Npx]` utility in `src` was converted to rem so the reader's text-size choice scales
the entire site. Nothing renders below **13px** any more; body copy starts at **17px**.

| Was | Now | Used for |
| --- | --- | --- |
| 9–11.5px | `0.8125rem` (13px) | Micro labels, eyebrows, registry chips |
| 12–12.5px | `0.875rem` (14px) | Meta rows, captions |
| 13–13.5px | `0.9375rem` (15px) | Card copy, form fields, footer links |
| 0.85–0.9rem | `0.9375rem` (15px) | Card body |
| 0.925–0.95rem | `1rem` (16px) | Secondary body |
| 0.975–1.02rem | `1.0625rem` (17px) | Lead paragraphs |

`body` is `1.0625rem / 1.65`, `.eyebrow` is `0.8125rem` at `0.22em` tracking with weight 600, and
the desktop nav is `0.75rem` with `0.1em` tracking (a 13px nav would overflow at the `xl`
breakpoint).

## 3. Contrast (measured, WCAG 2.1)

| Pair | Before | After |
| --- | --- | --- |
| Body copy (`espresso-muted`) on ivory | 5.09:1 | **7.14:1** (`#5a534b`) |
| Body copy on alabaster | 4.68:1 | **6.56:1** |
| Gold text on ivory | **2.15:1** (champagne) | **5.95:1** (new `gold-ink` `#7a5a2e`) |
| Champagne on plum-deep (dark bands) | 5.40:1 | unchanged — decorative gold is still fine on dark |
| Ivory on plum (buttons) | 8.87:1 | unchanged |

Rules that follow from this:

- `text-champagne` is **decorative only** — rules, ornaments, glyphs. Gold *text* on light
  surfaces uses `text-gold-ink`.
- No opacity modifiers on body text (`text-espresso-muted/70`, `text-ivory/60` …). On dark
  surfaces the floor is `text-ivory/80`; on light surfaces use the solid token.

## 4. Reader controls and keyboard support

- **Text size control** — `src/components/a11y/text-size-control.tsx`, fixed bottom-right. Cycles
  default → 112.5% → 125%, persisted in `localStorage` under `vp-text-scale`, applied via
  `html[data-text-scale]`. An inline script in `<body>` restores the choice before first paint so
  there is no flash.
  It uses `useSyncExternalStore`, not `useEffect` + `setState` — the repo's lint config rejects
  synchronous `setState` inside an effect.
- **Skip link** — `.skip-link` in `globals.css`, always rendered, slides into view on focus,
  targets `#main`.
- **Focus ring** — plum outline plus an ivory halo (`box-shadow`), so it stays visible on both
  ivory and plum surfaces.
- **Reduced motion** — already respected; reveals stay inert-but-visible without JS.
- **`/accessibility`** — public page documenting the above, linked from the footer and the
  sitemap, with an offer to send any document as plain text or large-print PDF.

## 5. Gotchas

1. **Nav width budget.** At 125% the header nav grows ~25%. It still fits from 1280px up, but any
   new top-level link needs a re-check at `xl` and at `Aa++`.
2. **Never use `text-champagne` for text on a light background.** Use `text-gold-ink`.
3. **`mix-blend-multiply` needs a light parent.** Do not reuse the header logo treatment inside a
   dark section — pass `tone="inverse"` instead.
4. **Keep sizes in rem.** A `text-[13px]` utility silently ignores the text-size control.
5. **`noUncheckedIndexedAccess`** is on: index lookups into `as const` arrays need a fallback.

---

# Phase 2.6 — Colour system and per-page hero identity

Status: **complete** · Requested by the owner: the site read too plain, and every hero should
carry its own colour. Type was pulled back to a normal scale at the same time.

## 1. The palette

Five section washes, each with a matching "ink" for text on that wash. Every ink/wash pair was
measured and passes WCAG AA for body text.

| Token | Value | Ink for text | Measured |
| --- | --- | --- | --- |
| `blush` | `#f7e8e6` | `rose-ink #8a4a56` | 5.52:1 |
| `sage` | `#e6ebe0` | `sage-ink #4d6350` | 5.39:1 |
| `sand` | `#f4e9d8` | `gold-ink #7a5a2e` | 5.25:1 |
| `mauve` | `#ede1e9` | `mauve-ink #6b4a63` | 5.94:1 |
| `plum-deep` | `#452e3a` | `champagne-light #dcc09a` | 6.3:1 |

`espresso-muted` (body copy) sits at 5.97–6.36:1 on every wash, so paragraphs never drop below AA.

## 2. Page heroes

`PageIntro` takes a `tone`. Each tone sets the wash, the accent bar, the radial glows, the eyebrow
colour and the border — one prop, no per-page CSS.

| Page | Tone |
| --- | --- |
| Home | blush → ivory → sand gradient, tri-colour hairline |
| `/kings-and-queens` | mauve |
| `/kittens` | blush |
| `/past-litters` | sand |
| `/process` | sage |
| `/care-guides` | sage |
| `/apply` | plum (dark hero, light type) |
| `/reviews` | blush |
| `/faq` | sand |
| `/accessibility` | mauve |

`/apply` is deliberately the only dark hero: it is the one page where the reader is committing,
so it gets the heaviest colour in the system.

## 3. Colour in the body, not just the headers

- **Registry strip** — five cells, five washes, each icon chip tinted to match.
- **Home sections** — sand (cattery intro), mauve (kings & queens), blush (kittens), sage
  (reviews), sand→blush gradient (closing CTA).
- **Adoption steps** — numbered chips cycle rose → sage → gold → mauve, with a matching hover tint.
- **Breed cards** — 4px top rule, mauve for the first breed, rose for the second.
- **Footer headings** — `champagne-light` on espresso (6.3:1) instead of champagne (4.1:1).

## 4. Type back to normal

`body` is 16px/1.65 and lead paragraphs are 16px (both were 17px). Labels stay at 13px, which is
the floor — going smaller would undo the low-vision work in Phase 2.5.

## 5. Bug fixed while in here

`Reveal` used to render `data-reveal="hidden"` with CSS `opacity: 0`, so a visitor without
JavaScript saw empty sections. The hiding rule is now scoped to `html.js`, a class the inline
script adds before first paint; no-JS readers get every section immediately. The inline script also
sets the text-scale attribute, which is why `<html>` carries `suppressHydrationWarning`.

---

# Phase 2.7 — Real breeder photo and application-page copy

Status: **complete**

- **Hero photo is live.** `public/images/hero-breeder.jpg` (1024×1024) now sits in the homepage
  hero: the breeder holding two Devon Rex and one Sphynx. `siteConfig.media.heroBreederPhoto` has
  `placeholder: false`, so the "photo slot" caption is replaced by the real one. The old
  `hero-breeder-slot.png` placeholder was deleted.
- **`/apply` cleaned for public use.** Removed the "Preview only — wired to Supabase and Resend in
  Phase 4" notice and the "Online submissions open in Phase 4" line, plus the disabled
  *Submit application* button that the line explained. The single primary action is now
  *Email your application*, with the reassurance "read and answered personally, usually within
  three business days". The `<form>` is wrapped in `InertForm` so pressing Enter does not reload
  the page before Phase 4 wires a backend.
- **Step 2 of "What happens next"** now reads: "If it is a fit, we will reach out to you with more
  information and details on available kittens and litters."

---

# Phase 2.8 — Routes removed

Status: **complete**

- **`/accessibility` deleted.** The page went away at the owner's request; the accessibility work
  itself stays — text-size control, skip link, focus rings, contrast tokens, reduced motion.
- **`/admin` deleted.** The Phase 5 admin placeholder is gone until the backend exists. It was also
  dropped from `robots.ts` disallow rules (only `/api/` remains disallowed).
- Both were removed from `footerNav` and from `routes`, so the sitemap now lists nine URLs and the
  footer "Resources" column has three links. The site prerenders 16 pages instead of 18.

---

# Phase 2.9 — Deep palette, no placeholder text

Status: **complete**

## 1. Why the site read "bright and plain"

Phase 2.6 tinted the page heroes with pastel washes (#f7e8e6 and friends) sitting on near-white
ivory. At full-page scale the washes were too close to white to register, so every screen looked
like the same pale sheet. The fix was to stop using pastels as the main colour and start using
deep, muted tones as bands.

## 2. The palette now has two halves

**Deep bands** — heroes, health strips, the closing CTA, the footer. Ivory type on all of them,
champagne-light for accents and eyebrows.

| Token | Value | Ivory on it | Champagne-light on it |
| --- | --- | --- | --- |
| `aubergine` | `#3a2632` | 13.18:1 | 8.02:1 |
| `mulberry` | `#5a3346` | 9.92:1 | 6.03:1 |
| `clay` | `#6b4433` | 7.92:1 | 4.82:1 |
| `cocoa` | `#44342a` | 11.19:1 | 6.81:1 |
| `moss` | `#44513a` | 7.98:1 | 4.85:1 |
| `storm` | `#3c4650` | 9.07:1 | 5.52:1 |

**Dusty mid washes** — section backgrounds inside the light half of each page. Deeper than the old
pastels, still light enough for espresso body copy.

| Token | Old | New |
| --- | --- | --- |
| `blush` | `#f7e8e6` | `#ead8d3` |
| `sage` | `#e6ebe0` | `#dce2d2` |
| `sand` | `#f4e9d8` | `#eaddc7` |
| `mauve` | `#ede1e9` | `#e2d5e0` |

The page ground also moved from ivory (`#faf8f5`) to alabaster (`#f1eae0`), so ivory cards read as
raised panels instead of blending into the page.

## 3. Hero assignments

| Page | Band |
| --- | --- |
| Home | aubergine → mulberry gradient |
| Kings & Queens | mulberry |
| Available Kittens | clay |
| Past Litters | cocoa |
| Our Process | moss |
| Care Guides | storm |
| Apply | aubergine |
| Reviews | clay |
| FAQ | cocoa |

Body rhythm on the homepage: moss health band → tinted registry strip → sand cattery intro → ivory
breeds → mauve kings & queens → alabaster steps → blush kittens → sage reviews → aubergine closing
CTA → aubergine footer.

## 4. Placeholder text removed

`publishedValue()` in `src/lib/site.ts` returns `null` while a value still starts with
`[PLACEHOLDER`, so the "Reg #" line, the announcement-bar segment, the footer registration suffix,
the Kings & Queens badge subtitle and the JSON-LD identifier disappear until a real number is
entered. The footer now shows the country instead of a placeholder state, and `addressRegion` is
omitted from the schema entirely. No page contains the string `PLACEHOLDER` any more.

## 5. Hero caption removed

The figure under the homepage hero no longer carries the "our breeder at home" caption. The photo
stands on its own inside its champagne frame.

---

# Phase 3 — Core pages, typed data layer & moderation states

Status: **complete**

## 1. What shipped

| Route | File | Notes |
| --- | --- | --- |
| `/kings-and-queens` | `src/app/kings-and-queens/page.tsx` | Filter tabs (All / Devon Rex / Sphynx / Kings / Queens) driven by `?filter=`, counts per tab, six parent cards |
| `/kings-and-queens/[slug]` | `src/app/kings-and-queens/[slug]/page.tsx` | Registered name, call name, breed, birthdate, colour, gallery, traits, pedigree tree, HCM / FeLV-FIV / DNA record, sample-PDF link, litters from the line |
| `/kittens` | `src/app/kittens/page.tsx` | Nursery litters with exact birthdates and parent links, per-kitten status, Reserve / Apply → `/apply?kitten=<slug>`, status glossary, waitlist |
| `/past-litters` | `src/app/past-litters/page.tsx` | Archived litters with dates, pairings, kittens, and links to the reviews they produced |
| `/process` | `src/app/process/page.tsx` | Added "how we raise them", the five contract terms (indoor, no declaw, spay/neuter, return, written first), pickup vs in-cabin nanny, no-cargo rule |
| `/reviews` | `src/app/reviews/page.tsx` | Published photo/video review grid plus a submission form that only ever says "submitted" |
| `/faq` | `src/app/faq/page.tsx` | 12 questions (added allergies, breeding rights, realistic waitlist) and a deep `ScamWarnings` band before the CTA |
| `/care-guides` | `src/app/care-guides/page.tsx` | Two published guides, six "in preparation" topics, breed chooser wired to the real articles |
| `/care-guides/[slug]` | `src/app/care-guides/[slug]/page.tsx` | Full article with sticky contents, takeaways, editorial body renderer, read-next card |
| `/apply` | `src/app/apply/page.tsx` | Reads `?kitten=`, shows the kitten, litter, birthdate, parents and status above the form and prefills the field |

Home page previews were repointed at the same data: `parents-preview.tsx` now renders `cats` and
`testimonials-preview.tsx` renders `publishedReviews`, so the homepage can no longer drift from the
profiles it links to.

## 2. The data layer (`src/data/`)

```
src/data/
├── types.ts        Cat, HealthTest, Pedigree, Litter, Kitten, Review, Article
├── cats.ts         6 breeding cats (3 Devon Rex, 3 Sphynx; 3 kings, 3 queens)
├── litters.ts      2 nursery litters, 3 archived litters
├── reviews.ts      6 published, 2 pending
├── care-guides.ts  2 full articles, 6 planned topics
└── index.ts        selectors + formatters (formatDate, ageFrom, getCat, getKitten, litterParents …)
```

Everything is exported as typed arrays, and pages only touch data through `src/data/index.ts`. Phase 4
swaps those arrays for Supabase queries behind the same selectors — no page or component needs to
change if the query functions keep their signatures.

`revalidate` is set on the pages that show ages or availability: 1 day for cat profiles and
`/kings-and-queens`, 1 hour for `/kittens`.

## 3. Filters, statuses and the apply hand-off

- Filters are links, not JavaScript state: `/kings-and-queens?filter=queens`. They work without JS,
  are shareable, and each one is a real server render. The cost is that the index page is dynamic
  (`ƒ` in the build output) rather than prerendered.
- Kitten status is a closed union — `available | under-evaluation | reserved | home`. Only
  `available` gets the Reserve / Apply button; the other states explain themselves in the card.
- `/apply?kitten=<slug>` resolves the slug server-side. An unknown slug simply falls through to the
  plain form. A kitten that is not available can still be applied for; the copy says the application
  will be considered for the next litter from the same pairing.

## 4. Reviews are a queue, not a wall

`Review.status` is `published | pending`. The reviews page renders `publishedReviews` only; pending
records exist in the data with no public surface. The form is a client component with local state:
on submit it swaps to a "Thank you — your review is with us" panel and never claims to have stored
anything, because nothing is stored yet.

**Moderation UI:** the admin dashboard was deleted in Phase 2.8 at the owner's request, so there is
no screen for approving or declining yet. The data model is ready for it — approving a review means
flipping `status` to `published`, and `pendingCount` is already computed on `/reviews`. Phase 5 should
rebuild `/admin` (noindex) with a reviews directory reading this field. Until then, moderation is a
manual edit in `src/data/reviews.ts`.

## 5. Not a shop, still

No "buy", "add to cart", "shop" or checkout language anywhere. The only transactional verbs are
Reserve, Apply and Join the waitlist. Availability is a status, not a price tag — pricing stays in the
application packet.

## 6. SEO / AEO

- `FAQPage` JSON-LD now covers all 12 questions (the page and the schema share one array).
- `Article` JSON-LD on every care guide via `articleJsonLd()` in `src/lib/seo.ts`.
- `BreadcrumbList` on cat profiles and articles, built explicitly with three levels.
- `sitemap.ts` appends the six cat profiles and the two articles to the static route list: 18 URLs.
- Cat profiles are indexable pages with unique metadata (`generateMetadata`), not client-rendered.

## 7. Sample data — replace before launch

`cats.ts`, `litters.ts`, `reviews.ts` contain **invented** records: names, birthdates, echocardiogram
dates, DNA results and adopter quotes. They exist so the pages can be built and reviewed. Nothing in
them may go live: publication of a fabricated HCM result or adopter quote would be a real
misrepresentation. Phase 4 imports the real records; until then, this is staging data.

## 8. Verification

`tsc --noEmit` clean · `eslint .` clean · `next build` clean, 24 pages generated (18 routes + 6 SSG
detail pages + icons + OG image). Screens checked at 1440 px with headless Chromium.

## 9. Phase 4 hand-off

1. Supabase tables: `cats`, `health_tests`, `pedigrees`, `litters`, `kittens`, `reviews`, `articles`.
2. Keep `src/data/index.ts` selectors as the seam; replace the array reads with query functions.
3. Reviews need `status` plus `approved_at` and `approved_by`; the submission form needs a POST route.
4. `/apply` needs the same treatment: real POST, Resend confirmation to `adoptions@`.
5. Rebuild `/admin` with the reviews queue first, since it is the only moderation surface the data
   already expects.

---

# Phase 4 — Supabase, the application pipeline and Resend

Status: implemented and verified against a local stub. Supabase itself is not connected yet: no
project credentials exist in this repo, so every read falls back to `src/data/` and the forms report
delivery honestly instead of pretending.

## 1. Database (`supabase/schema.sql`)

Seven tables, all with RLS enabled:

| Table          | Purpose                    | Public access                          |
| -------------- | -------------------------- | -------------------------------------- |
| `staff`        | who may write              | none                                   |
| `cats`         | kings and queens           | read                                   |
| `litters`      | litters and pairing        | read                                   |
| `kittens`      | kittens per litter         | read                                   |
| `applications` | kitten applications        | **insert only**                        |
| `reviews`      | adopter reviews            | read where `status = 'published'`, insert where `status = 'pending'` |
| `care_guides`  | long-form care writing     | read where `published_at is not null`  |

- `is_staff()` is a `security definer` function that reads `staff` by `auth.uid()`; every write policy
  goes through it. The service-role key bypasses RLS, a browser session never does.
- `applications` is write-only for the public by design: no browser can enumerate applicants.
- Enumerations are database `check` constraints, not free text: `breed`, `role`, `status`, `media_type`,
  `home_type`, `rating between 1 and 5`, and the five agreement booleans all have defaults of `false`.
- Storage: `cat-media` and `health-pdfs`, both public-read / staff-write, with per-operation policies.
  Public health PDFs are a deliberate trade-off, documented in `supabase/README.md` § 6.
- **No seed data is committed.** `supabase/seed.sql` is gitignored: staging rows (invented names,
  test results, quotes) must never reach a deployed database, so the file exists for local use only.

## 2. Read path (`src/lib/supabase/*` → `src/lib/cms.ts`)

- `client.ts` — one anonymous client (RLS-bound) and one service-role client (server-only), both
  memoised, both with session persistence disabled.
- `mappers.ts` — row → domain type. This is where the database's flat health columns
  (`hcm_scan_date`, `hcm_result`, `felv_fiv_status`, `cms_pkd_results`) become the `HealthTest[]`
  the UI renders, and where `under_evaluation`/`placed` become `under-evaluation`/`home`.
- `markdown.ts` — a small Markdown subset for `care_guides.content_mdx`: `##` sections, paragraphs,
  bullets, ordered lists, `>` callouts (auto-flagged `warning` on never/avoid wording) and pipe tables.
- `queries.ts` — `fetchCats`, `fetchLitters`, `fetchPublishedReviews`, `fetchCareGuides`. Each returns
  `null` rather than throwing when Supabase is unconfigured or a query fails.
- `cms.ts` — the seam pages import: `getCats`, `getCat`, `getLitters`, `getNurseryLitters`,
  `getArchivedLitters`, `getKitten`, `getPublishedReviews`, `getArticles`, `getArticle`,
  `getAvailableKittenCount`, `parentsFor`. Each is wrapped in React `cache()` and falls back to
  `src/data/`. A Supabase outage degrades the site; it does not 500 it.
- Pages converted to async reads: `/kings-and-queens` (index + profile), `/kittens`, `/past-litters`,
  `/reviews`, `/care-guides` (index + article), `/apply`, `sitemap.ts`, and the three home previews.
  `generateStaticParams` now reads the same seam, so new database records become prerendered routes.
- `LitterBlock` no longer looks up its own parents: pages pass `sire`, `dam` and `reviews`, which is
  what makes a database-backed litter renderable when a parent row is missing.
- The reviews page stopped publishing a "N pending" moderation counter: with RLS the public cannot see
  pending rows, so the number would always be zero, and moderation volume is not the public's business.

## 3. Write path (`src/app/api/*`)

Three POST routes, all `nodejs` runtime, all `force-dynamic`:

| Route              | Validates            | Stores              | Notifies                                  |
| ------------------ | -------------------- | ------------------- | ----------------------------------------- |
| `/api/applications`| `applicationSchema`  | `applications`      | Formspree + Resend: applicant and breeder |
| `/api/enquiries`   | `enquirySchema`      | —                   | Formspree + Resend: sender and `hello@`   |
| `/api/reviews`     | `reviewSchema`       | `reviews` (pending) | Resend to `hello@`, Formspree fallback    |

Shared behaviour:

- **zod first.** Field errors come back as `errors: { field: message }` with a 422, and each form maps
  them next to the offending input.
- **Honeypot:** a hidden `website` field is accepted by the schema and short-circuits the route with a
  fake success, so bots get no signal that they were caught.
- **Throttle:** in-memory sliding window (4 applications / 5 enquiries / 3 reviews per IP per 10
  minutes) with `Retry-After`. Best-effort by design, documented in `src/lib/rate-limit.ts`.
- **Body cap:** `content-length` guard (32 KB applications, 16 KB anything else).
- **Honest failure:** if no channel accepted the submission the route returns **503** with a mailto
  fallback. A form never says "sent" when nothing was sent. Partial success returns 200 with the list
  of channels that worked, and logs the rest.
- **No PII in logs:** failures log the reference code and the vendor error only.

Resend is called over REST (`https://api.resend.com/emails`) rather than through the SDK — two emails,
no dependency. Every email is sent as both HTML and plain text, with the applicant's address as
`reply_to` on the breeder notification and `adoptions@` as `reply_to` on the confirmation.

## 4. The form (`/apply`)

Six numbered sections in one page, all client-validated on the server and never trusting HTML alone:

1. Contact — name, email, phone, city and state.
2. Home environment — own/rent/other (the lease-approval question appears only when renting), who
   lives at home.
3. Other pets and vet — yes/no plus detail, vet practice or "still choosing one".
4. Experience and timing — free-text history, timeline select, how they found us.
5. Kitten preference — breed, the kitten or litter (locked when the page was opened with
   `?kitten=<slug>`), breeding-rights interest with a link to the contract, free-text notes.
6. The five commitments — 72-hour vet exam, spay/neuter at six months, indoor-only, no declawing,
   lifetime take-back. Each is required and stored as its own column.

`?kitten=<slug>` resolves server-side through `getKitten()`; the context card shows the kitten's status,
litter, birthdate and parents, and the kitten's name is what the breeder sees first. Success swaps the
form for a confirmation panel with the reference code (`VP-YYMM-XXXX`).

## 5. New pages

- **`/breeding-rights`** — the breeding contract in plain language: eligibility, twelve numbered
  clauses (cattery name on every registration, testing schedule, no caging, guarantee pass-through,
  records, no resale, fee, Florida venue), what we refuse, and how a placement starts. This is what the
  "breeding rights" checkbox in section 5 links to.
- **`/contact`** — enquiry form with an **optional** travel preference (pickup in Tampa / in-cabin
  flight nanny / not decided), the three inboxes with response times, the Tampa, Florida address
  policy, and a "before you send money" block. Added to `routes` and the footer.
- Tampa, Florida now lives in `siteConfig.location` and appears in the footer's cattery block, the
  contact page, the JSON-LD `PostalAddress` (`addressLocality: Tampa`, `addressRegion: Florida`) and
  the organisation description.

## 6. Environment (`.env.example`)

`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`,
`RESEND_API_KEY`, `RESEND_FROM_ADOPTIONS|HEALTH|HELLO`, `ADMIN_NOTIFY_EMAIL`, `FORMSPREE_FORM_ID`,
`FORMSPREE_ENQUIRY_FORM_ID`. Two commented test seams (`FORMSPREE_BASE_URL`, `RESEND_BASE_URL`) point
the delivery path at a local stub; both default to the vendor endpoint.

## 7. Verification

- `tsc --noEmit` clean · `eslint .` clean · `next build` clean: 28 routes (3 POST routes, `/contact`,
  `/breeding-rights`, SSG cat profiles and articles).
- Delivery exercised end-to-end against a local stub standing in for Formspree and Resend:
  - valid application → `200 {delivered: ["formspree", "applicant email", "breeder email"]}`;
  - the stubbed Formspree received the full payload with `_subject` and reference;
  - the applicant email came **from** `adoptions@velvetpixiecattery.com` with `reply_to` the same;
  - the breeder email went to `adoptions@` with `reply_to` the applicant;
  - enquiry with travel preference reached Formspree as `flight-nanny`, and arrived as "Not given"
    when the field was omitted (it is optional);
  - invalid payloads → 422 with per-field messages; honeypot → fake 200; 5th application → 429.
- With no credentials at all: valid application → **503** with the mailto fallback, and the form shows
  an error banner rather than a false confirmation. Contact form success state confirmed in the
  browser with a live reference code.
- `/apply?kitten=pip-litter-vii` renders the greyed kitten card (Pip, Litter VII, Ash × Goldie) and
  locks the kitten field; section 06 and the submit button verified present in the server HTML.

## 8. Phase 5 hand-off

1. `/admin` is still a placeholder. It needs Supabase Auth (magic link), a `staff` row for the breeder,
   and three queues: applications (approve / waitlist / decline), reviews (publish), care guides (edit).
2. Real records must replace `src/data/*` — the fallback exists so the site never blanks, not so
   invented data can ship.
3. Health PDFs: public buckets are a placeholder decision; signed URLs if records become sensitive.
4. Rate limiting is per-instance; move to Upstash or a Supabase table before paid traffic.
5. Formspree and Resend both need verified domains: Cloudflare Email Routing for the three inboxes,
   Resend DKIM for `velvetpixiecattery.com`, then set `FORMSPREE_FORM_ID`.

# Phase 5 — Accounts, the cattery desk and the media pipeline

Status: implemented and verified against a local Supabase stand-in (GoTrue + PostgREST over the real
`@supabase/ssr` / `@supabase/supabase-js` clients). No hosted project is connected yet, so the same
fail-closed rule as Phase 4 holds: with no credentials every admin screen says so and every form stays
shut.

## 1. Accounts and the two gates

- **Adopters** sign up at `/account/register` (email + password, confirmation link handled by
  `/auth/confirm`), sign in at `/account/sign-in`, and land on `/account`. Without a session the
  application, contact and review forms are replaced by a "create an account" panel, and the three POST
  routes answer `401 {"ok":false,"code":"unauthenticated"}` — the UI hiding a form is not the gate.
- **Unconfirmed emails** are a second gate: `requireConfirmedVisitor()` returns `403
  {"code":"email-unconfirmed"}` and the panel offers a resend.
- **Staff** are rows in `public.staff`. `/admin/login` takes email + password; `src/proxy.ts` refreshes
  the Supabase cookie and bounces signed-out requests from `/admin` to `/admin/login?next=…`, but the
  comment there is the important part: proxy is optimistic only. `(protected)/layout.tsx` re-checks the
  session and the staff row on every request, and every server action calls `staffContext()` again.
- `safeNext()` refuses anything that is not an `/admin` path, so `?next=` cannot be used as an open
  redirect.
- Schema: `applications.user_id` and `reviews.user_id` (`on delete set null`), and the insert policies
  tightened from "anyone" to `authenticated` **with** `user_id = auth.uid()`. The API routes write with
  the service role, so RLS is the second line of defence rather than the only one.

## 2. The desk (`/admin`)

| Route                  | What it does                                                              |
| ---------------------- | ------------------------------------------------------------------------- |
| `/admin`               | Counts by status: applications, kittens, published reviews, guides        |
| `/admin/applications`  | Inbox with status filter; approve / waitlist / decline per row            |
| `/admin/cats`          | Kings and queens; create, edit, delete; HCM status pill per cat            |
| `/admin/litters`       | Nursery, archive and planned; open a litter to add kittens                |
| `/admin/litters/[id]`  | The litter form plus one kitten form and one photo uploader per kitten    |
| `/admin/reviews`       | Pending queue and published list; publish / hide / delete                 |
| `/admin/guides`        | Guide list; create, edit, publish toggle, delete                          |

- Every write is a server action in `src/app/admin/actions.ts`, validated with zod, and returns
  `{ ok, message, errors }` so field errors land next to the offending input.
- Slugs are de-duplicated against the table (`uniqueSlug`) rather than trusted from the form, so two
  cats called Juniper cannot collide.
- Deletes are two-step (`DangerForm`: a confirm toggle before the button arms).
- After a write the action calls `revalidatePath` for the admin page **and** the public pages it
  affects — `/kittens`, `/past-litters`, `/kings-and-queens/<slug>`, `/reviews`, `/care-guides/<slug>`.
  Without that, the public pages would serve a stale ISR render for up to an hour after the breeder
  saved something.
- Reads live in `src/lib/admin/data.ts` (service-role, so an empty staff table cannot hide the data
  from a staff member who is mid-setup).

## 3. Media

- **Every uploaded photo is watermarked in the browser before it leaves it.** `src/lib/watermark.ts`
  draws the diagonal `VELVET PIXIE CATTERY` tile (alpha 0.1, step = `fontSize * 7`) onto a canvas,
  caps the long edge at 1600 px, and exports WebP. The bytes that reach Storage are already marked, so
  a screenshot of the admin page or an intercepted request cannot yield a clean original.
- Videos are uploaded untouched (60 MB cap, `video/*` only) — they are the adopter's own recording.
- Buckets: `cat-media` (cat and kitten photos, guide covers), `health-pdfs`, and `review-media`
  (review photos and video), all public-read / staff-write, with per-operation policies.
- Uploads reject anything that is not `image/*` or `video/*`, and the guide/cat forms refuse a stored
  URL that is not one of our own buckets (`isOwnStorageUrl`) so a pasted third-party image cannot be
  smuggled into a page.

## 4. What changed on the public side

- Cat profiles render the real gallery (`photos[]`), not one fixed image, and `Review.media` renders a
  `<video controls>` block when the testimonial came with a recording.
- Footer gained "Your account" and "Staff sign in"; neither is indexed (`robots: noindex` on the login).

## 5. Verification

- `tsc --noEmit` clean · `eslint .` clean · `next build` clean, 38 routes; the admin tree is `ƒ`.
- Auth: `/admin` with no session → `307 /admin/login?next=%2Fadmin`; signed in as a staff row → the
  dashboard greets the breeder by name.
- Writes exercised end to end against the local Supabase stand-in, each confirmed by reading the row
  back out of PostgREST and by fetching the public page afterwards:
  - application approve → `PATCH applications?id=eq.… {"status":"approved"} updated 1`;
  - cat "Juniper" created → row written with `registration` json, `titles: []`, `sort_order: 100`, and
    `/kings-and-queens/juniper-bloom` rendered her name, colour and HCM panel;
  - litter "Winter 2026 — Devon Rex" + kitten "Wren" created, then set to *Reserved* → `/kittens`
    showed the litter, the kitten, `Blue mink` and the reserved state;
  - review "The Alvarez Family" created pending, published from the queue → appeared on `/reviews`;
  - guide "Bathing a Devon Rex…" created and published → `/care-guides/bathing-…` rendered both
    sections, "Reading 5 min", and the published/updated dates.
- Watermark harness in a real browser: 2400×1600 → 1600×1067 WebP, output smaller than the source,
  aspect preserved, pixels changed at the corner and the centre.

### Gotchas discovered (do not regress)

- **`formatDate("")` throws `RangeError: Invalid time value`.** An admin-created litter leaves
  `go_home_from` empty, and `Intl.DateTimeFormat.format(new Date("T00:00:00Z"))` throws — which turned
  the whole `/kittens` page into an error page the moment a real litter existed. `formatDate`,
  `formatMonthYear`, `ageFrom` and `weeksBetween` now parse through `parseIsoDate()` and return `""`
  (or `—` / `0`) for blank or malformed input, and `LitterBlock` omits the "Go-home from" line entirely
  when there is no date instead of printing a dangling label.
- `care_guides.published_at` comes back as a full timestamp; `mapCareGuide` slices it to `YYYY-MM-DD`
  before it reaches `formatDate`, or the date silently disappears.
- Next persists the ISR output in `.next/cache` across builds. A prerendered page can therefore outlive
  the data it was built from — `revalidatePath` after every write is what keeps that honest, and
  `rm -rf .next/cache` is the fix when a local build looks haunted.
- Textareas submit CRLF. The Markdown subset tolerates `\r\n`, but do not "clean up" that handling.

## 6. Phase 6 hand-off

1. **Connect the real project.** Create the Supabase project, run `supabase/schema.sql`, insert the
   breeder's `auth.users` row and a matching `public.staff` row, create the three buckets, then set
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
2. **Deploy.** Vercel project, `NEXT_PUBLIC_SITE_URL=https://www.velvetpixiecattery.com`, Resend domain
   verified (DKIM + SPF), Cloudflare Email Routing for the three inboxes.
3. **Replace the fallback data.** `src/data/*` is a build-time safety net; the first real cat, litter
   and guide must be entered in `/admin` so the public pages stop rendering invented records.
4. **Decide on health PDFs.** Public bucket today; signed URLs if the breeder prefers.
5. **Backups and audit.** Supabase daily backups, and a `updated_at`/actor column on `applications` if
   the breeder wants a record of who changed a status.

---

# Phase 6 — Final SEO/AEO/GEO polish and the Lighthouse audit

Status: **complete** · Branch: `main`

Phase 6 was an audit, not a rebuild. Every claim below was measured against a production build
(`next build && next start`), not against `next dev`.

## 1. What shipped

| Deliverable | Where it lives |
| --- | --- |
| `LocalBusiness` node (address, area served, offers, reserve action) | `src/lib/seo.ts` → `localBusinessJsonLd()`, rendered on `/` |
| Explicit OpenGraph + Twitter images on every page | `createMetadata()` in `src/lib/seo.ts` |
| Richer `Article` schema (image, author, publisher logo, dates) | `articleJsonLd()` + `coverImage` on `Article` |
| Privacy policy | `src/app/(site)/privacy/page.tsx` |
| Website terms | `src/app/(site)/terms/page.tsx` |
| Shared legal renderer with an "on this page" rail | `src/components/legal/legal-document.tsx` |
| Social icon buttons (TikTok, Facebook, Instagram) | `src/components/ui/social-links.tsx` |
| Full site directory + legal row in the footer | `src/components/layout/site-footer.tsx`, `siteDirectory`/`legalNav` in `src/lib/site.ts` |
| FAQ "where to read next" topical links | `src/app/(site)/faq/page.tsx` |
| Repeatable SEO/AEO audit | `scripts/audit-site.mjs` (`npm run audit:site`) |
| Repeatable Lighthouse audit with score floors | `scripts/lighthouse-audit.mjs` (`npm run audit:lighthouse`) |
| Deployment runbook | `DEPLOYMENT.md` |

## 2. The bug that mattered: `og:image` was missing on every page

`src/app/opengraph-image.tsx` existed and served a 1200×630 PNG, but **no page emitted an
`og:image` tag**. Setting `openGraph` inside a page's metadata replaces the object that the file
convention would have injected, so the generated card was never referenced. `createMetadata()` now
always passes `images` to both `openGraph` and `twitter`, defaulting to `/opengraph-image` and
accepting a per-page override (a cat's photo, a guide's cover) when one exists.

## 3. SEO / AEO / GEO verification

`npm run audit:site` crawls every URL in `sitemap.xml` and checks: one unique `<title>`, one unique
meta description, a self-referencing canonical, `og:title`/`og:image`, `twitter:image`, a single
`h1`, `html lang`, alt text and intrinsic size on every image, parseable JSON-LD, no unresolved
`[PLACEHOLDER]` text, no `noindex` page in the sitemap, and at least two inbound internal links per
page.

```
21 pages, 47 images, 304 internal links.
All SEO, structured-data and internal-linking checks passed.
```

Structured data per route (from the audit):

| Route | JSON-LD types |
| --- | --- |
| every page | `Organization`, `WebSite` (root layout) + `BreadcrumbList` |
| `/` | `LocalBusiness` → `PostalAddress`, `Offer` → `Service`, `ReserveAction` → `EntryPoint` |
| `/faq` | `FAQPage` → `Question` → `Answer` (12 questions) |
| `/care-guides/[slug]` | `Article` → `ImageObject`, `Organization` publisher |

`LocalBusiness` deliberately carries only what is true: locality `Tampa`, region `Florida`, country
`US`, the `hello@` inbox, `priceRange: "$$$"`, the two breed offers and the `/apply` reserve action.
No street address, no phone number, no invented coordinates — `publishedValue()` still strips the
unresolved registration numbers, so nothing pretends to be registered until it is.

## 4. Lighthouse

`npm run audit:lighthouse` (Lighthouse 12, mobile emulation, simulated slow 4G + 4× CPU):

| Page | Perf | A11y | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 93 | 100 | 100 | 100 | 3.1 s | 0 | 50 ms |
| Kings & Queens | 93 | 100 | 100 | 100 | 3.0 s | 0 | 70 ms |
| Available Kittens | 94 | 100 | 100 | 100 | 3.0 s | 0 | 50 ms |
| Apply | 95 | 100 | 100 | 100 | 2.8 s | 0 | 40 ms |
| Care guide | 97 | 100 | 100 | 100 | 2.6 s | 0.026 | 50 ms |
| FAQ | 96 | 100 | 100 | 100 | 2.7 s | 0 | 40 ms |
| Privacy | 98 | 100 | 100 | 100 | 2.3 s | 0.023 | 40 ms |

Unthrottled (`--throttling-method=provided`) the home page scores 100 with LCP 0.2 s and CLS 0. The
remaining mobile cost is network, not JavaScript: a 200 KB HTML document plus three preloaded font
files on a 1.6 Mbit/s pipe. Both small CLS values are webfont swap in the hero aside, not layout
bugs.

Fixes applied to get there:

- **Accessible-name mismatches (all pages).** The logo link's `aria-label` did not contain its
  visible text because "Velvet Pixie" and "Cattery" were adjacent spans with no space between them;
  the text-size button's label omitted its visible "Aa". Both now match their visible text.
- **Heading order (`/apply`).** `AuthGate` used `h3` directly under the page `h1`; now `h2`.
- **Links relying on colour (`/apply`, `/breeding-rights`).** Added an `.inline-link` utility
  (real underline at rest, WCAG 1.4.1) and applied it to every link that sits inside a sentence.
- **Lazy images above the fold.** The two registry badges in the hero were `loading="lazy"`, which
  made a 36 px image the LCP element; they are now eager.
- **Oversized images.** Badges rendered at 36 px were being served at 384–3840 px; `sizes="36px"`
  fixed the srcset.
- **Fonts.** Cormorant Garamond was loaded at five weights in two styles. Only 400 and 500 are used,
  and the display face no longer preloads, so body copy (the mobile LCP element) is not competing
  with it for the first connections.
- **Hidden menu still tabbable.** The collapsed mobile menu is animated with `max-height`, so its
  links stayed in the tab order; it is now `inert` while closed.

## 5. New pages and the copy decisions behind them

`/privacy` and `/terms` are real documents, not lorem ipsum. They describe what the code actually
does: the fields on the three public forms, the Supabase session cookie, the `vp-text-scale` local
storage key, Vercel/Supabase/Resend/Cloudflare as the only processors, retention periods, and the
fact that no card details ever touch the site. The terms say plainly that applying is free, that a
kitten is reserved only by signed contract, that the contract outranks the website, and that no
money is ever requested by DM or gift card.

Both are in `routes` (so they are in `sitemap.xml`), in the footer legal row, in the footer
directory and in the FAQ's "where to read next" block.

## 6. Verification

- `npm run typecheck` and `npm run lint` clean.
- `next build` clean; `/privacy` and `/terms` prerender as static.
- `npm run audit:site` — all checks pass, 21 pages.
- `npm run audit:lighthouse` — every page meets the floors (perf ≥ 90, a11y/BP/SEO = 100).
- Public smoke: `/`, `/privacy`, `/terms` all 200.

### Gotchas discovered (do not regress)

- **A stale `next start` will lie to you.** A server started before the last `next build` keeps
  serving the old prerender even after `pkill -f "next start"` misses it (the process is named
  `next-server`). Kill by PID: `for pid in $(pgrep -f next-server); do kill -9 $pid; done`, then
  restart. Half of this phase's first "the fix did nothing" minutes were this.
- **`openGraph` in page metadata suppresses the file-based OG image.** Always pass `images` from
  `createMetadata()`.
- **`label-content-name-mismatch` is about whitespace.** Two spans that read as one phrase in the
  browser are one word to the accessibility tree unless a real space exists between them.
- **A 36 px image can be the LCP element** if everything larger is still transparent or lazy. Check
  which element Lighthouse names before optimising bytes.

## 7. Phase 7 hand-off

1. **Confirm the social URLs.** `siteConfig.socials` holds guessed handles
   (`@velvetpixiecattery` on TikTok and Instagram, `facebook.com/velvetpixiecattery`). Replace them
   with the breeder's real profiles or remove the entry — the footer buttons and the `sameAs` array
   both read from that list.
2. **Publish the real registration numbers.** `siteConfig.registrations` is still `[PLACEHOLDER]`,
   which is why the announcement bar shows no "Reg #" and the schema omits `identifier`. Filling
   both values is a one-line change that lights up the header, the hero and the JSON-LD at once.
3. **Submit the sitemap** to Google Search Console and Bing Webmaster Tools, then run the Rich
   Results Test against `/`, `/faq` and a care guide on the live domain.
4. **Re-run the two audits after every content change**: `BASE_URL=https://www.velvetpixiecattery.com
   npm run audit:site` and `npm run audit:lighthouse`.
5. **Per-page social images.** `createMetadata()` accepts `image`; the cat profiles and guides could
   pass their own photograph once real photos exist, instead of the generated card.
6. **Follow `DEPLOYMENT.md`** for the Vercel, Supabase, Resend and Cloudflare wiring.
