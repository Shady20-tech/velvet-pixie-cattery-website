import type { Metadata } from "next";
import Link from "next/link";

import { LegalDocument, type LegalSection } from "@/components/legal/legal-document";
import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Website Terms",
  description:
    "The terms that cover this website and how Velvet Pixie Cattery handles applications, the waitlist, reservations, health guarantees, spay and neuter agreements, travel, reviews and intellectual property.",
  path: "/terms",
});

const updated = "December 2025";

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    paragraphs: [
      `These terms cover your use of ${siteConfig.domain}, operated by ${siteConfig.name} in ${siteConfig.location.display}. By using the site you accept them. If you do not, the honest answer is to close the tab — nothing here is hidden in a modal.`,
      "This is not a shop. There is no cart, no checkout and no payment form anywhere on this site. Kittens are placed through an application, a conversation and a signed contract, in that order.",
    ],
  },
  {
    id: "applications",
    title: "Applications and the waitlist",
    list: [
      "Submitting an application costs nothing and commits you to nothing.",
      "Every application is read by the breeder, and approval is discretionary. We decline homes that keep cats outdoors, that declaw, or that cannot show a plan for veterinary care.",
      "A place on the waitlist is not a reservation and is not a promise of a kitten. It records the order in which we will offer the next suitable litter.",
      "Waitlist timing depends on litters we cannot guarantee. We would rather tell you that now than hold your expectations for a year.",
      "You can ask to be removed from the waitlist at any time, and we will delete the application on request.",
    ],
  },
  {
    id: "reservations",
    title: "Reservations, fees and the contract",
    paragraphs: [
      "A kitten is reserved only when you have a signed reservation contract from us and the reservation fee in that contract has cleared. Nothing on this website — a listing, a photograph, an email about availability — is an offer capable of acceptance on its own.",
      "The contract is the document that governs price, the reservation fee, refunds, pickup or travel arrangements, the health guarantee and the spay or neuter obligation. Where anything on this site appears to differ from the contract, the contract wins.",
    ],
    note: "We never ask for a reservation fee through a social media direct message, a payment app request or a gift card. If you receive such a request, it is not us.",
  },
  {
    id: "health",
    title: "Health guarantee",
    paragraphs: [
      "Every kitten leaves with a written health guarantee covering genetic and congenital conditions, along with the veterinary record for its vaccinations, deworming, microchip and examination.",
      "The guarantee sets the examination window after pickup, the remedies available and any exclusions. This website summarises it; it does not replace it.",
    ],
    note: (
      <>
        Read the summary on the{" "}
        <Link href="/process#health-guarantee" className="inline-link text-plum hover:text-plum-deep">
          adoption process page
        </Link>{" "}
        and ask for the full wording before you pay anything.
      </>
    ),
  },
  {
    id: "spay-neuter",
    title: "Spay, neuter and breeding rights",
    paragraphs: [
      "Pet kittens are placed under a spay or neuter agreement: the procedure is done by six months of age, and proof is sent to our health address so the record stays complete. Registration papers are released on the terms set out in your contract.",
      "Breeding is never implied by a purchase. It requires a separate, signed breeding-rights contract, and the terms of that agreement are published on the breeding-rights page.",
    ],
  },
  {
    id: "travel",
    title: "Pickup and travel",
    paragraphs: [
      `Kittens are collected in person in ${siteConfig.location.display}, or travel by in-cabin flight nanny. We do not ship kittens as cargo, and we do not hand a kitten to a transport company we have not vetted.`,
      "Travel costs, if any, are stated in writing before you commit, and they are never a surprise added after payment.",
    ],
  },
  {
    id: "reviews",
    title: "Reviews and photographs",
    paragraphs: [
      "Reviews on this site come from adopters who ticked a consent box. We publish them as written, correcting only obvious typos, and we do not pay for them or delete honest criticism.",
      "If you change your mind about a published review or photograph, write to us and we will remove it. Our own photographs are watermarked before upload and remain ours.",
    ],
  },
  {
    id: "care-guides",
    title: "Care guides are not veterinary advice",
    paragraphs: [
      "The care guides are written from our own experience with these two breeds, and marked as vet-reviewed where a veterinarian has read them. They are general information, not a diagnosis, and they never replace your own veterinarian.",
      "If a kitten is unwell, call your vet. If you think something in a guide is wrong, tell us and we will correct it.",
    ],
  },
  {
    id: "scams",
    title: "Scam warning and verification",
    paragraphs: [
      `Every genuine message from this cattery comes from an @${siteConfig.domain} address. We do not use social media direct messages to arrange payments, we do not accept gift cards, and we do not release a kitten without a signed contract.`,
      `If an offer, a price or a kitten seems too convenient, stop and email ${siteConfig.emails.adoptions} before sending money. We would rather answer a suspicious email than read about a family who lost a deposit.`,
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    paragraphs: [
      "The text, layout, photographs and watermarked images on this site belong to Velvet Pixie Cattery. You are welcome to share a link, or to quote a short passage with credit; you may not copy our photographs into another cattery's listings or reuse the site's content commercially.",
      "TICA and CFA names and marks belong to those registries, and are used here only to describe our registration.",
    ],
  },
  {
    id: "third-parties",
    title: "Links to other sites",
    paragraphs: [
      "Where we link to a registry, a veterinary resource or a flight nanny, that site has its own terms and its own privacy practices. A link is not an endorsement of everything on the other side of it.",
    ],
  },
  {
    id: "liability",
    title: "Liability",
    paragraphs: [
      "We keep this site accurate and available, but we cannot promise it will never contain a typo or be offline. The site is provided as it is.",
      "Nothing in these terms limits your rights under consumer law, or our responsibility for anything that cannot lawfully be limited. Beyond that, we are not liable for indirect or consequential losses arising from your use of the website.",
    ],
  },
  {
    id: "law",
    title: "Governing law",
    paragraphs: [
      `These terms are governed by the laws of the State of ${siteConfig.location.region}, ${siteConfig.location.country}, where the cattery is based. If we ever need to resolve a dispute about the website, it will be handled in the courts of that state.`,
    ],
  },
  {
    id: "changes",
    title: "Changes, and how to reach us",
    paragraphs: [
      `We update these terms when the way we work changes, and we change the date at the top of the page when we do. Questions about anything on this page go to ${siteConfig.emails.hello}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Terms"
        breadcrumb="Home"
        path="/terms"
        tone="cocoa"
        title="The rules of this website, in plain English."
        lead="No cart, no checkout, no clever wording. Applications are free, reservations follow a signed contract, and the contract always outranks a web page."
        aside={
          <div className="border border-ivory/25 p-6">
            <p className="eyebrow text-champagne-light">Three things to know</p>
            <ul className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-ivory/85">
              <li>Applying is free and commits you to nothing.</li>
              <li>A kitten is reserved only by signed contract.</li>
              <li>We never take money through a DM or a gift card.</li>
            </ul>
          </div>
        }
      />

      <LegalDocument updated={updated} sections={sections} />

      <section className="pb-16 sm:pb-20">
        <div className="shell">
          <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-espresso-muted">
            We handle personal data as described in the{" "}
            <Link href="/privacy" className="inline-link text-plum hover:text-plum-deep">
              privacy policy
            </Link>
            . The adoption process itself, including the health guarantee, is set out on the{" "}
            <Link href="/process" className="inline-link text-plum hover:text-plum-deep">
              process page
            </Link>
            .
          </p>
        </div>
      </section>

      <PageCta
        eyebrow="Applications"
        title="Read it, then apply."
        description="If the terms match what you expected, the application is the next step. If something reads badly, tell us — we would rather fix a sentence than argue about it later."
        secondaryHref="/process"
        secondaryLabel="Read the adoption process"
      />
    </>
  );
}
