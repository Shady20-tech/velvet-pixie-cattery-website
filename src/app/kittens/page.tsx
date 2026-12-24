import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { MediaFrame } from "@/components/ui/media-frame";
import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { PhaseNote } from "@/components/ui/phase-note";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { adoptionIncludes } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Available Kittens & Waitlist",
  description:
    "Current Devon Rex and Sphynx kittens available at Velvet Pixie Cattery, plus how the reservation waitlist works, what each kitten leaves with, and how to apply.",
  path: "/kittens",
});

const waitlistSteps = [
  {
    number: "01",
    title: "Apply",
    detail:
      "Complete the application. There is no fee, and no commitment until a reservation is signed.",
  },
  {
    number: "02",
    title: "Approval call",
    detail:
      "If your home is a fit, we schedule a call to talk timing, breed and what you are hoping for.",
  },
  {
    number: "03",
    title: "Waitlist place",
    detail:
      "You are added in order. When a litter is confirmed, waitlist families hear first — photos before the public page.",
  },
  {
    number: "04",
    title: "Match & reserve",
    detail:
      "Kittens are matched by temperament and household. The contract and guarantee are reviewed before any deposit.",
  },
];

export default function KittensPage() {
  return (
    <>
      <PageIntro
        path="/kittens"
        tone="blush"
        eyebrow="Available kittens"
        breadcrumb="Home"
        title="Available kittens &amp; the waitlist"
        lead="A litter is published here only when it is confirmed, thriving and photographed. Until then, the waitlist is the honest answer — and it is open."
        aside={
          <div className="border border-champagne/50 bg-ivory/80 p-5">
            <p className="text-[0.8125rem] uppercase tracking-[0.22em] text-espresso-muted">
              Current status
            </p>
            <p className="mt-2 font-display text-[1.6rem] leading-tight text-espresso">
              No kittens available
            </p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-espresso-muted">
              Waitlist open · applications reviewed weekly
            </p>
          </div>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-16">
          <Reveal>
            <div className="border border-stone bg-ivory p-8 sm:p-10">
              <span className="inline-flex items-center gap-2 border border-champagne/50 px-3 py-1.5 text-[0.8125rem] uppercase tracking-[0.22em] text-plum">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 animate-soft-pulse rounded-full bg-plum"
                />
                Waitlist open
              </span>
              <h2 className="mt-6 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.1] text-espresso">
                Nothing available today — which is exactly how we prefer it.
              </h2>
              <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-espresso-muted">
                We do not list kittens before they are stable, and we never list more kittens than
                we can raise well. When a litter arrives, available kittens appear here with photos,
                sex, colour, temperament notes and status: available, on hold, or reserved.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/apply">Apply for the waitlist</ButtonLink>
                <ButtonLink href="/process" variant="outline">
                  How adoption works
                </ButtonLink>
              </div>
            </div>

            <PhaseNote phase="Phase 4 · Live listings" title="Kitten listings will be database-driven" className="mt-8">
              Availability, status and photos will be managed from the cattery admin area and
              rendered from Supabase, so this page always reflects the true state of the nursery —
              never a stale marketing list.
            </PhaseNote>
          </Reveal>

          <Reveal delay={100} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <MediaFrame label="Kitten portrait" aspect="square" tone="champagne" />
            <div className="border border-stone bg-alabaster/50 p-7">
              <h3 className="text-[1.15rem] text-espresso">Every kitten leaves with</h3>
              <ul className="mt-4 space-y-2.5">
                {adoptionIncludes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.9375rem] text-espresso-soft">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-champagne"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="waitlist" className="scroll-mt-28 border-y border-stone bg-alabaster/40 py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="The waitlist"
            title={
              <>
                How a place on the list <em className="italic text-plum">works</em>.
              </>
            }
            lead="Four steps from first email to a reserved kitten. No fee to apply, no pressure to commit, and a clear point at which money enters the conversation."
          />
          <ol className="mt-12 grid gap-px bg-stone sm:grid-cols-2 lg:grid-cols-4">
            {waitlistSteps.map((step, index) => (
              <Reveal key={step.number} as="li" delay={index * 80} className="bg-ivory p-7">
                <span className="font-display text-[2rem] leading-none text-champagne/60">
                  {step.number}
                </span>
                <h3 className="mt-4 text-[1.15rem] text-espresso">{step.title}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-espresso-muted">
                  {step.detail}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <PageCta
        title="The waitlist is short. The application is honest."
        description="Tell us about your household, your other pets and the timeline you have in mind. We reply to every application personally."
        secondaryHref="/faq"
        secondaryLabel="Read the FAQ"
        note={`Waitlist questions: ${siteConfig.emails.adoptions}`}
      />
    </>
  );
}
