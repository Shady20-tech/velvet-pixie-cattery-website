import type { Metadata } from "next";
import Link from "next/link";

import { MediaFrame } from "@/components/ui/media-frame";
import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { breedLabels, plannedGuides } from "@/data";
import { getArticles } from "@/lib/cms";
import { breeds } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Care Guides",
  description:
    "Practical Devon Rex and Sphynx care guides: skin and ear routines, coat care, warmth, nutrition, HCM awareness and the first days at home.",
  path: "/care-guides",
});

export default async function CareGuidesPage() {
  const articles = await getArticles();
  return (
    <>
      <PageIntro
        path="/care-guides"
        tone="storm"
        eyebrow="Resources"
        breadcrumb="Home"
        title="Care guides"
        lead="Hairless and curly-coated cats are not low-maintenance — they are different maintenance. These guides cover the weekly routines, the seasonal problems and the questions adopters actually ask."
      />

      <section aria-labelledby="by-breed" className="border-y border-stone bg-blush/60 py-14">
        <div className="shell">
          <h2 id="by-breed" className="eyebrow">
            Choose by breed
          </h2>
          <div className="mt-6 grid gap-px bg-stone sm:grid-cols-2">
            {breeds.map((breed) => {
              const guide = articles.find((entry) => entry.breed === breed.slug);
              return (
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
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 shrink-0 rotate-45 bg-champagne"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.8125rem] uppercase tracking-[0.18em]">
                    {guide ? (
                      <Link
                        href={`/care-guides/${guide.slug}`}
                        className="inline-flex items-center gap-2 text-plum hover:text-plum-deep"
                      >
                        <span className="link-underline">Read the {breedLabels[breed.slug]} guide</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    ) : null}
                    <Link
                      href="/kings-and-queens"
                      className="inline-flex items-center gap-2 text-espresso-muted hover:text-espresso"
                    >
                      <span className="link-underline">Parent profiles</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="The library"
            title={
              <>
                Written from the cattery, not from <em className="italic text-plum">a search box</em>.
              </>
            }
            lead="No affiliate lists, no borrowed advice. Each guide is written by us, checked against our veterinarian's guidance, and revised when something changes."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {articles.map((article, index) => (
              <Reveal key={article.slug} delay={index * 90}>
                <article className="group flex h-full flex-col border border-stone bg-ivory transition-colors duration-500 hover:border-champagne">
                  <MediaFrame
                    label={article.category}
                    aspect="landscape"
                    tone={article.breed === "sphynx" ? "champagne" : "plum"}
                    showNote={false}
                  />
                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.75rem] uppercase tracking-[0.18em]">
                      <span className="text-plum">{breedLabels[article.breed]}</span>
                      <span className="text-espresso-muted">{article.readTime} read</span>
                      {article.vetReviewed ? (
                        <span className="text-gold-ink">Vet reviewed</span>
                      ) : null}
                    </div>
                    <h3 className="mt-4 text-[clamp(1.4rem,2.4vw,1.8rem)] leading-tight text-espresso">
                      <Link href={`/care-guides/${article.slug}`} className="link-underline">
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-espresso-muted">
                      {article.summary}
                    </p>
                    <Link
                      href={`/care-guides/${article.slug}`}
                      className="mt-6 inline-flex items-center gap-2 text-[0.8125rem] uppercase tracking-[0.18em] text-plum transition-colors group-hover:text-plum-deep"
                    >
                      <span className="link-underline">Read the guide</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-stone bg-alabaster/60 py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">In preparation</p>
            <h2 className="mt-4 text-[clamp(1.6rem,2.8vw,2.2rem)] leading-[1.1] text-espresso">
              Guides we are still writing.
            </h2>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-espresso-muted">
              Each one is being written against our vet&apos;s notes and reviewed before it is
              published. We would rather publish six useful guides than thirty thin ones.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <ul className="grid gap-px border border-stone bg-stone sm:grid-cols-2">
              {plannedGuides.map((guide) => (
                <li key={guide.title} className="bg-ivory p-5">
                  <p className="text-[0.6875rem] uppercase tracking-[0.18em] text-gold-ink">
                    {guide.category} · {guide.readTime}
                  </p>
                  <p className="mt-1.5 text-[1rem] leading-snug text-espresso">{guide.title}</p>
                  <p className="mt-1.5 text-[0.875rem] leading-relaxed text-espresso-muted">
                    {guide.summary}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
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
