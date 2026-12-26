import Link from "next/link";

import { KittenCard } from "@/components/kittens/kitten-card";
import { Reveal } from "@/components/ui/reveal";
import {
  breedLabels,
  formatDate,
  type Cat,
  type Litter,
  type Review,
} from "@/data";

function ParentLink({ slug, callName, role }: { slug: string; callName: string; role: string }) {
  return (
    <Link
      href={`/kings-and-queens/${slug}`}
      className="link-underline text-espresso transition-colors hover:text-plum"
    >
      {callName}
      <span className="ml-1.5 text-[0.75rem] uppercase tracking-[0.14em] text-espresso-muted">
        {role}
      </span>
    </Link>
  );
}

type LitterBlockProps = {
  litter: Litter;
  variant: "nursery" | "archive";
  sire?: Cat;
  dam?: Cat;
  reviews?: Review[];
};

export function LitterBlock({ litter, variant, sire, dam, reviews = [] }: LitterBlockProps) {
  const linkedReviews = reviews;

  return (
    <article className="border border-stone bg-ivory">
      <header className="border-b border-stone bg-alabaster/40 px-6 py-6 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <div>
            <p className="text-[0.75rem] uppercase tracking-[0.24em] text-gold-ink">
              {breedLabels[litter.breed]} · {litter.name}
            </p>
            <h3 className="mt-2 text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight text-espresso">
              {sire?.callName ?? "Sire"} <span className="italic text-plum">×</span>{" "}
              {dam?.callName ?? "Dam"}
            </h3>
          </div>
          {litter.goHomeFrom ? (
            <p className="text-[0.8125rem] uppercase tracking-[0.16em] text-espresso-muted">
              {variant === "nursery" ? "Go-home from" : "Went home from"}{" "}
              {formatDate(litter.goHomeFrom)}
            </p>
          ) : null}
        </div>

        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-[0.875rem]">
          <div>
            <dt className="text-[0.6875rem] uppercase tracking-[0.18em] text-espresso-muted">Born</dt>
            <dd className="mt-0.5 text-espresso-soft">{formatDate(litter.born)}</dd>
          </div>
          <div>
            <dt className="text-[0.6875rem] uppercase tracking-[0.18em] text-espresso-muted">
              Parents
            </dt>
            <dd className="mt-0.5 flex flex-wrap items-center gap-x-3">
              {sire ? <ParentLink slug={sire.slug} callName={sire.callName} role="king" /> : "—"}
              <span aria-hidden="true" className="text-champagne">
                ×
              </span>
              {dam ? <ParentLink slug={dam.slug} callName={dam.callName} role="queen" /> : "—"}
            </dd>
          </div>
          <div>
            <dt className="text-[0.6875rem] uppercase tracking-[0.18em] text-espresso-muted">
              Kittens
            </dt>
            <dd className="mt-0.5 text-espresso-soft">
              {litter.kittens.length} · {litter.kittens.filter((k) => k.status === "available").length}{" "}
              available
            </dd>
          </div>
        </dl>

        <p className="mt-5 max-w-2xl text-[0.9375rem] leading-relaxed text-espresso-muted">
          {litter.story}
        </p>

        {litter.photos && litter.photos.length > 0 ? (
          <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {litter.photos.slice(0, 4).map((photo, index) => (
              <li key={`${photo.url}-${index}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- photos live in storage, not the build */}
                <img
                  src={photo.url}
                  alt={photo.alt ?? `${litter.name}, ${breedLabels[litter.breed]}`}
                  className="aspect-[4/3] w-full border border-stone object-cover"
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      <div
        className={`grid gap-px bg-stone sm:grid-cols-2 ${
          litter.kittens.length >= 4
            ? "lg:grid-cols-4"
            : litter.kittens.length === 3
              ? "lg:grid-cols-3"
              : "lg:grid-cols-2"
        }`}
      >
        {litter.kittens.map((kitten, index) => (
          <Reveal key={kitten.slug} delay={(index % 4) * 60} className="bg-ivory">
            <KittenCard kitten={kitten} litter={litter} />
          </Reveal>
        ))}
      </div>

      {variant === "archive" && linkedReviews.length > 0 ? (
        <div className="border-t border-stone px-6 py-5 sm:px-8">
          <p className="text-[0.6875rem] uppercase tracking-[0.18em] text-espresso-muted">
            Adopter reviews from this litter
          </p>
          <ul className="mt-3 flex flex-wrap gap-3">
            {linkedReviews.map((review) => (
              <li key={review.id}>
                <Link
                  href={`/reviews#${review.id}`}
                  className="inline-flex items-center gap-2 border border-stone bg-alabaster/60 px-3 py-1.5 text-[0.8125rem] text-espresso-soft transition-colors hover:border-champagne hover:text-espresso"
                >
                  {review.family}
                  <span aria-hidden="true" className="text-champagne">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </article>
  );
}
