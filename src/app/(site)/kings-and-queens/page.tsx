import type { Metadata } from "next";

import {
  FilterTabs,
  filterCats,
  parseCatFilter,
  type CatFilter,
} from "@/components/cattery/filter-tabs";
import { ParentCard } from "@/components/cattery/parent-card";
import { RegistryBadge } from "@/components/ui/ornament";
import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Cat } from "@/data";
import { getCats } from "@/lib/cms";
import { createMetadata } from "@/lib/seo";
import { publishedValue, siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Kings & Queens",
  description:
    "Meet the Devon Rex and Sphynx kings and queens behind Velvet Pixie Cattery — pedigrees, cardiac screenings, DNA panels and temperament notes for every breeding cat.",
  path: "/kings-and-queens",
});

export const revalidate = 86400;

function countCats(cats: Cat[]): Record<CatFilter, number> {
  return {
    all: cats.length,
    "devon-rex": cats.filter((cat) => cat.breed === "devon-rex").length,
    sphynx: cats.filter((cat) => cat.breed === "sphynx").length,
    kings: cats.filter((cat) => cat.role === "stud").length,
    queens: cats.filter((cat) => cat.role === "dam").length,
  };
}

const filterLabels: Record<CatFilter, string> = {
  all: "All breeding cats",
  "devon-rex": "Devon Rex",
  sphynx: "Sphynx",
  kings: "Kings",
  queens: "Queens",
};

const screening = [
  {
    title: "Cardiac ultrasound",
    detail:
      "Every breeding cat is scanned by a cardiologist and re-screened annually. The read, the measurements and the date are filed and shared with approved adopters.",
  },
  {
    title: "Breed DNA panels",
    detail:
      "Devon Rex lines are tested for CMS, PKD and pyruvate kinase deficiency. Sphynx lines are tested for CMS and PKD, with HCM-linked variants checked where a test exists.",
  },
  {
    title: "Infectious disease",
    detail:
      "FeLV / FIV testing before any cat enters the breeding program, repeated after any gap in the program, with records available on request.",
  },
  {
    title: "Temperament & structure",
    detail:
      "Health is not only clinical. Cats are assessed for handling, sociability and structure before they are bred — and retired early if they stop enjoying it.",
  },
];

type PageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function KingsAndQueensPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const active = parseCatFilter(params.filter);
  const cats = await getCats();
  const counts = countCats(cats);
  const visible = filterCats(cats, active);

  return (
    <>
      <PageIntro
        path="/kings-and-queens"
        tone="mulberry"
        eyebrow="The cattery"
        breadcrumb="Home"
        title="Kings &amp; Queens"
        lead="The cats behind every litter. Each profile carries the registered name, pedigree, screening dates and an honest temperament note — because you should know exactly what you are bringing home."
        aside={
          <div className="flex flex-wrap gap-3">
            <RegistryBadge
              registry="TICA"
              registration={publishedValue(siteConfig.registrations.tica)}
            />
            <RegistryBadge
              registry="CFA"
              registration={publishedValue(siteConfig.registrations.cfa)}
            />
          </div>
        }
      />

      <FilterTabs active={active} counts={counts} />

      <section className="py-14 sm:py-16">
        <div className="shell">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight text-espresso">
              {filterLabels[active]}
              <span className="ml-3 align-middle text-[0.875rem] uppercase tracking-[0.16em] text-espresso-muted">
                {visible.length} {visible.length === 1 ? "cat" : "cats"}
              </span>
            </h2>
            <p className="text-[0.8125rem] uppercase tracking-[0.16em] text-espresso-muted">
              Health-tested · Registered · Home-raised
            </p>
          </div>

          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((cat, index) => (
              <Reveal key={cat.slug} delay={(index % 3) * 70}>
                <ParentCard cat={cat} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-stone bg-sand/60 py-16 sm:py-20">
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
