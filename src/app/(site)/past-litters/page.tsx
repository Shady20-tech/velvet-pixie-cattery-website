import type { Metadata } from "next";

import { LitterBlock } from "@/components/kittens/litter-block";
import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatMonthYear } from "@/data";
import { getArchivedLitters, getCats, getPublishedReviews } from "@/lib/cms";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Past Litters",
  description:
    "A record of past Devon Rex and Sphynx litters at Velvet Pixie Cattery — exact birthdates, parent pairings, and the families each kitten went home with.",
  path: "/past-litters",
});

export default async function PastLittersPage() {
  const archivedLitters = await getArchivedLitters();
  const publishedReviews = await getPublishedReviews();
  const cats = await getCats();
  const placed = archivedLitters.reduce((total, litter) => total + litter.kittens.length, 0);
  const earliest = archivedLitters[archivedLitters.length - 1];

  return (
    <>
      <PageIntro
        path="/past-litters"
        tone="cocoa"
        eyebrow="The archive"
        breadcrumb="Home"
        title="Past litters"
        lead="A cattery's archive should be a record, not a highlight reel. Every litter is listed with its dates, its parents and where each kitten went — including the ones that took longer to place."
        aside={
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border border-ivory/20 bg-ivory/5 p-6">
            <div>
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Litters</dt>
              <dd className="mt-1 font-display text-[1.6rem] leading-none text-ivory">
                {archivedLitters.length}
              </dd>
            </div>
            <div>
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">
                Kittens placed
              </dt>
              <dd className="mt-1 font-display text-[1.6rem] leading-none text-ivory">{placed}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Earliest</dt>
              <dd className="mt-1 text-[0.875rem] text-ivory">
                              {earliest ? formatMonthYear(earliest.born) : "—"}
              </dd>
            </div>
          </dl>
        }
      />

      <section className="py-14 sm:py-16">
        <div className="shell">
          <SectionHeading
            eyebrow="Archive"
            title={
              <>
                Litters, documented <em className="italic text-plum">end to end</em>.
              </>
            }
            lead="We keep the dates and the paperwork. Photography appears only where the family agreed to share it, which is why some plates are still empty."
          />

          <div className="mt-10 grid gap-10">
            {archivedLitters.map((litter) => (
              <Reveal key={litter.id}>
                <LitterBlock
                  litter={litter}
                  variant="archive"
                  sire={cats.find((cat) => cat.slug === litter.sireSlug)}
                  dam={cats.find((cat) => cat.slug === litter.damSlug)}
                  reviews={publishedReviews.filter((review) => review.litterId === litter.id)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-stone bg-sage/40 py-14 sm:py-16">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="eyebrow">After gotcha day</p>
            <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.1] text-espresso">
              {publishedReviews.length} families have written to us.
            </h2>
            <p className="mt-5 max-w-lg text-[1rem] leading-relaxed text-espresso-muted">
              Reviews are linked to the litter each kitten came from, so you can read what a family
              said and see exactly which pairing produced their cat.
            </p>
          </Reveal>
          <Reveal delay={80} className="border-l border-champagne/60 pl-6">
            <p className="text-[0.8125rem] uppercase tracking-[0.2em] text-gold-ink">Ask us</p>
            <p className="mt-3 text-[1rem] leading-relaxed text-espresso-soft">
              Looking for a specific pairing, colour or temperament from a past litter? Write to{" "}
              <a
                href={`mailto:${siteConfig.emails.hello}`}
                className="link-underline break-all text-plum"
              >
                {siteConfig.emails.hello}
              </a>{" "}
              and we will tell you what is realistic in the next twelve months.
            </p>
          </Reveal>
        </div>
      </section>

      <PageCta
        eyebrow="Adopters"
        title="Already have one of our cats?"
        description="Send an update — photos, weight checks, and the small habits that make these breeds so particular. We keep every note."
        primaryHref="/reviews#write"
        primaryLabel="Leave a review"
        secondaryHref="/care-guides"
        secondaryLabel="Browse care guides"
      />
    </>
  );
}
