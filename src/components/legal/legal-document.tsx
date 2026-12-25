import type { ReactNode } from "react";

export type LegalSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
  note?: ReactNode;
};

type LegalDocumentProps = {
  updated: string;
  sections: LegalSection[];
};

export function LegalDocument({ updated, sections }: LegalDocumentProps) {
  return (
    <section className="py-14 sm:py-16">
      <div className="shell grid gap-12 lg:grid-cols-[0.32fr_0.68fr] lg:gap-16">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-gold-ink">On this page</p>
          <ol className="mt-5 space-y-2.5 border-l border-stone pl-4">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="flex gap-2 text-[0.875rem] leading-snug text-espresso-muted transition-colors hover:text-plum"
                >
                  <span aria-hidden="true" className="font-display text-gold-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-stone pt-4 text-[0.8125rem] leading-relaxed text-espresso-muted">
            Last updated {updated}. Written in plain English on purpose — if a clause is unclear,
            ask us before you rely on it.
          </p>
        </nav>

        <div className="max-w-2xl">
          {sections.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="scroll-mt-32 border-b border-stone py-8 first:pt-0"
            >
              <h2 className="text-[clamp(1.35rem,2.4vw,1.75rem)] leading-tight text-espresso">
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-4 text-[0.9375rem] leading-relaxed text-espresso-soft"
                >
                  {paragraph}
                </p>
              ))}
              {section.list ? (
                <ul className="mt-4 grid gap-2.5">
                  {section.list.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[0.9375rem] leading-relaxed text-espresso-soft"
                    >
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-gold-ink" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.note ? (
                <div className="mt-5 border-l-2 border-champagne bg-alabaster/50 px-4 py-3 text-[0.875rem] leading-relaxed text-espresso-muted">
                  {section.note}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
