import Link from "next/link";

import { MediaFrame } from "@/components/ui/media-frame";
import { TextLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatDate, breedLabels, roleLabels } from "@/data";
import { getCats } from "@/lib/cms";

export async function ParentsPreview() {
  const featured = (await getCats()).slice(0, 4);

  return (
    <section className="border-y border-mauve-ink/20 bg-mauve py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Kings & Queens"
            title={
              <>
                The cats behind every <em className="italic text-plum">litter</em>.
              </>
            }
            lead="Registered names, colour, cardiac scan dates and DNA panel results are published on every profile — plus the temperament note that matters more than any certificate."
            action={<TextLink href="/kings-and-queens">Meet all our cats</TextLink>}
          />
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((cat, index) => {
            const hcm = cat.health.find((test) => test.key === "hcm-echo");

            return (
              <Reveal key={cat.slug} delay={index * 80}>
                <article className="group flex h-full flex-col border border-stone bg-ivory transition-colors duration-500 hover:bg-alabaster/40">
                  <MediaFrame
                    label={`${cat.callName} · ${breedLabels[cat.breed]}`}
                    aspect="portrait"
                    tone={cat.breed === "sphynx" ? "champagne" : "plum"}
                    className="[&>div]:border-0"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[0.8125rem] uppercase tracking-[0.22em] text-gold-ink">
                      {roleLabels[cat.role]} · {breedLabels[cat.breed]}
                    </span>
                    <h3 className="mt-2 text-[1.15rem] leading-snug text-espresso">
                      <Link href={`/kings-and-queens/${cat.slug}`} className="link-underline">
                        {cat.callName}
                      </Link>
                    </h3>
                    <p className="mt-1 text-[0.875rem] italic text-espresso-muted">
                      {cat.registeredName}
                    </p>
                    {hcm ? (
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
                        HCM clear · {formatDate(hcm.date)}
                      </p>
                    ) : null}
                    <p className="mt-3 border-t border-stone pt-3 text-[0.8125rem] leading-relaxed text-espresso-muted">
                      {cat.colour} {cat.pattern.toLowerCase()} · born {formatDate(cat.born)}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
