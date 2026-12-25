<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project notes — Velvet Pixie Cattery

Marketing site for a TICA/CFA Devon Rex & Sphynx cattery. Next.js App Router + TypeScript +
Tailwind v4, statically prerendered, deployed to Vercel. Phase-by-phase build; the running record
lives in `docs/PHASE-01-FOUNDATION.md` — read it before starting any new phase.

### Commands

- `npm run dev` / `npm run build` / `npm run start`
- `npm run lint` (`eslint .`), `npm run typecheck` (`tsc --noEmit`)

### Conventions

- Design tokens live only in `src/app/globals.css` (`@theme`): `ivory`, `alabaster`, `espresso`,
  `espresso-soft`, `espresso-muted`, `plum`, `plum-deep`, `champagne`, `stone`, `stone-deep`.
  Never hardcode hex values in components.
- Layout utilities: `.shell`, `.eyebrow`, `.display-1/2/3`, `.lead`, `.card`, `.link-underline`,
  `.rule`, `.hairline`.
- Brand, nav, emails, placeholders and sitemap routes are defined in `src/lib/site.ts`. Add a new
  public route to `routes` there, not in `sitemap.ts`.
- Brand assets live in `public/brand/`, photography slots in `public/images/`, and downloadable
  documents in `public/documents/`. Never ship stock photos, invented cat names or invented
  testimonials — empty slots stay visibly labelled as slots.
- Colour system (Phase 2.6): five washes — `blush`, `sage`, `sand`, `mauve`, `plum-deep` — each
  with a matching ink (`rose-ink`, `sage-ink`, `gold-ink`, `mauve-ink`, `champagne-light`). Page
  heroes pick one via `<PageIntro tone="...">`; do not hand-roll a hero background.
- Reveal animations are hidden only under `html.js`, added by the inline script in the root layout,
  so no-JS visitors still see every section.
- Type and contrast rules (Phase 2.5): all font sizes are rem, never px — `html[data-text-scale]`
  only scales rem. Nothing below 0.8125rem (13px); body copy 1.0625rem. `text-champagne` is
  decorative only; gold text on light surfaces uses `text-gold-ink`. No opacity modifiers on body
  text (`/70`, `/60`); the floor on dark is `text-ivory/80`.
- The logo lives in `public/brand/` (`velvet-pixie-logo.png` full, `velvet-pixie-mark.png` cropped
  head for the header/footer). The header keeps a text wordmark next to the mark for legibility.
- Every page's metadata goes through `createMetadata()` in `src/lib/seo.ts` (returns
  `title: { absolute }` to avoid a doubled brand suffix).
- Copy rules: this is not an e-commerce site. Use Reserve / Apply / Adoption Application /
  Waitlist. Never Buy, Shop, Add to Cart, Checkout, or price-per-item language.
- Placeholder media only: `<MediaFrame>` labelled frames, never stock or AI cat photos.

### Data layer (Phase 3)

- All showcase content lives in `src/data/` as typed arrays; pages import selectors from
  `src/data/index.ts` and never reach into the arrays directly. Phase 4 replaces the array reads
  with Supabase queries behind the same selectors.
- `cats.ts`, `litters.ts` and `reviews.ts` hold **staging records** — invented names, dates, test
  results and adopter quotes, so the pages could be built. They must be replaced with verified
  records before launch; publishing them as-is would misrepresent health results and reviews.
- `Review.status` (`published | pending`) is the moderation state. Public pages read
  `publishedReviews` only. The review form is local-state only and must never claim to have stored
  submissions until Phase 4 wires a POST.
- Filter and prefill state travels in the URL: `/kings-and-queens?filter=queens`,
  `/apply?kitten=<slug>`. Both resolve server-side, so those two routes render dynamically.

### Gotchas

- `next.config.ts` sets `allowedDevOrigins` for the sandbox preview host. Removing it blocks
  `/_next/*` assets, so client JS never hydrates and `Reveal` content stays invisible.
- `react/no-unescaped-entities` fails the build: use `&apos;` / `&rsquo;` in JSX text.
- The full 7-link nav plus CTA only fits at `xl`; below that the hamburger is the only navigation.
  Keep nav labels `whitespace-nowrap`.
- Never wrap above-the-fold critical copy in `<Reveal>` — it renders at `opacity: 0` until
  hydrated. The hero uses `animate-fade-up` instead.
