import type { Metadata } from "next";
import Link from "next/link";

import { LegalDocument, type LegalSection } from "@/components/legal/legal-document";
import { PageCta } from "@/components/ui/page-cta";
import { PageIntro } from "@/components/ui/page-intro";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "What Velvet Pixie Cattery collects when you apply for a kitten, write to us or open an account, why we hold it, who processes it, how long we keep it, and how to have it deleted.",
  path: "/privacy",
});

const updated = "December 2025";

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    paragraphs: [
      `Velvet Pixie Cattery is a small, TICA and CFA registered Devon Rex and Sphynx cattery run from a private home in ${siteConfig.location.display}, in the ${siteConfig.location.country}. One breeder reads every application; there is no marketing department and no data team.`,
      `For anything in this policy, write to the address that matches your reason for contacting us: adoptions and waitlist questions go to ${siteConfig.emails.adoptions}, veterinary records and health documents go to ${siteConfig.emails.health}, and everything else — including any request about your data — goes to ${siteConfig.emails.hello}.`,
    ],
  },
  {
    id: "what-we-collect",
    title: "What we collect, and why",
    paragraphs: [
      "We only ask for what a breeder genuinely needs to place a kitten responsibly. Nothing on this site is used to build an advertising profile.",
    ],
    list: [
      "Application form: your name, email, optional phone number, city and state, home type and landlord approval, the people in your household, other pets, your veterinary practice, your experience with the breed, your timeline, how you found us, your breed and kitten preference, whether you are asking about breeding rights, and your free-text message.",
      "Enquiry form: your name, email, the topic you choose, how you would like a reply, and your message.",
      "Review submissions: your name, email, city and state, the kitten's name, the format of your review, the text of the review, and the consent you tick before we publish it.",
      "Account details: the email address you sign in with, a password that is stored only as a hash by our authentication provider, and whether that address has been confirmed.",
      "Photographs and updates you choose to send us after pickup, which we publish only with your permission.",
      "Technical records: the IP address, browser and timestamps attached to requests, kept by our hosting provider for security and abuse prevention.",
    ],
    note:
      "We do not take card payments on this website, so we never see or store card numbers. Payment, where it applies, happens outside the site against a signed contract.",
  },
  {
    id: "lawful-basis",
    title: "Our lawful basis",
    paragraphs: [
      "If you are in the United Kingdom or European Union, we rely on three bases: your consent when you submit a form or tick the review consent box; our legitimate interest in answering enquiries, assessing homes and preventing fraud; and the performance of a contract once you have signed a reservation agreement with us.",
      "You can withdraw consent at any time by writing to us. Withdrawing it does not undo anything that already happened lawfully.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and local storage",
    paragraphs: [
      "This site uses no advertising cookies, no cross-site trackers and no third-party analytics. There is no cookie banner because there is nothing optional to consent to.",
    ],
    list: [
      "A session cookie set by our authentication provider when you sign in, so the site knows it is you. It is removed when you sign out.",
      "A single local-storage value named vp-text-scale, which remembers whether you chose the large or extra-large text size. It never leaves your browser.",
      "Standard server logs held by our hosting provider for security, which include IP addresses and request times.",
    ],
  },
  {
    id: "who-processes-it",
    title: "Who processes it",
    paragraphs: [
      "We are a one-person cattery, not a company with vendors to spare. These are the only services that touch your data, and each sees only what its job requires.",
    ],
    list: [
      "Vercel — hosting and delivery of this website, including request logs.",
      "Supabase — the database and file storage that hold applications, enquiries, reviews, accounts and uploaded photographs.",
      "Resend — delivery of transactional email, such as the confirmation link when you create an account.",
      "Cloudflare — DNS and email routing for our @velvetpixiecattery.com addresses.",
    ],
    note:
      "We do not sell data, we do not rent lists, and we do not share your application with other breeders. If the law compels us to disclose something, we will tell you unless we are legally barred from doing so.",
  },
  {
    id: "how-long",
    title: "How long we keep it",
    list: [
      "Applications: 24 months from your last contact with us, so a later litter can pick up the thread without asking you to start again.",
      "Enquiries: 12 months.",
      "Reviews: until you ask us to remove them, or 12 months after publication if the review is withdrawn.",
      "Accounts: until you delete the account, plus 30 days in backups.",
      "Signed contracts and placement records: seven years, because tax and animal-welfare records require it.",
      "Health documents for a cat we bred: for the life of the cat plus the length of the health guarantee.",
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    paragraphs: [
      "Wherever you live, you can ask us what we hold about you, ask for a copy, ask us to correct it, or ask us to delete it. You can also object to us processing it, or ask us to restrict what we do with it.",
      `Write to ${siteConfig.emails.hello} from the address you applied with. We answer within 30 days, usually much sooner. If you are in the UK or EU and you are not satisfied with our answer, you can complain to your national data-protection authority.`,
    ],
    note:
      "Deleting an application does not delete a signed contract. Once a kitten is placed, we are obliged to keep the placement record.",
  },
  {
    id: "security",
    title: "How we protect it",
    paragraphs: [
      "Traffic to this site is encrypted in transit. The database enforces row-level rules so that an account can only ever read its own records, and the cattery desk is reachable only by the breeder's signed-in account.",
      "Photographs of our cats are watermarked in your browser before they are uploaded, which is one of the reasons our images are hard to lift for a scam listing. If you spot one of our photographs on another cattery's page, tell us.",
    ],
  },
  {
    id: "children",
    title: "Children",
    paragraphs: [
      "This site is written for adults. We do not knowingly collect information from anyone under 18, and kitten placements are made to adults who can sign a contract.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    paragraphs: [
      "If we change how we handle data, we update this page and the date at the top of it. Material changes are also noted in the email you already have from us, so nobody has to notice a footnote.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Privacy"
        breadcrumb="Home"
        path="/privacy"
        tone="mulberry"
        title="Your data, handled like a small cattery should."
        lead="A breeder needs to know who is taking a kitten home. That is the whole reason we ask for anything. This page sets out exactly what we hold, why, and how to get it removed."
        aside={
          <div className="border border-ivory/25 p-6">
            <p className="eyebrow text-champagne-light">The short version</p>
            <ul className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-ivory/85">
              <li>No advertising cookies, no trackers, no analytics.</li>
              <li>Your application is read by one breeder, not sold.</li>
              <li>Ask us to delete it and we will, within 30 days.</li>
            </ul>
            <p className="mt-5 border-t border-ivory/20 pt-4 text-[0.875rem] leading-relaxed text-ivory/75">
              Requests go to{" "}
              <a
                href={`mailto:${siteConfig.emails.hello}`}
                className="inline-link text-champagne-light"
              >
                {siteConfig.emails.hello}
              </a>
              .
            </p>
          </div>
        }
      />

      <LegalDocument updated={updated} sections={sections} />

      <section className="pb-16 sm:pb-20">
        <div className="shell">
          <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-espresso-muted">
            How we handle applications, reservations and health guarantees is set out separately in
            our{" "}
            <Link href="/terms" className="inline-link text-plum hover:text-plum-deep">
              website terms
            </Link>{" "}
            and in the{" "}
            <Link
              href="/process#health-guarantee"
              className="inline-link text-plum hover:text-plum-deep"
            >
              health guarantee
            </Link>
            .
          </p>
        </div>
      </section>

      <PageCta
        eyebrow="Questions"
        title="Ask before you apply."
        description="If you want to know what we would hold, or have us delete something we already have, write to hello@velvetpixiecattery.com and a person will answer."
        secondaryHref="/contact"
        secondaryLabel="Contact the cattery"
      />
    </>
  );
}
