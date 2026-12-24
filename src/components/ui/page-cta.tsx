import type { ReactNode } from "react";

import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/lib/site";

type PageCtaProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  note?: ReactNode;
};

export function PageCta({
  eyebrow = "Next step",
  title,
  description,
  primaryHref = siteConfig.cta.primary.href,
  primaryLabel = siteConfig.cta.primary.label,
  secondaryHref,
  secondaryLabel,
  note,
}: PageCtaProps) {
  return (
    <section className="border-t border-stone bg-alabaster">
      <div className="shell py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="mt-4 max-w-xl text-[clamp(1.8rem,3.4vw,2.7rem)] leading-[1.08] text-espresso">
              {title}
            </h2>
            {description ? (
              <p className="mt-5 max-w-lg text-[1rem] leading-relaxed text-espresso-muted">
                {description}
              </p>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
            {secondaryHref && secondaryLabel ? (
              <ButtonLink href={secondaryHref} variant="outline">
                {secondaryLabel}
              </ButtonLink>
            ) : null}
          </div>
        </div>
        {note ? (
          <p className="mt-8 border-t border-stone pt-6 text-[0.8125rem] uppercase tracking-[0.16em] text-espresso-muted">
            {note}
          </p>
        ) : null}
      </div>
    </section>
  );
}
