import type { Metadata } from "next";
import Link from "next/link";

import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Breeding Rights & Contract",
  description:
    "How breeding-rights placements work at Velvet Pixie Cattery: eligibility, the twelve contract clauses, health testing obligations, naming and registration rules, and what we will not agree to.",
  path: "/breeding-rights",
});

const eligibility = [
  "An established cattery registration (TICA or CFA) in your own name, or a documented plan to register before the cat is bred.",
  "A veterinary relationship that can produce cardiac ultrasounds, not just annual vaccinations.",
  "Space for an intact cat that is not caged, isolated or kept in a separate building.",
  "Willingness to health-test every kitten you produce and to take any of them back.",
];

const clauses = [
  {
    title: "1. Placement",
    body: "The cat is placed as an intact breeding animal, not as a pet. Ownership transfers on the signed contract and the cleared deposit, never before.",
  },
  {
    title: "2. Cattery name",
    body: "Every kitten you produce is registered with Velvet Pixie as the prefix or co-prefix, in the litter registration you file with TICA or CFA. The name travels with the line.",
  },
  {
    title: "3. Health testing",
    body: "The breeding cat is echo-screened by a cardiologist before its first breeding, again at twelve months, and annually for life. DNA panels are repeated only where a result can change.",
  },
  {
    title: "4. Age at first breeding",
    body: "No earlier than twelve months for a queen, fourteen for a king, and never more than two litters in eighteen months.",
  },
  {
    title: "5. Housing",
    body: "The cat lives in the home as a household cat. Catteries built from cages, outbuildings or stacked breeding pens are not acceptable, and the contract says so.",
  },
  {
    title: "6. Buyer contracts",
    body: "Every kitten you sell leaves on a written contract that includes an indoor-only clause, a no-declaw clause, a spay/neuter requirement for pet placements, and a return clause.",
  },
  {
    title: "7. Health guarantee pass-through",
    body: "The same genetic and congenital guarantee we give our adopters is passed to your buyers, at the same length. You do not shorten it.",
  },
  {
    title: "8. Records",
    body: "You send us the echo reports, DNA results, litter registrations and the number of kittens placed, once a year. We keep the line's record accurate and public.",
  },
  {
    title: "9. No resale",
    body: "The breeding cat is never resold, transferred or surrendered to a shelter. If you cannot keep it, it comes back to us. That clause survives everything else.",
  },
  {
    title: "10. Naming and credit",
    body: "Our cattery name appears in your advertising as the source of the line, exactly as written — Velvet Pixie Cattery — with no invented titles, no invented health results.",
  },
  {
    title: "11. Deposit and fee",
    body: "Breeding placements are priced separately from pet placements and quoted in writing. The deposit is non-refundable once the cat is reserved, because the slot is held for you.",
  },
  {
    title: "12. Venue and governing law",
    body: "The contract is governed by the law of the State of Florida, in the county where the cattery is registered. Both parties sign before the cat leaves Tampa.",
  },
];

const refusals = [
  "Breeding a queen on her first heat, or before twelve months.",
  "Selling an intact cat to a household that cannot name a veterinarian.",
  "Any arrangement where the cat lives in a cage, a garage or a separate building.",
  "Back-to-back litters, or litters bred to fill a waiting list.",
  "Removing our cattery name from the registration to make the line look independent.",
];

