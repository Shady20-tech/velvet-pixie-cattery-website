import type { Metadata } from "next";
import Link from "next/link";

import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { PhaseNote } from "@/components/ui/phase-note";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { breeds, careGuides } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Care Guides",
  description:
    "Practical Devon Rex and Sphynx care guides: skin and ear routines, warmth, nutrition, HCM awareness, spay and neuter, and the first 72 hours at home.",
  path: "/care-guides",
});

export default function CareGuidesPage() {
  const [featured, ...rest] = careGuides;

  return (
    <>
      <PageIntro
        path="/care-guides"
        tone="sage"
        eyebrow="Resources"
        breadcrumb="Home"
        title="Care guides"
        lead="Hairless and curly-coated cats are not low-maintenance — they are different maintenance. These guides cover the weekly routines, the seasonal problems and the questions adopters actually ask."
      />

      <section aria-labelledby="by-breed" className="border-y border-stone bg-alabaster/40 py-14">
        <div className="shell">
          <h2 id="by-breed" className="eyebrow">
            Choose by breed
          </h2>
          <div className="mt-6 grid gap-px bg-stone sm:grid-cols-2">
            {breeds.map((breed) => (
              <article key={breed.slug} id={breed.slug} className="scroll-mt-28 bg-ivory p-7">
                <h3 className="text-[1.5rem] leading-none text-espresso">{breed.name}</h3>
                <p className="mt-2 text-[0.8125rem] uppercase tracking-[0.22em] text-gold-ink">
                  {breed.latin}
                </p>
                <ul className="mt-5 grid gap-2">
                  {breed.care.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[0.9375rem] text-espresso-soft"
                    >
                      <span aria-hidden="true" className="h-1 w-1 shrink-0 rotate-45 bg-champagne" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/kings-and-queens"
                  className="mt-6 inline-flex items-center gap-2 text-[0.8125rem] uppercase tracking-[0.18em] text-plum transition-colors hover:text-plum-deep"
                >
                  <span className="link-underline">{breed.name} parent profiles</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="shell">
          {featured ? (
            <Reveal className="grid gap-8 border border-stone bg-alabaster/40 p-8 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="eyebrow">Featured guide · {featured.category}</p>
                <h2 className="mt-4 max-w-xl text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.1] text-espresso">
                  {featured.title}
                </h2>
                <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-espresso-muted">
                  {featured.summary}
                </p>
                <p className="mt-6 text-[0.8125rem] uppercase tracking-[0.22em] text-espresso-muted">
                  {featured.readTime} read · publishing in Phase 2
                </p>
              </div>
              <div className="border-l border-champagne/50 pl-6">
                <p className="text-[0.8125rem] uppercase tracking-[0.22em] text-gold-ink">
                  Why it matters
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso-soft">
                  Skin oils, ear wax and body heat behave differently on a cat without a full coat.
                  A five-minute weekly routine prevents most of the problems adopters bring to us.
                </p>
              </div>
            </Reveal>
          ) : null}

          <div className="mt-16">
            <SectionHeading
              eyebrow="The library"
              title="Guides, written from the cattery"
              lead="No affiliate lists, no borrowed advice. Each guide is written by us and reviewed against our veterinarian's guidance."
            />
          </div>

          <div className="mt-12 grid gap-px bg-stone sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((guide, index) => (
              <Reveal
                key={guide.title}
                delay={(index % 3) * 70}
                className="group flex flex-col bg-ivory p-7 transition-colors duration-500 hover:bg-alabaster/60"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[0.8125rem] uppercase tracking-[0.22em] text-plum">
                    {guide.category}
                  </span>
                  <span className="text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted">
                    {guide.readTime}
                  </span>
                </div>
                <h3 className="mt-4 text-[1.25rem] leading-snug text-espresso">{guide.title}</h3>
                <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-espresso-muted">
                  {guide.summary}
                </p>
                <span className="mt-6 text-[0.8125rem] uppercase tracking-[0.2em] text-espresso-muted">
                  Full guide · Phase 2
                </span>
              </Reveal>
            ))}
          </div>

          <PhaseNote phase="Phase 2 · Library" title="Full guides publish as individual pages" className="mt-12">
            Each guide becomes its own indexable page with a printable summary, so adopters can
            share routines with a pet sitter or vet. Guides will be reviewed annually.
          </PhaseNote>
        </div>
      </section>

      <PageCta
        eyebrow="Adopters"
        title="Have a care question we have not covered?"
        description="Write to us before or after adoption. Breed-specific questions are the ones we answer fastest."
        primaryHref="/apply"
        primaryLabel="Start an application"
        secondaryHref="/faq"
        secondaryLabel="Read the FAQ"
      />
    </>
  );
}
