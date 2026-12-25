import Link from "next/link";

import { MediaFrame } from "@/components/ui/media-frame";
import { ageFrom, breedLabels, formatDate, roleLabels, type Cat } from "@/data";

type ParentCardProps = {
  cat: Cat;
  index?: number;
};

export function ParentCard({ cat }: ParentCardProps) {
  const hcm = cat.health.find((test) => test.key === "hcm-echo");

  return (
    <article className="group flex h-full flex-col border border-stone bg-ivory transition-colors duration-500 hover:border-champagne">
      <MediaFrame
        label={`${cat.callName} · ${breedLabels[cat.breed]}`}
        aspect="portrait"
        tone={cat.breed === "sphynx" ? "champagne" : "plum"}
        showNote={false}
      />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[0.75rem] uppercase tracking-[0.22em] text-gold-ink">
            {roleLabels[cat.role]}
          </span>
          <span className="text-[0.75rem] uppercase tracking-[0.16em] text-espresso-muted">
            {breedLabels[cat.breed]}
          </span>
        </div>

        <h3 className="mt-3 text-[1.5rem] leading-tight text-espresso">
          <Link href={`/kings-and-queens/${cat.slug}`} className="link-underline">
            {cat.callName}
          </Link>
        </h3>
        <p className="mt-1 text-[0.9375rem] italic text-espresso-muted">{cat.registeredName}</p>

        <dl className="mt-5 grid gap-2 border-t border-stone pt-4 text-[0.875rem]">
          <div className="flex justify-between gap-3">
            <dt className="text-espresso-muted">Born</dt>
            <dd className="text-espresso-soft">{formatDate(cat.born)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-espresso-muted">Colour</dt>
            <dd className="text-espresso-soft">
              {cat.colour} {cat.pattern.toLowerCase()}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-espresso-muted">Age</dt>
            <dd className="text-espresso-soft">{ageFrom(cat.born)}</dd>
          </div>
        </dl>

        {hcm ? (
          <p className="mt-4 flex items-start gap-2 border-t border-stone pt-4 text-[0.8125rem] leading-relaxed text-espresso-muted">
            <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-sage-ink" />
            <span>
              <span className="text-espresso-soft">HCM echo clear</span> · {formatDate(hcm.date)}
            </span>
          </p>
        ) : null}

        <Link
          href={`/kings-and-queens/${cat.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-[0.8125rem] uppercase tracking-[0.18em] text-plum transition-colors group-hover:text-plum-deep"
        >
          <span className="link-underline">Full profile &amp; records</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>
    </article>
  );
}
