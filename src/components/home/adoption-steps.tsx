import { TextLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { adoptionSteps } from "@/lib/content";

export function AdoptionSteps() {
  return (
    <section className="border-y border-stone bg-alabaster/40 py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="How adoption works"
            title={
              <>
                Four steps, <em className="italic text-plum">no surprises</em>.
              </>
            }
            lead="No fee to apply, no pressure to commit, and a clear point at which money enters the conversation — after you have seen the contract, the parents and the kitten."
            action={<TextLink href="/process">Read the full process</TextLink>}
          />
        </Reveal>

        <ol className="relative mt-14 grid gap-px bg-stone md:grid-cols-2 lg:grid-cols-4">
          {adoptionSteps.map((step, index) => (
            <Reveal
              key={step.number}
              as="li"
              delay={index * 90}
              className="group relative flex flex-col bg-ivory p-7 transition-colors duration-500 hover:bg-ivory/60"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/70 font-display text-[0.9375rem] text-plum">
                  {step.number}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-stone" />
              </div>
              <h3 className="mt-5 text-[1.15rem] leading-snug text-espresso">{step.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso-muted">
                {step.summary}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
