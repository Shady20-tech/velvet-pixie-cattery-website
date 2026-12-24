import type { Metadata } from "next";

import { MediaFrame } from "@/components/ui/media-frame";
import { RegistryBadge } from "@/components/ui/ornament";
import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { PhaseNote } from "@/components/ui/phase-note";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/seo";
import { publishedValue, siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Kings & Queens",
  description:
    "Meet the Devon Rex and Sphynx kings and queens behind Velvet Pixie Cattery — pedigrees, cardiac screenings, genetic panels and temperament notes for every breeding cat.",
  path: "/kings-and-queens",
});

const parents = [
  { name: "King — name pending", breed: "Devon Rex", role: "Stud", tests: "Cardiac + DNA panels" },
  { name: "Queen — name pending", breed: "Devon Rex", role: "Dam", tests: "Cardiac + DNA panels" },
  { name: "King — name pending", breed: "Sphynx", role: "Stud", tests: "Cardiac + DNA panels" },
  { name: "Queen — name pending", breed: "Sphynx", role: "Dam", tests: "Cardiac + DNA panels" },
];

const screening = [
  {
    title: "Cardiac ultrasound",
    detail:
      "Every breeding cat is scanned by a cardiologist and re-screened on a schedule. Results are filed and shared with approved adopters.",
  },
  {
    title: "Breed DNA panels",
    detail:
      "Devon Rex lines are tested for pyruvate kinase deficiency, hypokalemia and HCM-linked variants. Sphynx lines are tested for HCM-linked variants.",
  },
  {
    title: "Infectious disease",
    detail:
      "FeLV / FIV testing before any cat enters the breeding program, with records available on request.",
  },
  {
    title: "Temperament & structure",
    detail:
      "Health is not only clinical. Cats are assessed for handling, sociability and structure before they are bred.",
  },
];

export default function KingsAndQueensPage() {
  return (
    <>
      <PageIntro
        path="/kings-and-queens"
        tone="mulberry"
        eyebrow="The cattery"
        breadcrumb="Home"
        title="Kings &amp; Queens"
        lead="The cats behind every litter. Each profile will carry their pedigree, registration, health screening dates and an honest temperament note — because you should know exactly what you are bringing home."
        aside={
          <div className="flex flex-wrap gap-3">
            <RegistryBadge registry="TICA" registration={publishedValue(siteConfig.registrations.tica)} />
            <RegistryBadge registry="CFA" registration={publishedValue(siteConfig.registrations.cfa)} />
          </div>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Breeding cats"
            title="Profiles in preparation"
            lead="Names, photos and screening dates are published only once verified. Placeholder profiles are labelled as such rather than dressed up as finished pages."
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {parents.map((parent, index) => (
              <Reveal key={`${parent.breed}-${parent.role}`} delay={index * 80}>
                <article className="flex h-full flex-col border border-stone bg-ivory">
                  <MediaFrame label={`${parent.breed} ${parent.role}`} aspect="portrait" tone="plum" />
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[0.8125rem] uppercase tracking-[0.22em] text-gold-ink">
                      {parent.role}
                    </span>
                    <h3 className="mt-2 text-[1.25rem] leading-snug text-espresso">{parent.name}</h3>
                    <p className="mt-1 text-[0.9375rem] text-espresso-muted">{parent.breed}</p>
                    <p className="mt-4 border-t border-stone pt-3 text-[0.8125rem] uppercase tracking-[0.14em] text-espresso-muted">
                      {parent.tests}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <PhaseNote
            phase="Phase 2 · Profiles"
            title="Parent profiles go live with verified records"
            className="mt-12"
          >
            Each profile will include registered name, colour and pattern, pedigree link, cardiac
            scan date, DNA panel results, titles and a short temperament note. Photography of our
            own cats replaces the placeholder plates.
          </PhaseNote>
        </div>
      </section>

      <section className="border-y border-stone bg-alabaster/40 py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Health screening"
            title={
              <>
                What we test, and <em className="italic text-plum">why</em>.
              </>
            }
            lead="Screening lowers risk; it does not remove it. Here is what our cats are checked for, and what we can and cannot promise."
          />
          <div className="mt-12 grid gap-px bg-stone md:grid-cols-2">
            {screening.map((item, index) => (
              <Reveal key={item.title} delay={index * 70} className="bg-ivory p-7 sm:p-8">
                <span className="font-display text-[0.8125rem] tracking-[0.3em] text-gold-ink">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-[1.25rem] text-espresso">{item.title}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-espresso-muted">
                  {item.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Ask about a specific line before you apply."
        description="If you are looking for a particular colour, coat or temperament, tell us in your application — we will be honest about what is realistic."
        secondaryHref="/process"
        secondaryLabel="See the adoption process"
        note={`Health records: ${siteConfig.emails.health}`}
      />
    </>
  );
}
