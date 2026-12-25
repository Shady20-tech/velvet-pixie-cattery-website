import type { Metadata } from "next";

import { PageIntro } from "@/components/ui/page-intro";
import { InertForm } from "@/components/forms/inert-form";
import { StatusPill } from "@/components/kittens/status-pill";
import { breedLabels, formatDate, getKitten, litterParents } from "@/data";
import { Reveal } from "@/components/ui/reveal";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Kitten Application",
  description:
    "Apply for a Velvet Pixie Devon Rex or Sphynx kitten. No application fee, a personal reply, and a written contract before any reservation is discussed.",
  path: "/apply",
});

const inputClass =
  "w-full border border-stone bg-ivory px-4 py-3 text-[0.9375rem] text-espresso transition-colors placeholder:text-espresso-muted focus:border-plum focus:outline-none";
const labelClass = "mb-2 block text-[0.8125rem] uppercase tracking-[0.2em] text-espresso-muted";
const readOnlyClass = (readOnly: boolean) =>
  `${inputClass} ${readOnly ? "cursor-not-allowed bg-alabaster/70 text-espresso-muted" : ""}`;

const readiness = [
  "An indoor-only home",
  "Time for a people-focused cat",
  "A vet you already trust (or a plan to find one)",
  "Agreement to spay or neuter at six months",
];

const nextSteps = [
  "We read your application personally — usually within three business days.",
  "If it is a fit, we will reach out to you with more information and details on available kittens and litters.",
  "You receive the contract and health guarantee to review before any reservation.",
];

type PageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function ApplyPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const raw = Array.isArray(params.kitten) ? params.kitten[0] : params.kitten;
  const selection = raw ? getKitten(raw) : undefined;
  const parents = selection ? litterParents(selection.litter) : null;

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
              Applications are reviewed weekly. If you have not heard from us, check your spam
              folder before emailing.
            </p>
          </div>
        }
      />

      <section className="py-16 sm:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <Reveal>
            <InertForm className="border border-stone bg-ivory p-7 sm:p-9">
              {selection ? (
                <div className="mb-8 border border-champagne/60 bg-sand/40 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[0.75rem] uppercase tracking-[0.2em] text-gold-ink">
                      Applying for
                    </p>
                    <StatusPill status={selection.kitten.status} />
                  </div>
                  <p className="mt-2 font-display text-[1.5rem] leading-tight text-espresso">
                    {selection.kitten.name}
                  </p>
                  <p className="mt-1 text-[0.9375rem] text-espresso-muted">
                    {breedLabels[selection.litter.breed]} · {selection.litter.name} · born{" "}
                    {formatDate(selection.litter.born)}
                  </p>
                  {parents ? (
                    <p className="mt-1 text-[0.875rem] text-espresso-muted">
                      Parents: {parents.sire.callName} × {parents.dam.callName}
                    </p>
                  ) : null}
                  {selection.kitten.status !== "available" ? (
                    <p className="mt-3 text-[0.875rem] leading-relaxed text-espresso-soft">
                      This kitten is not open for a new reservation. Submit the application anyway and
                      we will consider you for the next litter from the same pairing.
                    </p>
                  ) : null}
                  <input type="hidden" name="kittenSlug" value={selection.kitten.slug} />
                </div>
              ) : null}

              <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-stone pb-5">
                <h2 className="text-[1.5rem] text-espresso">Tell us about your home</h2>
                <span className="text-[0.8125rem] uppercase tracking-[0.2em] text-espresso-muted">
                  * required
                </span>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="full-name">
                    Full name *
                  </label>
                  <input
                    id="full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    className={inputClass}
                    placeholder="First and last name"
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="email">
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className={inputClass}
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="phone">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className={inputClass}
                    placeholder="Optional — used for the video call"
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="location">
                    City &amp; state *
                  </label>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    autoComplete="address-level2"
                    required
                    className={inputClass}
                    placeholder="Where the kitten will live"
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="breed">
                    Breed preference
                  </label>
                  <select id="breed" name="breed" className={inputClass} defaultValue="either">
                    <option value="devon-rex">Devon Rex</option>
                    <option value="sphynx">Sphynx</option>
                    <option value="either">Either breed</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="timeline">
                    Timeline
                  </label>
                  <select id="timeline" name="timeline" className={inputClass} defaultValue="3-6">
                    <option value="now">Ready now</option>
                    <option value="3-6">3–6 months</option>
                    <option value="6-12">6–12 months</option>
                    <option value="exploring">Exploring / researching</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="household">
                    Household
                  </label>
                  <select id="household" name="household" className={inputClass} defaultValue="adults">
                    <option value="adults">Adults only</option>
                    <option value="children">Adults with children</option>
                    <option value="pets">Adults, children and other pets</option>
                    <option value="single">Single-adult home</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="referral">
                    How did you find us?
                  </label>
                  <input
                    id="referral"
                    name="referral"
                    type="text"
                    className={inputClass}
                    placeholder="Referral, Instagram, search…"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="experience">
                    Your experience with cats or the breed
                  </label>
                  <textarea
                    id="experience"
                    name="experience"
                    rows={3}
                    className={inputClass}
                    placeholder="Current pets, past cats, breed research…"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="kitten-interest">
                    Kitten or litter you are applying for
                  </label>
                  <input
                    id="kitten-interest"
                    name="kittenInterest"
                    type="text"
                    readOnly={Boolean(selection)}
                    defaultValue={selection ? `${selection.kitten.name} · ${selection.litter.name}` : ""}
                    className={readOnlyClass(Boolean(selection))}
                    placeholder="Name the kitten or litter, or say that you are joining the waitlist"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="message">
                    What are you hoping for?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className={inputClass}
                    placeholder="Colour, sex, temperament, timing — anything that helps us match you well."
                  />
                </div>
              </div>

              <label className="mt-7 flex items-start gap-3 text-[0.9375rem] leading-relaxed text-espresso-muted">
                <input
                  type="checkbox"
                  name="acknowledgement"
                  required
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#5c3d4e]"
                />
                <span>
                  I understand this is an application, not a purchase, and that no payment is
                  requested before a signed contract, a health guarantee and a live video call.
                </span>
              </label>

              <div className="mt-8 flex flex-col gap-4 border-t border-stone pt-6 sm:flex-row sm:items-center">
                <a
                  href={`mailto:${siteConfig.emails.adoptions}?subject=Kitten%20application`}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[2px] bg-plum px-7 py-3.5 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-plum-deep"
                >
                  Email your application →
                </a>
                <p className="text-[0.8125rem] leading-relaxed text-espresso-muted">
                  Every application is read and answered personally, usually within three business
                  days.
                </p>
              </div>
            </InertForm>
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
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-champagne"
                    />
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
                  <a
                    href={`mailto:${siteConfig.emails.adoptions}`}
                    className="break-all text-plum hover:text-plum-deep"
                  >
                    {siteConfig.emails.adoptions}
                  </a>
                </li>
                <li>
                  <span className="block text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted">
                    Health &amp; records
                  </span>
                  <a
                    href={`mailto:${siteConfig.emails.health}`}
                    className="break-all text-plum hover:text-plum-deep"
                  >
                    {siteConfig.emails.health}
                  </a>
                </li>
                <li>
                  <span className="block text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted">
                    General
                  </span>
                  <a
                    href={`mailto:${siteConfig.emails.hello}`}
                    className="break-all text-plum hover:text-plum-deep"
                  >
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
