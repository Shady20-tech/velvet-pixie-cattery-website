import type { Metadata } from "next";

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
