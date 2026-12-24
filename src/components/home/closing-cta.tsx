import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site";

export function ClosingCta() {
  return (
    <section className="relative overflow-hidden border-t border-champagne-light/30 bg-[linear-gradient(155deg,#3a2632_0%,#452e3a_50%,#5a3346_100%)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(220,192,154,0.22),transparent_65%)]"
      />
      <div className="shell relative py-20 text-center sm:py-24 lg:py-28">
        <Reveal>
          <p className="eyebrow text-champagne-light">Next step</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.03] text-ivory">
            Start with an application,
            <br className="hidden sm:block" /> not a payment.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[1rem] leading-relaxed text-ivory/80">
            Tell us about your home and what you are hoping for. We reply to every application
            personally — usually within three business days.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/apply" variant="gold">
              Apply for a Kitten
            </ButtonLink>
            <ButtonLink href="/kittens" variant="outline" tone="inverse">
              Join the waitlist
            </ButtonLink>
          </div>
          <p className="mt-8 text-[0.8125rem] uppercase tracking-[0.18em] text-ivory/70">
            Or write to{" "}
            <a
              href={`mailto:${siteConfig.emails.adoptions}`}
              className="link-underline text-champagne-light hover:text-ivory"
            >
              {siteConfig.emails.adoptions}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
