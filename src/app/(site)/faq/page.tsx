import type { Metadata } from "next";
import Link from "next/link";

import { ScamWarnings } from "@/components/faq/scam-warnings";
import { FaqList } from "@/components/ui/faq-list";
import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { faqs } from "@/lib/content";
import { createMetadata, faqJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about Velvet Pixie Cattery: kitten pricing, registration, health testing, travel, waitlist, spay and neuter, and how to verify a legitimate breeder.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageIntro
        path="/faq"
        tone="cocoa"
        eyebrow="Questions"
        breadcrumb="Home"
        title="Frequently asked questions"
        lead="Pricing, registration, health screening, travel, timelines and the rules we never bend. If your question is not here, email us — we answer every message ourselves."
      />

      <section className="py-16 sm:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[0.62fr_1.38fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Direct answers</p>
            <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.1] text-espresso">
              {faqs.length} questions we are asked most.
            </h2>
            <p className="mt-5 text-[1rem] leading-relaxed text-espresso-muted">
              We would rather over-explain than have an adopter surprised later. Nothing here is a
              sales pitch — including the parts about what we cannot guarantee.
            </p>
            <div className="mt-8 border-t border-stone pt-6 text-[0.9375rem] leading-relaxed text-espresso-muted">
              <p className="uppercase tracking-[0.18em] text-espresso">Still unsure?</p>
              <p className="mt-2">
                Write to{" "}
                <a
                  href={`mailto:${siteConfig.emails.hello}`}
                  className="link-underline break-all text-plum"
                >
                  {siteConfig.emails.hello}
                </a>
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <FaqList />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-stone bg-ivory/60 py-12">
        <div className="shell">
          <h2 className="text-[1.05rem] uppercase tracking-[0.18em] text-espresso">
            Where to read next
          </h2>
          <ul className="mt-6 grid gap-px border border-stone bg-stone sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                href: "/process",
                title: "The adoption process",
                body: "Five steps from application to gotcha day, with the health guarantee in writing.",
              },
              {
                href: "/kittens",
                title: "Available kittens",
                body: "Current litters, exactly as they are, and how the waitlist works.",
              },
              {
                href: "/care-guides",
                title: "Breed care guides",
                body: "Coat, skin, ears and warmth — written from this cattery, vet-reviewed.",
              },
              {
                href: "/reviews",
                title: "Adopter reviews",
                body: "Published with permission, from families who already have a Velvet Pixie.",
              },
            ].map((card) => (
              <li key={card.href} className="bg-ivory">
                <Link href={card.href} className="group block h-full p-5">
                  <span className="font-display text-[1.15rem] leading-snug text-espresso transition-colors group-hover:text-plum">
                    {card.title}
                  </span>
                  <span className="mt-2 block text-[0.875rem] leading-relaxed text-espresso-muted">
                    {card.body}
                  </span>
                  <span className="mt-3 inline-block text-[0.75rem] uppercase tracking-[0.18em] text-gold-ink">
                    Read →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.875rem] leading-relaxed text-espresso-muted">
            Legal detail lives in the{" "}
            <Link href="/privacy" className="inline-link text-plum hover:text-plum-deep">
              privacy policy
            </Link>{" "}
            and the{" "}
            <Link href="/terms" className="inline-link text-plum hover:text-plum-deep">
              website terms
            </Link>
            .
          </p>
        </div>
      </section>

      <ScamWarnings />

      <PageCta
        title="Everything answered? Start the application."
        description="Ten minutes, no fee, and a personal reply. If your question needs a longer answer, say so in the form and we will call."
        secondaryHref="/process"
        secondaryLabel="Read the process"
        note={`Adoptions: ${siteConfig.emails.adoptions} · Health: ${siteConfig.emails.health} · General: ${siteConfig.emails.hello}`}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
    </>
  );
}
