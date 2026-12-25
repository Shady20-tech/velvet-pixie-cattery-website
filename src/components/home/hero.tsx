import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { publishedValue, siteConfig } from "@/lib/site";

const heroPhoto = siteConfig.media.heroBreederPhoto;
const ticaRegistration = publishedValue(siteConfig.registrations.tica);
const cfaRegistration = publishedValue(siteConfig.registrations.cfa);

const assurances = [
  "HCM & DNA-tested parents",
  "Raised underfoot, never caged",
  "Written contract & health guarantee",
  "Lifetime breeder support",
];

const registries = [
  { name: "TICA", badge: "/brand/tica-badge.jpg", registration: ticaRegistration },
  { name: "CFA", badge: "/brand/cfa-badge.jpg", registration: cfaRegistration },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(155deg,#3a2632_0%,#452e3a_46%,#5a3346_100%)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_85%_at_85%_-5%,rgba(198,167,122,0.28),transparent_58%),radial-gradient(75%_70%_at_0%_100%,rgba(68,81,58,0.35),transparent_62%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-champagne-light" />

      <div className="shell relative grid gap-16 pb-16 pt-14 sm:pt-18 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:pb-24">
        <div className="animate-fade-up">
          <p className="eyebrow flex items-center gap-3 text-champagne-light">
            <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-champagne-light" />
            TICA &amp; CFA registered · {siteConfig.location.country}
          </p>

          <h1 className="mt-6 text-[clamp(2.35rem,5.4vw,4.1rem)] leading-[1.02] text-ivory">
            Ethically Raised Devon Rex &amp; Sphynx
            <span className="font-display italic text-champagne-light"> Companions</span>
          </h1>

          <p className="mt-7 max-w-xl text-[1rem] leading-relaxed text-ivory/80">
            Health-tested, home-raised kittens from a small registered cattery in the United States.
            Every parent is cardiac-scanned and DNA-panelled, every adoption is agreed in writing, and
            every family gets a breeder who answers the email five years later.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/kittens" variant="gold">
              View Available Kittens
            </ButtonLink>
            <ButtonLink href="/apply" variant="outline" tone="inverse">
              Apply for Our Waitlist
            </ButtonLink>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-ivory/15 pt-7">
            {registries.map((registry) => (
              <span key={registry.name} className="flex items-center gap-2.5">
                <Image
                  src={registry.badge}
                  alt={`${registry.name} show ribbon`}
                  width={384}
                  height={250}
                  sizes="36px"
                  // Above the fold on every breakpoint: never lazy.
                  loading="eager"
                  className="h-9 w-9 rounded-full border border-champagne-light/50 object-cover"
                />
                <span className="flex flex-col">
                  <span className="text-[0.8125rem] uppercase tracking-[0.18em] text-ivory">
                    {registry.name} Registered
                  </span>
                  {registry.registration ? (
                    <span className="text-[0.8125rem] tracking-[0.06em] text-ivory/70">
                      Reg # {registry.registration}
                    </span>
                  ) : null}
                </span>
              </span>
            ))}
          </div>

          <ul className="mt-8 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {assurances.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[0.9375rem] text-ivory/80">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  className="h-2.5 w-2.5 shrink-0 text-champagne-light"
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
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -left-5 -top-5 right-5 border border-champagne-light/30"
          />
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            width={heroPhoto.width}
            height={heroPhoto.height}
            priority
            sizes="(min-width: 1024px) 44vw, 92vw"
            className="relative h-auto w-full border border-champagne-light/40 object-cover shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)]"
          />
        </figure>
      </div>
    </section>
  );
}
