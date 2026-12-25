import type { Metadata } from "next";

import { LitterBlock } from "@/components/kittens/litter-block";
import { ButtonLink } from "@/components/ui/button-link";
import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { adoptionIncludes } from "@/lib/content";
import { getAvailableKittenCount, getCats, getNurseryLitters } from "@/lib/cms";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Available Kittens & Waitlist",
  description:
    "Current Devon Rex and Sphynx litters at Velvet Pixie Cattery — exact birthdates, parents, and every kitten's status. Apply or join the waitlist for the next litter.",
  path: "/kittens",
});

export const revalidate = 3600;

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

const statusGlossary = [
  {
    status: "Available",
    detail: "Open to applications. The Reserve / Apply button starts an application for that kitten.",
  },
  {
    status: "Under evaluation",
    detail:
      "Still with us for a health or weight check. Applications are noted but no reservation is taken.",
  },
  {
    status: "Reserved",
    detail: "A family has signed. Ask about the waitlist for the next litter.",
  },
];

export default async function KittensPage() {
  const nurseryLitters = await getNurseryLitters();
  const cats = await getCats();
  const availableKittenCount = await getAvailableKittenCount();
  const litterWord = nurseryLitters.length === 1 ? "litter" : "litters";

  return (
    <>
      <PageIntro
        path="/kittens"
        tone="clay"
        eyebrow="Available kittens"
        breadcrumb="Home"
        title="Available kittens &amp; the waitlist"
        lead="A litter is published here only when it is confirmed, thriving and photographed. Every kitten below carries an honest status — including the ones that are not available."
        aside={
          <div className="border border-champagne/50 bg-ivory p-5">
            <p className="text-[0.8125rem] uppercase tracking-[0.22em] text-espresso-muted">
              Current status
            </p>
            <p className="mt-2 font-display text-[1.6rem] leading-tight text-espresso">
              {availableKittenCount > 0
                ? `${availableKittenCount} kitten${availableKittenCount === 1 ? "" : "s"} available`
                : "No kittens available"}
            </p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-espresso-muted">
              {nurseryLitters.length} {litterWord} in the nursery · waitlist open
            </p>
          </div>
        }
      />

      <section className="py-14 sm:py-16">
        <div className="shell">
          <SectionHeading
            eyebrow="In the nursery"
            title={
              <>
                Current litters, <em className="italic text-plum">exactly as they are</em>.
              </>
            }
            lead="Dates, parents and statuses are updated as things change. If a kitten says under evaluation, that is the truth of it — we will not take a reservation on a kitten we are still watching."
          />

          <div className="mt-10 grid gap-10">
            {nurseryLitters.map((litter) => (
              <Reveal key={litter.id}>
                <LitterBlock
                  litter={litter}
                  variant="nursery"
                  sire={cats.find((cat) => cat.slug === litter.sireSlug)}
                  dam={cats.find((cat) => cat.slug === litter.damSlug)}
                />
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-px border border-stone bg-stone sm:grid-cols-3">
            {statusGlossary.map((item) => (
              <div key={item.status} className="bg-ivory p-5">
                <p className="text-[0.75rem] uppercase tracking-[0.18em] text-gold-ink">{item.status}</p>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-espresso-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="waitlist"
        className="scroll-mt-28 border-y border-stone bg-mauve/60 py-16 sm:py-20"
      >
        <div className="shell">
          <SectionHeading
            eyebrow="The waitlist"
            title={
              <>
                How a place on the list <em className="italic text-plum">works</em>.
              </>
            }
            lead="Four steps from first email to a reserved kitten. No fee to apply, no pressure to commit, and a clear point at which money enters the conversation."
            action={<ButtonLink href="/apply">Join the waitlist</ButtonLink>}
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

      <section className="py-16 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Included"
              title="Every kitten leaves with"
              lead="No hidden extras, no upsells. This is what travels home in the folder and the bag."
            />
          </Reveal>
          <Reveal delay={80}>
            <ul className="grid gap-px border border-stone bg-stone sm:grid-cols-2">
              {adoptionIncludes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 bg-ivory px-5 py-4 text-[0.9375rem] leading-relaxed text-espresso-soft"
                >
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-champagne" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.875rem] leading-relaxed text-espresso-muted">
              Go-home age is 12–16 weeks depending on the litter. We do not release a kitten
              early to fit a holiday.
            </p>
          </Reveal>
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
