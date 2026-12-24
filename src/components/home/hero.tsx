import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/lib/site";

const heroPhoto = siteConfig.media.heroBreederPhoto;

const assurances = [
  "HCM & DNA-tested parents",
  "Raised underfoot, never caged",
  "Written contract & health guarantee",
  "Lifetime breeder support",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-rose/40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(152deg,#f7e8e6_0%,#faf8f5_44%,#f4e9d8_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_88%_-10%,rgba(198,167,122,0.3),transparent_55%),radial-gradient(80%_70%_at_-5%_15%,rgba(92,61,78,0.12),transparent_62%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#8a4a56,#c6a77a_50%,#4d6350)]" />
      <div className="shell relative grid gap-16 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:pb-24">
        <div className="animate-fade-up">
          <p className="eyebrow flex items-center gap-3">
            <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-champagne" />
            TICA &amp; CFA registered · {siteConfig.location.country}
          </p>

          <h1 className="mt-6 text-[clamp(2.35rem,5.4vw,4.1rem)] leading-[1.02] text-espresso">
            Ethically Raised Devon Rex &amp; Sphynx
            <span className="font-display italic text-plum"> Companions</span>
          </h1>

          <p className="mt-7 max-w-xl text-[1rem] leading-relaxed text-espresso-muted">
            Health-tested, home-raised kittens from a small registered cattery in the United States.
            Every parent is cardiac-scanned and DNA-panelled, every adoption is agreed in writing, and
            every family gets a breeder who answers the email five years later.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/kittens">View Available Kittens</ButtonLink>
            <ButtonLink href="/apply" variant="outline">
              Apply for Our Waitlist
            </ButtonLink>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-stone pt-7">
            <span className="flex items-center gap-2.5">
              <Image
                src="/brand/tica-badge.jpg"
                alt="TICA show ribbon"
                width={384}
                height={250}
                className="h-9 w-9 rounded-full border border-stone object-cover"
              />
              <span className="flex flex-col">
                <span className="text-[0.8125rem] uppercase tracking-[0.18em] text-espresso">
                  TICA Registered
                </span>
                <span className="text-[0.8125rem] tracking-[0.06em] text-espresso-muted">
                  Reg # {siteConfig.registrations.tica}
                </span>
              </span>
            </span>
            <span className="flex items-center gap-2.5">
              <Image
                src="/brand/cfa-badge.jpg"
                alt="CFA show ribbon"
                width={385}
                height={250}
                className="h-9 w-9 rounded-full border border-stone object-cover"
              />
              <span className="flex flex-col">
                <span className="text-[0.8125rem] uppercase tracking-[0.18em] text-espresso">
                  CFA Registered
                </span>
                <span className="text-[0.8125rem] tracking-[0.06em] text-espresso-muted">
                  Reg # {siteConfig.registrations.cfa}
                </span>
              </span>
            </span>
          </div>

          <ul className="mt-8 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {assurances.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[0.9375rem] text-espresso-soft">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  className="h-2.5 w-2.5 shrink-0 text-gold-ink"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M1.5 6.5 4.5 9.5 10.5 2.5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <figure className="relative animate-fade-in lg:pl-4">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 -top-5 right-5 border border-stone-deep/60"
            />
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              width={heroPhoto.width}
              height={heroPhoto.height}
              priority
              sizes="(min-width: 1024px) 44vw, 92vw"
              className="relative h-auto w-full border border-stone object-cover"
            />
          </div>
          <figcaption className="mt-6 flex items-start gap-2 border-t border-stone pt-5 text-[0.8125rem] uppercase leading-relaxed tracking-[0.16em] text-espresso-muted">
            <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-champagne" />
            {heroPhoto.placeholder
              ? "Real breeder photo slot — our own cats, never stock imagery"
              : "Our breeder at home with three of her own cats — never stock imagery"}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
