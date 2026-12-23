# Velvet Pixie Cattery

Editorial marketing site for **Velvet Pixie Cattery** — a TICA & CFA registered Devon Rex and
Sphynx cattery in the United States. Domain: `velvetpixiecattery.com`.

This is not a storefront. The site is built around **applications, reservations and a waitlist**,
never carts or checkout flows.

## Stack

- Next.js (App Router) + TypeScript, statically prerendered
- Tailwind CSS v4 with design tokens in `src/app/globals.css`
- `next/font` — Cormorant Garamond (display) + Inter (body)
- Supabase (Auth / Postgres / Storage) and Resend — wired in Phase 4, config stubs already present
- Deploy target: Vercel

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # eslint .
npm run typecheck  # tsc --noEmit
npm run build      # production build (all routes static)
npm start          # serve the production build
```

Copy `.env.example` to `.env.local` before wiring Supabase/Resend. The site builds and runs with an
empty environment; every integration is optional at this stage.

## Structure

```
src/app          route segments (home, kings-and-queens, kittens, past-litters, process,
                 apply, care-guides, reviews, faq, admin) + sitemap, robots, OG image, 404
src/components   layout (bar, header, footer), home sections, ui primitives
src/lib          site config, SEO/JSON-LD helpers, env contract, editorial content
docs             phase-by-phase build record — start with PHASE-01-FOUNDATION.md
```

## Content rules

- Use *Reserve*, *Apply*, *Adoption Application*, *Waitlist* — never *Buy*, *Shop*, *Add to Cart*.
- No stock or AI-generated cat photography. Placeholder frames are labelled as such until the
  owner supplies real images.
- Registration numbers, state and social handles are `[PLACEHOLDER]` values in `src/lib/site.ts`.

## Roadmap

Phase 1 — foundation, design system, layout shell (done)
Phase 2 — real content and photography
Phase 3 — SEO/AEO/GEO depth per page
Phase 4 — Supabase + Resend: application intake, waitlist, admin auth
Phase 5 — admin dashboard for litters, kittens, applications and reviews
