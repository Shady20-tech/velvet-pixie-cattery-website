import { ButtonLink } from "@/components/ui/button-link";
import { Ornament } from "@/components/ui/ornament";
import { Reveal } from "@/components/ui/reveal";
import { healthGuaranteePoints } from "@/lib/content";

export function HealthBand() {
  return (
    <section className="relative overflow-hidden bg-plum-deep text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_15%_0%,rgba(198,167,122,0.22),transparent_60%),radial-gradient(70%_70%_at_100%_100%,rgba(92,61,78,0.9),transparent_65%)]"
      />
      <div className="shell relative grid gap-14 py-20 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-28">
        <Reveal>
          <p className="eyebrow text-champagne">Health &amp; guarantee</p>
          <h2 className="mt-5 text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] text-ivory">
            A guarantee you can read <em className="italic text-champagne-soft">before</em> you pay.
          </h2>
          <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-ivory/70">
            Health claims are easy to make and hard to verify. Ours are written into the adoption
            contract, supported by veterinary records, and explained in plain language.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/process#health-guarantee" variant="quiet">
              Read the health guarantee
            </ButtonLink>
            <ButtonLink href="/faq" variant="quiet">
              Common questions
            </ButtonLink>
          </div>
        </Reveal>

        <div className="grid gap-px bg-ivory/10 sm:grid-cols-2">
          {healthGuaranteePoints.slice(0, 4).map((point, index) => (
            <Reveal
              key={point.title}
              delay={index * 90}
              className="bg-plum-deep/40 p-6 backdrop-blur-[1px] sm:p-7"
            >
              <Ornament className="mb-5 text-champagne/50" />
              <h3 className="text-[1.1rem] leading-snug text-ivory">{point.title}</h3>
              <p className="mt-2.5 text-[0.85rem] leading-relaxed text-ivory/70">{point.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
