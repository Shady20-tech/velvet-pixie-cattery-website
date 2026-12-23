import { RegistryBadge } from "@/components/ui/ornament";
import { siteConfig } from "@/lib/site";

const claims = [
  "Health-tested parents",
  "Raised underfoot",
  "Contract & guarantee in writing",
  "Flight nanny or in-person pickup",
];

export function TrustStrip() {
  return (
    <section aria-label="Credentials" className="border-y border-stone bg-alabaster/60">
      <div className="shell flex flex-col gap-6 py-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex shrink-0 flex-wrap gap-3">
          <RegistryBadge registry="TICA" registration={siteConfig.registrations.tica} />
          <RegistryBadge registry="CFA" registration={siteConfig.registrations.cfa} />
        </div>
        <ul className="grid min-w-0 grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
          {claims.map((claim) => (
            <li
              key={claim}
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-espresso-muted"
            >
              <span aria-hidden="true" className="h-1 w-1 shrink-0 rotate-45 bg-champagne" />
              {claim}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
