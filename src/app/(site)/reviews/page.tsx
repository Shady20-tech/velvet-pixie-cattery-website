import type { Metadata } from "next";

import { ReviewCard } from "@/components/reviews/review-card";
import { AuthGate } from "@/components/auth/auth-gate";
import { ReviewForm } from "@/components/reviews/review-form";
import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getViewer } from "@/lib/auth/session";
import { getPublishedReviews } from "@/lib/cms";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Adopter Reviews",
  description:
    "Verified reviews and photos from Velvet Pixie Cattery adopters — each one tied to a completed adoption, published unedited, and never bought or incentivised.",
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
    detail: "No discounts, upgrades or gifts in exchange for a review. Ever.",
  },
];

export const dynamic = "force-dynamic";

export default async function ReviewsPage() {
  const viewer = await getViewer();
  const publishedReviews = await getPublishedReviews();
  const withVideo = publishedReviews.filter((review) => review.format === "video").length;

  return (
    <>
      <PageIntro
        path="/reviews"
        tone="clay"
        eyebrow="Adopters"
        breadcrumb="Home"
        title="Reviews from our families"
        lead="We would rather publish six real reviews than sixty manufactured ones. Every review here is tied to a completed adoption and shown exactly as it was written."
        aside={
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border border-ivory/20 bg-ivory/5 p-6">
            <div>
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Published</dt>
              <dd className="mt-1 font-display text-[1.6rem] leading-none text-ivory">
                {publishedReviews.length}
              </dd>
            </div>
            <div>
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Video</dt>
              <dd className="mt-1 font-display text-[1.6rem] leading-none text-ivory">{withVideo}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">
                Moderation
              </dt>
              <dd className="mt-1 text-[0.875rem] text-ivory">
                Every submission is read and approved by a person before it appears here.
              </dd>
            </div>
          </dl>
        }
      />

      <section className="py-14 sm:py-16">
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

          <div className="mt-10 grid gap-px border border-stone bg-stone md:grid-cols-3">
            {policy.map((item, index) => (
              <Reveal key={item.title} delay={index * 80} className="bg-ivory p-7">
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
        </div>
      </section>

      <section className="border-y border-stone bg-blush/50 py-14 sm:py-16">
        <div className="shell">
          <SectionHeading
            eyebrow="Published reviews"
            title={
              <>
                In their own <em className="italic text-plum">words</em>.
              </>
            }
            lead="Photos and short videos, sent by the families themselves. Names and cities are published exactly as the family approved them."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {publishedReviews.map((review, index) => (
              <Reveal key={review.id} delay={(index % 3) * 70} className="h-full">
                <ReviewCard review={review} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="write" className="scroll-mt-28 py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
          <Reveal>
            <p className="eyebrow">Adopter reviews</p>
            <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.1] text-espresso">
              Write one, and we will publish it as it stands.
            </h2>
            <p className="mt-5 text-[1rem] leading-relaxed text-espresso-muted">
              Submissions are read by a person against the adoption record, then approved or
              declined. Nothing appears on this page automatically, and nothing is edited for tone.
            </p>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-espresso-muted">
              Prefer email? Send your review and photos to{" "}
              <a
                href={`mailto:${siteConfig.emails.hello}`}
                className="link-underline break-all text-plum"
              >
                {siteConfig.emails.hello}
              </a>
              .
            </p>
          </Reveal>

          <Reveal delay={80}>
            <AuthGate
              viewer={viewer ? { email: viewer.email, emailConfirmed: viewer.emailConfirmed } : null}
              next="/reviews"
              title="Sign in to leave a review."
              description="Reviews are matched against the adoption record before they are published, so they start from a confirmed account — the same one you applied with, if you still have it."
            >
              <ReviewForm />
            </AuthGate>
          </Reveal>
        </div>
      </section>

      <PageCta
        eyebrow="Adopters"
        title="Bought a Velvet Pixie kitten before?"
        description="We would love an update — photos of grown cats are the best part of our inbox, and a review helps the next family decide."
        secondaryHref="/past-litters"
        secondaryLabel="See the archive"
        note={`Reviews: ${siteConfig.emails.hello}`}
      />
    </>
  );
}
