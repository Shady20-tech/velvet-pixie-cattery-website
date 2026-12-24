import { TextLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonialSlots } from "@/lib/content";

export function TestimonialsPreview() {
  return (
    <section className="border-y border-sage-ink/20 bg-sage/40 py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Adopter stories"
            title={
              <>
                Reviews we can <em className="italic text-plum">prove</em>.
              </>
            }
            lead="Every review is tied to a completed adoption and published exactly as written. Until a family has their kitten home, the slot stays empty — we would rather show a placeholder than a manufactured quote."
            action={<TextLink href="/reviews">Read our review policy</TextLink>}
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonialSlots.map((slot, index) => (
            <Reveal key={slot.id} delay={index * 90}>
              <article className="flex h-full flex-col border border-stone bg-alabaster/30">
                <div className="relative aspect-[4/3] border-b border-stone bg-gradient-to-br from-plum/10 via-ivory to-champagne/20">
                  <span className="absolute left-4 top-4 text-[0.8125rem] uppercase tracking-[0.22em] text-espresso-muted">
                    {slot.format === "video" ? "Video slot" : "Photo slot"}
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center">
                    {slot.format === "video" ? (
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-plum/30 bg-ivory/80">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 16 16"
                          className="h-4 w-4 translate-x-[1px] text-plum"
                          fill="currentColor"
                        >
                          <path d="M4 2.8v10.4L13 8z" />
                        </svg>
                      </span>
                    ) : (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-9 w-9 text-plum/45"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                      >
                        <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" />
                        <circle cx="8.5" cy="9.5" r="1.6" />
                        <path d="M3 17l5.5-5.5L13 16l3-3 5 4.5" />
                      </svg>
                    )}
                  </span>
                  <span className="absolute bottom-4 left-4 right-4 text-[0.8125rem] uppercase tracking-[0.2em] text-espresso-muted">
                    Photography reserved
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[0.8125rem] uppercase tracking-[0.2em] text-gold-ink">
                      {slot.household}
                    </span>
                    <span className="text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted">
                      {slot.breed}
                    </span>
                  </div>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-espresso-muted">
                    {slot.note}
                  </p>
                  <p className="mt-auto pt-5 text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted">
                    Verified adoption · publishing in Phase 4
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