export default function BreedingRightsPage() {
  return (
    <>
      <PageIntro
        path="/breeding-rights"
        tone="moss"
        eyebrow="Breeding placement"
        breadcrumb="Home"
        title="Breeding rights, in writing"
        lead="Breeding placements are rare, contracted, and priced separately. This page is the contract in plain language, so nobody has to guess what carrying our name obliges them to do."
        aside={
          <dl className="grid gap-3 border border-ivory/20 bg-ivory/5 p-6 text-[0.875rem]">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Placements</dt>
              <dd className="text-ivory">1–2 per year</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Contract</dt>
              <dd className="text-ivory">12 clauses</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Governed by</dt>
              <dd className="text-ivory">Florida law</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Signed in</dt>
              <dd className="text-ivory">Tampa, FL</dd>
            </div>
          </dl>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Who this is for"
              title={
                <>
                  Breeders who already know <em className="italic text-plum">why</em> testing matters.
                </>
              }
              lead="We do not sell breeding rights to first-time buyers with a business plan. We place them with people who can produce a cardiac report and a signed buyer contract without being asked twice."
            />
            <ul className="mt-8 grid gap-4">
              {eligibility.map((item) => (
                <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-espresso-soft">
                  <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rotate-45 bg-champagne" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="border border-champagne/60 bg-sand/40 p-7">
              <p className="eyebrow eyebrow-muted">In one paragraph</p>
              <p className="mt-4 text-[1rem] leading-[1.75] text-espresso-soft">
                An intact cat leaves us only with a signed breeding contract that keeps our cattery
                name on every kitten registered from the line, requires cardiologist screening on a
                fixed schedule, forbids caged housing, passes our health guarantee through to your
                buyers at full length, and brings the cat back to us if the placement ever fails.
                Breeding placements are quoted in writing, separately from pet placements, and the
                deposit is non-refundable once the slot is held.
              </p>
              <p className="mt-4 text-[0.875rem] leading-relaxed text-espresso-muted">
                The signed document is issued as a PDF with both parties&apos; names, the cat&apos;s
                registered name and the county of venue completed. Nothing is agreed in a DM.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contract" className="border-y border-stone bg-blush/40 py-16 sm:py-20">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="The contract"
              title={
                <>
                  Twelve clauses, no <em className="italic text-plum">fine print</em>.
                </>
              }
              lead="This is the shape of the agreement. If a clause does not suit you, the honest answer is that this is the wrong line to build on — and we would rather say so now."
            />
          </Reveal>

          <div className="mt-12 grid gap-px border border-stone bg-stone sm:grid-cols-2 lg:grid-cols-3">
            {clauses.map((clause, index) => (
              <Reveal key={clause.title} delay={index * 40}>
                <article className="h-full bg-ivory p-6">
                  <h3 className="text-[1.05rem] leading-snug text-espresso">{clause.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso-muted">
                    {clause.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="text-[clamp(1.4rem,2.6vw,1.9rem)] leading-tight text-espresso">
              What we will not agree to
            </h2>
            <ul className="mt-6 grid gap-3">
              {refusals.map((item) => (
                <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-espresso-soft">
                  <span aria-hidden="true" className="mt-0.5 text-rose-ink">
                    ×
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="border border-stone bg-alabaster/40 p-7">
              <h2 className="text-[1.15rem] text-espresso">How a breeding placement starts</h2>
              <ol className="mt-5 space-y-5">
                {[
                  "Send the application and tick the breeding-rights box. Tell us your registration and your vet.",
                  "We talk once, on a call, about the line, the testing schedule and the paperwork you would sign.",
                  "You receive the full contract to read before any money moves — no deposit without the document.",
                  "The cat is screened again, then collected or flown in-cabin from Tampa.",
                  "You send the first litter registration and the echo report. We keep the record straight.",
                ].map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="font-display text-[0.9375rem] tracking-[0.2em] text-gold-ink">
                      0{index + 1}
                    </span>
                    <p className="text-[0.9375rem] leading-relaxed text-espresso-muted">{step}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-stone pt-5 text-[0.875rem] leading-relaxed text-espresso-muted">
                Questions about the contract go to{" "}
                <a href={`mailto:${siteConfig.emails.adoptions}`} className="inline-link text-plum hover:text-plum-deep">
                  {siteConfig.emails.adoptions}
                </a>
                , not to a social media inbox.{" "}
                <Link href="/process#health-guarantee" className="inline-link text-plum hover:text-plum-deep">
                  See the pet health guarantee
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <PageCta
        eyebrow="Applications"
        title="Start with the same form."
        description="Tick breeding rights in section five. The application is read either way, and nobody is asked for money before the contract is signed."
        secondaryHref="/process"
        secondaryLabel="Read the adoption process"
      />
    </>
  );
}
