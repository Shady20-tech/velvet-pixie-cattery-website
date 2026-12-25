import type { Metadata } from "next";
import Link from "next/link";

import { AuthGate } from "@/components/auth/auth-gate";
import { ApplicationForm } from "@/components/forms/application-form";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { breedLabels, formatDate } from "@/data";
import { getViewer } from "@/lib/auth/session";
import { getKitten, parentsFor } from "@/lib/cms";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Kitten Application",
  description:
    "Apply for a Velvet Pixie Devon Rex or Sphynx kitten. No application fee, a personal reply, and a written contract before any reservation is discussed.",
  path: "/apply",
});

const readiness = [
  "An indoor-only home, for the cat's whole life",
  "Time for a people-focused cat that follows you around",
  "A vet you already trust (or a plan to find one)",
  "Agreement to spay or neuter at six months",
  "A willingness to report back at 6 and 12 months",
];

const nextSteps = [
  "We read your application personally — usually within three business days.",
  "If it is a fit, we reply with the kittens and litters that match your home.",
  "You receive the contract and health guarantee to review before any reservation.",
  "A video call, then a signed contract, then a place in the litter's order.",
];

type PageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function ApplyPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const viewer = await getViewer();
  const raw = Array.isArray(params.kitten) ? params.kitten[0] : params.kitten;
  const selection = raw ? await getKitten(raw) : undefined;
  const parents = selection ? await parentsFor(selection.litter) : undefined;

  return (
    <>
      <PageIntro
        path="/apply"
        tone="aubergine"
        eyebrow="Adoption"
        breadcrumb="Home"
        title="Kitten application"
        lead="This is an application, not an order form. There is no fee to submit, no payment is requested here, and every answer is read by a person."
        aside={
          <div className="border border-champagne/70 bg-ivory p-6 shadow-[0_20px_40px_-32px_rgba(30,27,24,0.6)]">
            <p className="eyebrow eyebrow-muted">Response time</p>
            <p className="mt-3 font-display text-[2rem] leading-none text-espresso">3 business days</p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso-muted">
              Applications are reviewed weekly, by a person. If you have not heard from us, check
              your spam folder before emailing.
            </p>
            <p className="mt-4 border-t border-stone pt-4 text-[0.8125rem] leading-relaxed text-espresso-muted">
              Breeding rights are a separate, contracted placement.{" "}
              <Link href="/breeding-rights" className="inline-link text-plum hover:text-plum-deep">
                Read the terms
              </Link>
              .
            </p>
          </div>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <Reveal>
            <AuthGate
              viewer={viewer ? { email: viewer.email, emailConfirmed: viewer.emailConfirmed } : null}
              next={selection ? `/apply?kitten=${selection.kitten.slug}` : "/apply"}
              title="Sign in to apply."
              description="An application comes from an account with a confirmed email, so the breeder can reply to a person and scammers cannot fill the inbox. It takes a minute, and nothing is charged."
            >
            <ApplicationForm
              selection={
                selection
                  ? {
                      kitten: selection.kitten,
                      litter: selection.litter,
                      parents: { sire: parents?.sire?.callName, dam: parents?.dam?.callName },
                      breedLabel: breedLabels[selection.litter.breed],
                      bornLabel: formatDate(selection.litter.born),
                    }
                  : undefined
              }
            />
            </AuthGate>
          </Reveal>

          <Reveal delay={120} className="space-y-8">
            <div className="border border-stone bg-alabaster/50 p-7">
              <h2 className="text-[1.15rem] text-espresso">What happens next</h2>
              <ol className="mt-5 space-y-5">
                {nextSteps.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="font-display text-[0.9375rem] tracking-[0.2em] text-gold-ink">
                      0{index + 1}
                    </span>
                    <p className="text-[0.9375rem] leading-relaxed text-espresso-muted">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border border-stone p-7">
              <h2 className="text-[1.15rem] text-espresso">Before you apply</h2>
              <ul className="mt-5 space-y-3">
                {readiness.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.9375rem] text-espresso-soft">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-champagne" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-stone p-7">
              <h2 className="text-[1.15rem] text-espresso">Where to write</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                <li>
                  <span className="block text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted">
                    Applications
                  </span>
                  <a href={`mailto:${siteConfig.emails.adoptions}`} className="break-all text-plum hover:text-plum-deep">
                    {siteConfig.emails.adoptions}
                  </a>
                </li>
                <li>
                  <span className="block text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted">
                    Health &amp; records
                  </span>
                  <a href={`mailto:${siteConfig.emails.health}`} className="break-all text-plum hover:text-plum-deep">
                    {siteConfig.emails.health}
                  </a>
                </li>
                <li>
                  <span className="block text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted">
                    General
                  </span>
                  <a href={`mailto:${siteConfig.emails.hello}`} className="break-all text-plum hover:text-plum-deep">
                    {siteConfig.emails.hello}
                  </a>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
