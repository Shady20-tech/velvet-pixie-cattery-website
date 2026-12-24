import type { ReactNode } from "react";

import { breadcrumbJsonLd } from "@/lib/seo";

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  breadcrumb?: string;
  path?: string;
};

export function PageIntro({ eyebrow, title, lead, aside, breadcrumb, path }: PageIntroProps) {
  return (
    <header className="relative overflow-hidden border-b border-stone bg-alabaster">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(198,167,122,0.22),transparent_65%)]"
      />
      <div className="shell relative py-16 sm:py-20 lg:py-24">
        <p className="eyebrow mb-6">
          {breadcrumb ? (
            <span className="text-espresso-muted">{breadcrumb} / </span>
          ) : null}
          {eyebrow}
        </p>
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
          <div>
            <h1 className="max-w-3xl text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1.02] text-espresso">
              {title}
            </h1>
            {lead ? (
              <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-espresso-muted">
                {lead}
              </p>
            ) : null}
          </div>
          {aside ? <div className="lg:pb-2">{aside}</div> : null}
        </div>
      </div>
      {path ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              breadcrumbJsonLd([
                { name: "Home", path: "/" },
                { name: eyebrow, path },
              ]),
            ),
          }}
        />
      ) : null}
    </header>
  );
}
