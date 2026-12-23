import type { Metadata } from "next";

import { BreedSection } from "@/components/home/breed-section";
import { CatteryIntro } from "@/components/home/cattery-intro";
import { ClosingCta } from "@/components/home/closing-cta";
import { FaqPreview } from "@/components/home/faq-preview";
import { HealthBand } from "@/components/home/health-band";
import { Hero } from "@/components/home/hero";
import { KittensPreview } from "@/components/home/kittens-preview";
import { ProcessPreview } from "@/components/home/process-preview";
import { TrustStrip } from "@/components/home/trust-strip";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Velvet Pixie Cattery",
  description:
    "TICA & CFA registered Devon Rex and Sphynx cattery. Health-tested parents, kittens raised underfoot, a transparent adoption process and a written health guarantee.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CatteryIntro />
      <BreedSection />
      <KittensPreview />
      <ProcessPreview />
      <HealthBand />
      <FaqPreview />
      <ClosingCta />
    </>
  );
}
