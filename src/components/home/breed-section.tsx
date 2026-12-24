import Link from "next/link";

import { MediaFrame } from "@/components/ui/media-frame";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { breeds } from "@/lib/content";

export function BreedSection() {
  return (
    <section className="border-y border-stone bg-alabaster/40 py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="The breeds"
            title={
              <>
                Two breeds, one <em className="italic text-plum">standard</em> of care.
              </>
            }
            lead="Devon Rex and Sphynx look nothing alike and need almost the same things: warmth, company, and a home that treats skin and ears as part of the weekly routine."
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-12">
          {breeds.map((breed, index) => (
            <Reveal key={breed.slug} delay={index * 120}>
              <article
                className={`flex h-full flex-col border border-stone bg-ivory ${
                  index % 2 === 0 ? "border-t-4 border-t-mauve-ink" : "border-t-4 border-t-rose-ink"
                }`}
              >
                <MediaFrame
                  label={`${breed.name} portrait`}
                  aspect="landscape"
                  tone={index === 0 ? "champagne" : "plum"}
                  className="[&>div]:border-0"
                />
                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[1.9rem] leading-none text-espresso">{breed.name}</h3>
                    <span className="text-[0.8125rem] uppercase tracking-[0.22em] text-espresso-muted">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-[0.8125rem] uppercase tracking-[0.24em] text-gold-ink">
                    {breed.latin}
                  </p>
                  <p className="mt-5 text-[1rem] leading-relaxed text-espresso-muted">
                    {breed.summary}
                  </p>

                  <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-stone pt-6">
                    {breed.traits.map((trait) => (
                      <div key={trait.label}>
                        <dt className="text-[0.8125rem] uppercase tracking-[0.2em] text-espresso-muted">
                          {trait.label}
                        </dt>
                        <dd className="mt-1 text-[0.9375rem] text-espresso-soft">{trait.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-7 flex flex-wrap gap-2 pb-8">
                    {breed.care.map((item) => (
                      <span
                        key={item}
                        className="border border-stone px-3 py-1.5 text-[0.8125rem] uppercase tracking-[0.14em] text-espresso-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-stone pt-6">
                    <Link
                      href={`/care-guides#${breed.slug}`}
                      className="inline-flex items-center gap-2 text-[0.8125rem] uppercase tracking-[0.18em] text-plum transition-colors hover:text-plum-deep"
                    >
                      <span className="link-underline">{breed.name} care guide</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                    <Link
                      href="/kings-and-queens"
                      className="inline-flex items-center gap-2 text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted transition-colors hover:text-espresso"
                    >
                      <span className="link-underline">{breed.name} parent profiles</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
