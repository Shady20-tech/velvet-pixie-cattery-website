import type { Metadata } from "next";

import { PageIntro } from "@/components/ui/page-intro";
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

const readiness = [
  "An indoor-only home",
  "Time for a people-focused cat",
  "A vet you already trust (or a plan to find one)",
  "Agreement to spay or neuter at six months",
];

const nextSteps = [
  "We read your application personally — usually within three business days.",
  "If it is a fit, we schedule a video call to meet the cattery and the litter.",
  "You receive the contract and health guarantee to review before any reservation.",
];

export default function ApplyPage() {
  return (
    <>
      <PageIntro
        path="/apply"
        tone="plum"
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
            <div
              role="status"
              className="mb-8 flex items-start gap-3 border border-champagne/50 bg-alabaster/60 p-5"
            >
              <span aria-hidden="true" className="mt-1 text-[0.8125rem] text-plum">
                ◆
              </span>
              <p className="text-[0.9375rem] leading-relaxed text-espresso-muted">
                <span className="uppercase tracking-[0.16em] text-espresso">Preview only:</span>{" "}
                this form is wired to Supabase and Resend in Phase 4. Until then, please email{" "}
                <a
                  href={`mailto:${siteConfig.emails.adoptions}`}
                  className="link-underline text-plum"
                >
                  {siteConfig.emails.adoptions}
                </a>{" "}
                with the same details and we will reply personally.
              </p>
            </div>

            <form className="border border-stone bg-ivory p-7 sm:p-9">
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

              <div className="mt-8 flex flex-col gap-3 border-t border-stone pt-6 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled
                  aria-describedby="submit-note"
                  className="inline-flex cursor-not-allowed items-center justify-center rounded-[2px] bg-plum/40 px-7 py-3.5 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ivory"
                >
                  Submit application
                </button>
                <a
                  href={`mailto:${siteConfig.emails.adoptions}?subject=Kitten%20application`}
                  className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-espresso/25 px-7 py-3.5 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
                >
                  Email us instead →
                </a>
                <p id="submit-note" className="text-[0.8125rem] leading-relaxed text-espresso-muted">
                  Online submissions open in Phase 4.
                </p>
              </div>
            </form>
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
