import { TextLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/lib/content";

export function ProcessPreview() {
  return (
    <section className="border-y border-stone bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Adoption process"
            title={
              <>
                Five steps, <em className="italic text-plum">no surprises</em>.
              </>
            }
            lead="Everything is agreed in writing before money changes hands: the contract, the health guarantee, the timeline and the pickup plan."
            action={<TextLink href="/process">Read the full process</TextLink>}
          />
        </Reveal>

        <ol className="mt-14 grid gap-px bg-stone md:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <Reveal
              key={step.number}
              as="li"
              delay={index * 80}
              className="group relative flex flex-col bg-ivory p-7 transition-colors duration-500 hover:bg-alabaster/60"
            >
              <span className="font-display text-[2.4rem] leading-none text-champagne/50 transition-colors duration-500 group-hover:text-champagne">
                {step.number}
              </span>
              <h3 className="mt-5 text-[1.2rem] leading-snug text-espresso">{step.title}</h3>
              <p className="mt-3 text-[0.85rem] leading-relaxed text-espresso-muted">
                {step.summary}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
