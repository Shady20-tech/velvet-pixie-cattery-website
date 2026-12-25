import type { Metadata } from "next";

import { AdoptionSteps } from "@/components/home/adoption-steps";
import { BreedSection } from "@/components/home/breed-section";
import { CatteryIntro } from "@/components/home/cattery-intro";
import { ClosingCta } from "@/components/home/closing-cta";
import { FaqPreview } from "@/components/home/faq-preview";
import { HealthBanner } from "@/components/home/health-banner";
import { Hero } from "@/components/home/hero";
import { KittensPreview } from "@/components/home/kittens-preview";
import { ParentsPreview } from "@/components/home/parents-preview";
import { RegistryStrip } from "@/components/home/registry-strip";
import { ScamCallout } from "@/components/home/scam-callout";
import { TestimonialsPreview } from "@/components/home/testimonials-preview";
import { createMetadata, localBusinessJsonLd } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Velvet Pixie Cattery",
  description:
    "TICA & CFA registered Devon Rex and Sphynx cattery. Health-tested parents, kittens raised underfoot, a transparent adoption process and a written health guarantee.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // LocalBusiness sits on the home page only: one address, one cattery.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
      />
      <Hero />
      <HealthBanner />
      <RegistryStrip />
      <CatteryIntro />
      <BreedSection />
      <ParentsPreview />
      <AdoptionSteps />
      <KittensPreview />
      <TestimonialsPreview />
      <ScamCallout />
      <FaqPreview />
      <ClosingCta />
    </>
  );
}
