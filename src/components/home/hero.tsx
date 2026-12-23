import { ButtonLink } from "@/components/ui/button-link";
import { MediaFrame } from "@/components/ui/media-frame";
import { siteConfig } from "@/lib/site";

const assurances = [
  "TICA & CFA registered",
  "HCM-screened parents",
  "Raised underfoot, never caged",
  "Lifetime breeder support",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_85%_-10%,rgba(198,167,122,0.16),transparent_55%),radial-gradient(90%_70%_at_0%_10%,rgba(92,61,78,0.07),transparent_60%)]"
      />
      <div className="shell relative grid gap-16 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20 lg:pb-28">
        <div className="animate-fade-up">
          <p className="eyebrow flex items-center gap-3">
            <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-champagne" />
            Devon Rex &amp; Sphynx · {siteConfig.location.country}
          </p>

          <h1 className="mt-6 text-[clamp(2.5rem,6.2vw,4.6rem)] leading-[0.98] text-espresso">
            Velvet-soft kittens,
            <br />
            raised with
            <span className="font-display italic text-plum"> uncommon care</span>.
          </h1>

          <p className="mt-7 max-w-lg text-[1.02rem] leading-relaxed text-espresso-muted">
            Velvet Pixie is a small, registered cattery raising Devon Rex and Sphynx kittens in our
            family home. Health-tested parents, an honest contract, and a breeder who answers the
            email five years later.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href={siteConfig.cta.primary.href}>{siteConfig.cta.primary.label}</ButtonLink>
            <ButtonLink href="/kings-and-queens" variant="outline">
              Meet the Kings &amp; Queens
            </ButtonLink>
          </div>

          <ul className="mt-11 grid gap-x-8 gap-y-3 border-t border-stone pt-7 sm:grid-cols-2">
            {assurances.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[12.5px] text-espresso-soft">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  className="h-2.5 w-2.5 shrink-0 text-champagne"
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

        <div className="relative animate-fade-in lg:pl-6">
          <div className="relative ml-auto w-[86%]">
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 -top-5 right-5 border border-stone-deep/60"
            />
            <MediaFrame label="Portrait reserved" aspect="portrait" tone="plum" showNote={false} />
          </div>
          <div className="absolute -bottom-10 left-0 w-[40%] border-4 border-ivory bg-ivory shadow-card">
            <MediaFrame label="Detail" aspect="square" tone="champagne" />
          </div>
        </div>
      </div>
    </section>
  );
}
