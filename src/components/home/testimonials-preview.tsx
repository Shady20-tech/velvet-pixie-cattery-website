import Link from "next/link";

import { TextLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { breedLabels } from "@/data";
import { getPublishedReviews } from "@/lib/cms";

export async function TestimonialsPreview() {
  const featured = (await getPublishedReviews()).slice(0, 3);

  return (
    <section className="border-y border-sage-ink/20 bg-sage py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Adopter stories"
            title={
              <>
                Reviews we can <em className="italic text-plum">prove</em>.
              </>
            }
            lead="Every review is tied to a completed adoption and published exactly as written — including the family who waited fourteen months and said so. No incentives, no editing for tone."
            action={<TextLink href="/reviews">Read our review policy</TextLink>}
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((review, index) => (
            <Reveal key={review.id} delay={index * 90}>
              <article className="flex h-full flex-col border border-stone bg-ivory p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[0.8125rem] uppercase tracking-[0.2em] text-gold-ink">
                    Verified adopter
                  </span>
                  <span className="text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted">
                    {review.format === "video" ? "Video" : "Photo"}
                  </span>
                </div>
                <blockquote className="mt-5 flex-1">
                  <p className="font-display text-[1.15rem] leading-[1.45] text-espresso">
                    “{review.quote}”
                  </p>
                </blockquote>
                <div className="mt-6 border-t border-stone pt-4">
                  <p className="text-[0.9375rem] text-espresso">{review.family}</p>
                  <p className="mt-0.5 text-[0.8125rem] text-espresso-muted">
                    {review.city}, {review.region} · {breedLabels[review.breed]} named{" "}
                    {review.kittenName}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/reviews#write"
            className="text-[0.8125rem] uppercase tracking-[0.18em] text-plum hover:text-plum-deep"
          >
            <span className="link-underline">Add your review</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
