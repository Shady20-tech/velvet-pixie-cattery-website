import { breedLabels, type Review } from "@/data";

export function ReviewCard({ review }: { review: Review }) {
  const isVideo = review.format === "video";

  return (
    <article
      id={review.id}
      className="flex h-full scroll-mt-28 flex-col border border-stone bg-ivory p-6 sm:p-7"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.18em] text-gold-ink">
          <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-champagne" />
          Verified adopter
        </span>
        <span className="text-[0.6875rem] uppercase tracking-[0.18em] text-espresso-muted">
          {isVideo ? "Video" : "Photo"} review
        </span>
      </div>

      {review.media?.type === "video" ? (
        <div className="mt-5 border border-stone bg-espresso/5 p-1">
          <video
            controls
            preload="metadata"
            src={review.media.url}
            className="w-full"
            aria-label={`Video review from ${review.family}`}
          />
        </div>
      ) : isVideo ? (
        <div className="mt-5 border border-dashed border-stone-deep bg-alabaster/60 p-5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-champagne text-plum"
            >
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor">
                <path d="M3 1.5 10.5 6 3 10.5z" />
              </svg>
            </span>
            <div>
              <p className="text-[0.875rem] leading-snug text-espresso">
                {review.video?.title ?? "Video review"}
              </p>
              <p className="mt-0.5 text-[0.75rem] uppercase tracking-[0.14em] text-espresso-muted">
                Filmed by the adopter · {review.video?.provider ?? "phone"}
              </p>
            </div>
          </div>
        </div>
      ) : review.media?.type === "image" ? (
        <div className="mt-5">
          {/* eslint-disable-next-line @next/next/no-img-element -- storage host is not known at build time */}
          <img
            src={review.media.url}
            alt={`${review.family} with ${review.kittenName || "their kitten"}`}
            className="w-full border border-stone object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
      ) : (
        <div className="mt-5 border border-dashed border-stone-deep bg-alabaster/60 p-5">
          <p className="text-[0.75rem] uppercase tracking-[0.16em] text-espresso-muted">
            Photograph
          </p>
          <p className="mt-1.5 text-[0.875rem] leading-snug text-espresso-soft">
            The family with {review.kittenName}, sent after pickup and published with permission.
          </p>
        </div>
      )}

      <blockquote className="mt-5 flex-1">
        <p className="font-display text-[1.2rem] leading-[1.45] text-espresso sm:text-[1.3rem]">
          “{review.quote}”
        </p>
      </blockquote>

      <footer className="mt-6 border-t border-stone pt-4">
        <p className="text-[0.9375rem] text-espresso">{review.family}</p>
        <p className="mt-0.5 text-[0.8125rem] text-espresso-muted">
          {review.city}, {review.region} · {breedLabels[review.breed]} named {review.kittenName}
        </p>
      </footer>
    </article>
  );
}
