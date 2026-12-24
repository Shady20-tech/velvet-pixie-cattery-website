import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { catteryPrinciples } from "@/lib/content";

export function CatteryIntro() {
  return (
    <section className="border-b border-stone/70 bg-sand/50 py-20 sm:py-24 lg:py-28">
      <div className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="The cattery"
            title={
              <>
                A registered cattery that behaves like a <em className="italic text-plum">home</em>.
              </>
            }
            lead="We are deliberately small. One litter at a time, raised in the middle of family life, so every kitten leaves us already used to people, noise and being handled."
          />
          <div className="mt-8 space-y-4 border-l border-champagne/60 pl-5 text-[1rem] leading-relaxed text-espresso-muted">
            <p>
              Breeding is a responsibility before it is anything else. Our cats are screened, our
              contracts are specific, and our adopters are chosen rather than processed.
            </p>
            <p>
              If you are looking for the cheapest kitten on the internet, we are the wrong cattery.
              If you want to know exactly where your cat came from, we are the right one.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-px bg-stone sm:grid-cols-2">
          {catteryPrinciples.map((principle, index) => (
            <Reveal
              key={principle.title}
              delay={index * 90}
              className="group bg-ivory p-7 transition-colors duration-500 hover:bg-alabaster/70 sm:p-8"
            >
              <span className="font-display text-[0.8125rem] tracking-[0.3em] text-gold-ink">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-[1.35rem] leading-snug text-espresso">{principle.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso-muted">
                {principle.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
