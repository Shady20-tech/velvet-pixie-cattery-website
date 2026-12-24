import type { Metadata } from "next";

import { MediaFrame } from "@/components/ui/media-frame";
import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { PhaseNote } from "@/components/ui/phase-note";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Past Litters",
  description:
    "A record of past Devon Rex and Sphynx litters at Velvet Pixie Cattery — growth diaries, first portraits and where each kitten went home.",
  path: "/past-litters",
});

const plates = [
  { label: "Litter I", note: "Growth diary · portraits pending" },
  { label: "Litter II", note: "Growth diary · portraits pending" },
  { label: "Litter III", note: "Growth diary · portraits pending" },
  { label: "Litter IV", note: "Growth diary · portraits pending" },
  { label: "Litter V", note: "Growth diary · portraits pending" },
  { label: "Litter VI", note: "Growth diary · portraits pending" },
];

export default function PastLittersPage() {
  return (
    <>
      <PageIntro
        path="/past-litters"
        tone="cocoa"
        eyebrow="The archive"
        breadcrumb="Home"
        title="Past litters"
        lead="A cattery's archive should be a record, not a highlight reel. Each past litter will be documented with dates, parents, health clearances and the occasional undignified kitten photo."
      />

      <section className="py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Archive"
            title="Litters, documented"
            lead="We keep the dates and the paperwork. Photos follow once each family has agreed to share them."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plates.map((plate, index) => (
              <Reveal key={plate.label} delay={(index % 3) * 80}>
                <MediaFrame
                  label={plate.label}
                  aspect="landscape"
                  tone={index % 3 === 0 ? "plum" : index % 3 === 1 ? "champagne" : "stone"}
                  caption={plate.note}
                />
              </Reveal>
            ))}
          </div>

          <PhaseNote phase="Phase 2 · Archive" title="The archive is built from real records" className="mt-12">
            Litter dates, parent pairings and clearance documents will be added as the archive is
            assembled. Photography is used only with each adopter&apos;s permission — no borrowed
            images, no stock cats.
          </PhaseNote>
        </div>
      </section>

      <PageCta
        eyebrow="Adopters"
        title="Already have one of our cats?"
        description="Send an update — photos, weight checks, and the small habits that make these breeds so particular. We keep every note."
        primaryHref="/reviews"
        primaryLabel="Read adopter reviews"
        secondaryHref="/care-guides"
        secondaryLabel="Browse care guides"
      />
    </>
  );
}
