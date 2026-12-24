import { TextLink } from "@/components/ui/button-link";
import { siteConfig } from "@/lib/site";

const rules = [
  `We only email from @${siteConfig.domain}. Any other domain is not us.`,
  "We never ask for crypto, gift cards, Zelle to a personal name, or a wire to an individual.",
  "We never message first on social media asking for a deposit.",
  "Every payment is documented in a signed contract, with a receipt.",
];

export function ScamCallout() {
  return (
    <section id="scam-protection" aria-labelledby="scam-title" className="bg-ivory pb-20 sm:pb-24">
      <div className="shell">
        <div className="grid gap-8 border border-champagne/60 bg-alabaster/60 p-8 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14">
          <div>
            <p className="eyebrow text-plum">Before you pay anyone</p>
            <h2
              id="scam-title"
              className="mt-4 text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.12] text-espresso"
            >
              One domain. One inbox. <em className="italic text-plum">No exceptions.</em>
            </h2>
            <p className="mt-4 text-[1rem] leading-relaxed text-espresso-muted">
              Cat scams copy real catteries, steal their photos and rush you into a deposit. Slow is
              safe. If anything feels off, stop and verify with us directly before sending money.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={`mailto:${siteConfig.emails.hello}`}
                className="text-[0.8125rem] uppercase tracking-[0.16em] text-plum underline decoration-champagne decoration-1 underline-offset-4 transition-colors hover:text-plum-deep"
              >
                {siteConfig.emails.hello}
              </a>
              <TextLink href="/faq">How to verify us</TextLink>
            </div>
          </div>

          <ul className="grid gap-3">
            {rules.map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-3 border border-stone bg-ivory px-4 py-3 text-[0.9375rem] leading-relaxed text-espresso-soft"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-plum"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <path d="M3 8.5 6 11.5l7-7" />
                </svg>
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
