import type { Metadata } from "next";

import { AuthGate } from "@/components/auth/auth-gate";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { PageIntro } from "@/components/ui/page-intro";
import { PageCta } from "@/components/ui/page-cta";
import { Reveal } from "@/components/ui/reveal";
import { getViewer } from "@/lib/auth/session";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Write to Velvet Pixie Cattery in Tampa, Florida. Applications, health records and general enquiries each have their own address, and every message is answered by a person.",
  path: "/contact",
});

const addresses = [
  {
    label: "Adoptions & waitlist",
    email: siteConfig.emails.adoptions,
    detail: "Applications, reservation questions, litter updates.",
    response: "Within three business days",
  },
  {
    label: "Health & records",
    email: siteConfig.emails.health,
    detail: "Screening reports, spay/neuter proof, vet correspondence.",
    response: "Within two business days",
  },
  {
    label: "General & press",
    email: siteConfig.emails.hello,
    detail: "Breed questions, photo updates, flight nanny coordination.",
    response: "Within two business days",
  },
];

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const viewer = await getViewer();

  return (
    <>
      <PageIntro
        path="/contact"
        tone="storm"
        eyebrow="Contact"
        breadcrumb="Home"
        title="Write to us"
        lead="Three addresses, one inbox each, and a person at the other end. Nothing is answered by a bot, and nothing is ever arranged through a social media DM."
        aside={
          <dl className="grid gap-3 border border-ivory/20 bg-ivory/5 p-6 text-[0.875rem]">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Based in</dt>
              <dd className="text-ivory">{siteConfig.location.display}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Pickup</dt>
              <dd className="text-ivory">By appointment</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-ivory/60">Travel</dt>
              <dd className="text-ivory">In-cabin only</dd>
            </div>
          </dl>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <div className="mb-6">
              <p className="eyebrow">Enquiry</p>
              <h2 className="mt-3 text-[clamp(1.5rem,3vw,2rem)] leading-tight text-espresso">
                Ask anything.
              </h2>
              <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-espresso-muted">
                If you are asking about travel, tell us whether you are leaning toward pickup or a
                flight nanny — it is optional, but it saves a round of email.
              </p>
            </div>
            <AuthGate
              viewer={viewer ? { email: viewer.email, emailConfirmed: viewer.emailConfirmed } : null}
              next="/contact"
              title="Sign in to write to us."
              description="Enquiries come from an account with a confirmed email. That one step is why a reply from Velvet Pixie is always a reply from a real person."
            >
              <EnquiryForm />
            </AuthGate>
          </Reveal>

          <Reveal delay={120} className="space-y-8">
            <div className="border border-stone bg-alabaster/50 p-7">
              <h2 className="text-[1.15rem] text-espresso">Where to write</h2>
              <ul className="mt-5 space-y-5">
                {addresses.map((row) => (
                  <li key={row.email}>
                    <span className="block text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted">
                      {row.label}
                    </span>
                    <a
                      href={`mailto:${row.email}`}
                      className="mt-1 block break-all text-[0.9375rem] text-plum hover:text-plum-deep"
                    >
                      {row.email}
                    </a>
                    <p className="mt-1 text-[0.875rem] leading-relaxed text-espresso-muted">
                      {row.detail}
                    </p>
                    <p className="mt-1 text-[0.75rem] uppercase tracking-[0.16em] text-gold-ink">
                      {row.response}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-stone p-7">
              <h2 className="text-[1.15rem] text-espresso">Tampa, Florida</h2>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-espresso-soft">
                The cattery is a private family home, so visits are by appointment once an
                application is in. Pickup happens in Tampa; when travel is needed it is an in-cabin
                flight nanny, never cargo.
              </p>
              <p className="mt-4 border-t border-stone pt-4 text-[0.875rem] leading-relaxed text-espresso-muted">
                We do not publish a street address. Any message quoting one and asking for a deposit
                is not from us.
              </p>
            </div>

            <div className="border border-champagne/60 bg-sand/40 p-7">
              <h2 className="text-[1.15rem] text-espresso">Before you send money</h2>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-espresso-soft">
                Verify any offer with us first. A real message from Velvet Pixie comes from
                @velvetpixiecattery.com, and a payment is only ever requested after a signed
                contract.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <PageCta
        eyebrow="Ready?"
        title="The application is the front door."
        description="Six sections, about five minutes, read by a person. No fee, no payment details, no obligation."
        secondaryHref="/process"
        secondaryLabel="Read the process first"
      />
    </>
  );
}
