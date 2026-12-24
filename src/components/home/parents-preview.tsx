import { TextLink } from "@/components/ui/button-link";
import { MediaFrame } from "@/components/ui/media-frame";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { parentsPreview } from "@/lib/content";

export function ParentsPreview() {
  return (
    <section className="border-y border-mauve-ink/20 bg-mauve/40 py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Kings & Queens"
            title={
              <>
                The cats behind every <em className="italic text-plum">litter</em>.
              </>
            }
            lead="Registered names, colour codes, cardiac scan dates and DNA panel results are published on each profile. If a record is not verified yet, it is labelled rather than guessed."
            action={<TextLink href="/kings-and-queens">Meet all our cats</TextLink>}
          />
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {parentsPreview.map((parent, index) => (
            <Reveal key={`${parent.breed}-${parent.role}`} delay={index * 80}>
              <article className="group flex h-full flex-col border border-stone bg-ivory transition-colors duration-500 hover:bg-alabaster/40">
                <MediaFrame
                  label={`${parent.breed} ${parent.role}`}
                  aspect="portrait"
                  tone={index % 2 === 0 ? "plum" : "champagne"}
                  className="[&>div]:border-0"
                />
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[0.8125rem] uppercase tracking-[0.22em] text-gold-ink">
                    {parent.breed} · {parent.role}
                  </span>
                  <h3 className="mt-2 text-[1.15rem] leading-snug text-espresso">
                    {parent.registeredName}
                  </h3>
                  <p className="mt-3 inline-flex w-fit items-center gap-1.5 border border-champagne/60 bg-champagne/10 px-2.5 py-1 text-[0.8125rem] uppercase tracking-[0.14em] text-espresso-soft">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="h-3 w-3 text-plum"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                    >
                      <path d="M1.5 8h3l1.6-3.6L8.2 12l1.7-4.6 1.1 2.1h3.5" />
                    </svg>
                    HCM scan · {parent.hcm}
                  </p>
                  <p className="mt-3 border-t border-stone pt-3 text-[0.8125rem] leading-relaxed text-espresso-muted">
                    {parent.panel}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
