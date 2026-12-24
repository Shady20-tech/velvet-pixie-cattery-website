import { ButtonLink } from "@/components/ui/button-link";
import { DocumentPreview } from "@/components/ui/document-preview";
import { siteConfig } from "@/lib/site";

const checks = [
  "Cardiac ultrasound",
  "Breed DNA panels",
  "FeLV / FIV negative",
  "Annual re-scan",
];

export function HealthBanner() {
  return (
    <section
      aria-labelledby="health-banner-title"
      className="relative overflow-hidden bg-moss text-ivory"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_120%_at_85%_10%,rgba(198,167,122,0.22),transparent_60%),radial-gradient(70%_90%_at_0%_100%,rgba(30,27,24,0.35),transparent_65%)]"
      />
      <div className="shell relative grid gap-9 py-12 sm:py-14 lg:grid-cols-[1.4fr_auto] lg:items-center lg:gap-16">
        <div>
          <p className="eyebrow text-champagne-light">Health testing</p>
          <h2
            id="health-banner-title"
            className="mt-3 max-w-2xl text-[clamp(1.55rem,3.2vw,2.45rem)] leading-[1.12] text-ivory"
          >
            100% HCM Echocardiogram &amp; DNA Health-Tested Parents
          </h2>
          <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-ivory/85">
            Every breeding cat is scanned by a cardiologist and DNA-panelled before pairing, then
            re-screened annually. Before you apply, read exactly what one of our reports contains.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {checks.map((check) => (
              <li
                key={check}
                className="border border-ivory/25 px-3 py-1.5 text-[0.8125rem] uppercase tracking-[0.14em] text-ivory/85"
              >
                {check}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
          <DocumentPreview
            href="/documents/sample-health-report.pdf"
            title="Sample health screening report"
            tone="dark"
            note={`Sample document — a layout example, not a veterinary record. Real reports for a specific cat are sent as a PDF from ${siteConfig.emails.health}.`}
          >
            View sample health report
          </DocumentPreview>
          <ButtonLink href="/process#health-guarantee" variant="outline" tone="inverse">
            Our health guarantee
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
