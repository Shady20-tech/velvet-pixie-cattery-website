import Link from "next/link";

import { StatusPill } from "@/components/kittens/status-pill";
import { MediaFrame } from "@/components/ui/media-frame";
import { breedLabels, type Kitten, type Litter } from "@/data";

type KittenCardProps = {
  kitten: Kitten;
  litter: Litter;
};

export function KittenCard({ kitten, litter }: KittenCardProps) {
  const isAvailable = kitten.status === "available";

  return (
    <article className="flex h-full flex-col border border-stone bg-ivory">
      <div className="relative">
        {kitten.photos?.[0] ? (
          /* eslint-disable-next-line @next/next/no-img-element -- storage host is not known at build time */
          <img
            src={kitten.photos[0].url}
            alt={`${kitten.name}, a ${breedLabels[litter.breed]} kitten`}
            className="aspect-square w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <MediaFrame
            label={kitten.name}
            aspect="square"
            tone={litter.breed === "sphynx" ? "champagne" : "plum"}
            showNote={false}
          />
        )}
        <div className="absolute right-3 top-3">
          <StatusPill status={kitten.status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-[1.35rem] leading-tight text-espresso">{kitten.name}</h3>
          <span className="text-[0.75rem] uppercase tracking-[0.16em] text-espresso-muted">
            {kitten.sex === "male" ? "Male" : "Female"}
          </span>
        </div>
        <p className="mt-1 text-[0.875rem] text-espresso-muted">
          {breedLabels[litter.breed]} · {kitten.colour} {kitten.pattern.toLowerCase()}
        </p>

        <p className="mt-4 text-[0.9375rem] leading-relaxed text-espresso-soft">{kitten.temperament}</p>
        <p className="mt-2 text-[0.875rem] leading-relaxed text-espresso-muted">{kitten.note}</p>

        <div className="mt-auto pt-5">
          {kitten.status === "home" ? null : isAvailable ? (
            <Link
              href={`/apply?kitten=${kitten.slug}`}
              className="inline-flex w-full items-center justify-between gap-3 border border-plum px-5 py-3 text-[0.8125rem] uppercase tracking-[0.16em] text-plum transition-colors hover:bg-plum hover:text-ivory"
            >
              Reserve / Apply
              <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <p className="border border-dashed border-stone-deep px-5 py-3 text-center text-[0.75rem] uppercase tracking-[0.14em] text-espresso-muted">
              {kitten.status === "reserved"
                ? "Reserved — waitlist for the next litter"
                : kitten.status === "under-evaluation"
                  ? "Not open for applications yet"
                  : "Home"}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
