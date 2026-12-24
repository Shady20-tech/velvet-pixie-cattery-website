import type { Metadata } from "next";

import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { PhaseNote } from "@/components/ui/phase-note";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Adopter Reviews",
  description:
    "Verified reviews from Velvet Pixie Cattery adopters — each one tied to a completed adoption, published unedited, and never bought or incentivised.",
  path: "/reviews",
});

const policy = [
  {
    title: "Only verified adopters",
    detail:
      "A review is published only after a completed adoption, linked to the kitten's record — never an open, anonymous form.",
  },
  {
    title: "Unedited, including criticism",
    detail:
      "We do not polish wording or remove fair criticism. What you read is what an adopter wrote.",
  },
  {
    title: "No incentives",
    detail:
      "No discounts, upgrades or gifts in exchange for a review. Ever.",
  },
];

export default function ReviewsPage() {
  return (
    <>
      <PageIntro
        path="/reviews"
        tone="blush"
        eyebrow="Adopters"
        breadcrumb="Home"
        title="Reviews from our families"
        lead="We would rather publish six real reviews than sixty manufactured ones. Every review here will be tied to a completed adoption and shown exactly as it was written."
        aside={
          <div className="border border-champagne/70 bg-ivory p-6">
            <p className="text-[0.8125rem] uppercase tracking-[0.22em] text-espresso-muted">Status</p>
            <p className="mt-2 font-display text-[1.6rem] leading-tight text-espresso">
              Collecting verified reviews
            </p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-espresso-muted">
              The post-adoption review form opens in Phase 4.
            </p>
          </div>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Review policy"
            title={
              <>
                Three rules, <em className="italic text-plum">no exceptions</em>.
              </>
            }
            lead="Reviews are a trust mechanism. They stop working the moment they are curated for marketing."
          />

          <div className="mt-12 grid gap-px bg-stone md:grid-cols-3">
            {policy.map((item, index) => (
              <Reveal key={item.title} delay={index * 80} className="bg-ivory p-7 sm:p-8">
                <span className="font-display text-[0.8125rem] tracking-[0.3em] text-gold-ink">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-[1.2rem] text-espresso">{item.title}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-espresso-muted">
                  {item.detail}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-16">
            <SectionHeading
              eyebrow="Published reviews"
              title="The first reviews are being collected"
              lead="Adopters from recent litters have been invited to write. Until they do, this section stays empty rather than filled with placeholders."
            />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((slot) => (
              <Reveal
                key={slot}
                delay={slot * 80}
                className="flex min-h-[13rem] flex-col justify-between border border-dashed border-stone-deep bg-alabaster/40 p-7"
              >
                <span className="text-[0.8125rem] uppercase tracking-[0.22em] text-espresso-muted">
                  Verified review slot
                </span>
                <p className="font-display text-[1.35rem] leading-snug text-espresso-muted">
                  “Reserved for an adopter&apos;s own words.”
                </p>
                <span className="text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted">
                  Awaiting review
                </span>
              </Reveal>
            ))}
          </div>

          <PhaseNote phase="Phase 4 · Reviews" title="Reviews arrive from the adopter portal" className="mt-12">
            After gotcha day, adopters receive a review link by email. Submissions are stored in
            Supabase, moderated only for personal data, and published with the kitten&apos;s name and
            year — no star-rating averages bought or weighted.
          </PhaseNote>
        </div>
      </section>

      <PageCta
        eyebrow="Adopters"
        title="Bought a Velvet Pixie kitten before?"
        description="We would love an update — and a review, if you are willing. Photos of grown cats are the best part of our inbox."
        primaryHref={`mailto:${siteConfig.emails.hello}`}
        primaryLabel="Send an update"
        secondaryHref="/past-litters"
        secondaryLabel="See the archive"
      />
    </>
  );
}
