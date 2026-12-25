import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { DocumentPreview } from "@/components/ui/document-preview";
import { Ornament } from "@/components/ui/ornament";
import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { adoptionIncludes, healthGuaranteePoints, processSteps } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Adoption Process, Health Guarantee & Contract",
  description:
    "How adoption works at Velvet Pixie Cattery: application, video call, written contract, reservation, preparation and gotcha day — plus the health guarantee in full.",
  path: "/process",
});

const contractTerms = [
  {
    title: "Indoor home, for life",
    detail:
      "Our cats are placed as indoor companions. Outdoor free-roaming exposes a cat with no coat or no road sense to risks we will not sign off on.",
  },
  {
    title: "No declaw, ever",
    detail:
      "Declawing is an amputation, not a manicure. It is a breach of contract, and we will take the cat back rather than leave it declawed in place.",
  },
  {
    title: "Spay / neuter at six months",
    detail:
      "Pet placements leave on a no-breeding contract. Proof of spay or neuter is due at six months, and we follow up.",
  },
  {
    title: "Return, never surrender",
    detail:
      "If you cannot keep the cat, it returns to us. We would rather take a cat back than see it on a rehoming site.",
  },
  {
    title: "Written before payment",
    detail:
      "The full contract, health guarantee and reservation terms are sent for review before any money is transferred.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageIntro
        path="/process"
        tone="moss"
        eyebrow="Adoption"
        breadcrumb="Home"
        title="Our process, guarantee &amp; contract"
        lead="A kitten is a fifteen-year decision. Our process is designed to slow the beginning down so the rest is easy: apply, talk, read the contract, then reserve."
        aside={
          <div className="border border-stone bg-ivory p-6">
            <p className="eyebrow eyebrow-muted">At a glance</p>
            <dl className="mt-4 space-y-3 text-[0.9375rem]">
              <div className="flex justify-between gap-4 border-b border-stone pb-3">
                <dt className="text-espresso-muted">Application fee</dt>
                <dd className="text-espresso">None</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-stone pb-3">
                <dt className="text-espresso-muted">Go-home age</dt>
                <dd className="text-espresso">12–16 weeks</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-stone pb-3">
                <dt className="text-espresso-muted">Spay / neuter proof</dt>
                <dd className="text-espresso">6 months</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-espresso-muted">Contract</dt>
                <dd className="text-espresso">Signed before deposit</dd>
              </div>
            </dl>
          </div>
        }
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Step by step"
            title={
              <>
                From first email to <em className="italic text-plum">gotcha day</em>.
              </>
            }
            lead="Every step below is the same for every adopter. Nothing is decided in a DM, and nothing is rushed."
          />

          <ol className="mt-14 space-y-px bg-stone">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} as="li" delay={index * 60} className="bg-ivory">
                <div className="grid gap-5 p-7 sm:grid-cols-[auto_1fr_1.1fr] sm:items-start sm:gap-8 sm:p-9">
                  <span className="font-display text-[2.2rem] leading-none text-gold-ink">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-[1.4rem] leading-snug text-espresso">{step.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-espresso-soft">
                      {step.summary}
                    </p>
                  </div>
                  <p className="text-[0.9375rem] leading-relaxed text-espresso-muted sm:border-l sm:border-stone sm:pl-8">
                    {step.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="How we raise them"
            title={
              <>
                In the house, under <em className="italic text-plum">foot</em>.
              </>
            }
            lead="Not a nursery block, not a cage room, not a shed at the end of the garden. Our litters are raised in the middle of family life, because that is the only way to produce a cat that expects one."
          />

          <div className="mt-12 grid gap-px bg-stone md:grid-cols-3">
            {[
              {
                title: "The living room, not a pen",
                detail:
                  "Kittens meet the vacuum, the doorbell, visitors and the household dogs from three weeks old. The sounds that frighten an under-socialised cat are simply background noise to ours.",
              },
              {
                title: "Handled daily, by everyone",
                detail:
                  "Nails, ears, mouths and paws are touched every day from the first fortnight, so grooming and vet visits are not a novelty later. Our own children are part of that handling.",
              },
              {
                title: "12–16 weeks before they leave",
                detail:
                  "Kittens stay with their mother and littermates past twelve weeks — longer when the litter is small, later-born or needs watching. No kitten leaves early to fit a date.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 80} className="bg-ivory p-7 sm:p-8">
                <span className="font-display text-[0.8125rem] tracking-[0.3em] text-gold-ink">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-[1.25rem] leading-snug text-espresso">{item.title}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-espresso-muted">
                  {item.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-stone bg-sand/60 py-16 sm:py-20">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Included"
              title="What travels home with your kitten"
              lead="No hidden extras. Everything below is part of the placement, not an upsell."
            />
            <ul className="mt-8 grid gap-3">
              {adoptionIncludes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-stone pb-3 text-[0.9375rem] text-espresso-soft"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 12 12"
                    className="mt-1 h-3 w-3 shrink-0 text-gold-ink"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M1.5 6.5 4.5 9.5 10.5 2.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100}>
            <SectionHeading
              eyebrow="Contract"
              title="The five terms we never bend"
              lead="These exist to protect the cat, not the breeder's convenience."
            />
            <div className="mt-8 space-y-6">
              {contractTerms.map((term, index) => (
                <div key={term.title} className="border-l border-champagne/60 pl-5">
                  <p className="text-[0.8125rem] uppercase tracking-[0.24em] text-gold-ink">
                    Term 0{index + 1}
                  </p>
                  <h3 className="mt-1.5 text-[1.2rem] text-espresso">{term.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-espresso-muted">
                    {term.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="travel" className="scroll-mt-28 bg-mauve/40 py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Pickup & travel"
            title={
              <>
                Two ways home. <em className="italic text-plum">Never cargo.</em>
              </>
            }
            lead="A kitten is not freight. We either hand you the cat in person or put them in the cabin with a flight nanny who does nothing else that day."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal className="border border-stone bg-ivory p-7 sm:p-8">
              <p className="text-[0.75rem] uppercase tracking-[0.2em] text-gold-ink">Option one</p>
              <h3 className="mt-3 text-[1.5rem] leading-tight text-espresso">Local pickup</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso-muted">
                The default, and the calmest option for the cat. You come to us, spend an hour with
                the litter and the parents, read the paperwork, and take your kitten home in a
                carrier with a familiar blanket.
              </p>
              <ul className="mt-5 grid gap-2 text-[0.9375rem] text-espresso-soft">
                <li>Time with the mother and littermates before you leave</li>
                <li>Records, contract and go-home kit handed over in person</li>
                <li>No travel cost beyond your own journey</li>
              </ul>
            </Reveal>

            <Reveal delay={90} className="border border-stone bg-ivory p-7 sm:p-8">
              <p className="text-[0.75rem] uppercase tracking-[0.2em] text-gold-ink">Option two</p>
              <h3 className="mt-3 text-[1.5rem] leading-tight text-espresso">In-cabin flight nanny</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso-muted">
                For families who cannot travel. A professional nanny carries the kitten in the cabin,
                in a soft carrier at their feet, and hands them to you at your airport. Door-to-door
                where the nanny allows it.
              </p>
              <ul className="mt-5 grid gap-2 text-[0.9375rem] text-espresso-soft">
                <li>Booked only with a nanny we have used before</li>
                <li>Quoted separately and paid to the provider, not to us</li>
                <li>Video call before boarding and on arrival</li>
              </ul>
            </Reveal>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-l-2 border-rose-ink bg-blush/50 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-espresso-soft">
              <span className="uppercase tracking-[0.16em] text-espresso">No cargo, no exceptions.</span>{" "}
              We do not ship a kitten as freight, and we will not release one to a transport company
              we cannot speak to directly.
            </p>
            <ButtonLink href={`mailto:${siteConfig.emails.hello}`} variant="outline">
              Ask about travel
            </ButtonLink>
          </div>
        </div>
      </section>

      <section id="health-guarantee" className="scroll-mt-28 bg-sage/50 py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <Reveal className="flex flex-col items-center text-center">
            <Ornament className="text-gold-ink" />
            <SectionHeading
              eyebrow="Health guarantee"
              title={
                <>
                  Written, specific, and reviewed <em className="italic text-plum">before</em> payment
                </>
              }
              lead="The guarantee is a contract clause, not a marketing sentence. The exact periods and remedies are stated in the document you receive, and we walk you through it on the call."
              align="center"
              className="mt-7"
            />
          </Reveal>

          <div className="mt-14 grid gap-px bg-stone md:grid-cols-2 lg:grid-cols-3">
            {healthGuaranteePoints.map((point, index) => (
              <Reveal key={point.title} delay={(index % 3) * 80} className="bg-ivory p-7">
                <span className="font-display text-[0.8125rem] tracking-[0.3em] text-gold-ink">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-[1.15rem] leading-snug text-espresso">{point.title}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-espresso-muted">
                  {point.detail}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 border border-stone bg-alabaster/50 p-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-[0.9375rem] leading-relaxed text-espresso-muted">
              Want the guarantee and contract before you apply? Email us and we will send both
              documents as PDFs — no application required.
            </p>
            <div className="flex flex-wrap gap-3">
              <DocumentPreview
                href="/documents/sample-health-report.pdf"
                title="Sample health screening report"
                note={`Sample document — a layout example, not a veterinary record. Real reports for a specific cat are sent as a PDF from ${siteConfig.emails.health}.`}
              >
                View sample health report
              </DocumentPreview>
              <ButtonLink href={`mailto:${siteConfig.emails.health}`} variant="outline">
                Request the contract
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <PageCta
        title="Ready when you are."
        description="The application takes about ten minutes. It is read by a person, and it is the beginning of a conversation rather than a transaction."
        secondaryHref="/kittens"
        secondaryLabel="See availability"
        note={`Adoptions: ${siteConfig.emails.adoptions} · Health: ${siteConfig.emails.health}`}
      />
    </>
  );
}
