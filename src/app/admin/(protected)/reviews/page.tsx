import { deleteReview, setReviewStatus } from "@/app/admin/actions";
import { DangerForm } from "@/components/admin/danger-form";
import { ReviewForm } from "@/components/admin/review-form";
import { StatusControl } from "@/components/admin/status-control";
import { listReviews } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

const REVIEW_STATUS = [
  { value: "pending", label: "Pending" },
  { value: "published", label: "Publish" },
];

function ReviewRow({
  review,
}: {
  review: Awaited<ReturnType<typeof listReviews>>[number];
}) {
  return (
    <li className="border border-stone bg-ivory">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone px-4 py-3">
        <div className="min-w-0">
          <p className="text-[0.9375rem] text-espresso">
            {review.client_name}
            {review.kitten_name ? (
              <span className="ml-2 text-[0.75rem] uppercase tracking-[0.12em] text-espresso-muted">
                {review.kitten_name}
              </span>
            ) : null}
          </p>
          <p className="text-[0.75rem] text-espresso-muted">
            {review.location ?? "Location not given"}
            {review.rating ? ` · ${review.rating}/5` : ""}
            {review.breed ? ` · ${review.breed === "sphynx" ? "Sphynx" : "Devon Rex"}` : ""}
          </p>
        </div>
        <span
          className={`border px-2 py-0.5 text-[0.625rem] uppercase tracking-[0.14em] ${
            review.status === "published"
              ? "border-sage-ink/40 bg-sage/30 text-sage-ink"
              : "border-champagne bg-sand/40 text-gold-ink"
          }`}
        >
          {review.status}
        </span>
      </div>

      <blockquote className="px-4 py-3">
        <p className="max-w-3xl whitespace-pre-line text-[0.875rem] leading-relaxed text-espresso-soft">
          “{review.content}”
        </p>
        {review.media_url ? (
          <a
            href={review.media_url}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-[0.75rem] uppercase tracking-[0.12em] text-plum hover:text-plum-deep"
          >
            {review.media_type === "video" ? "Their video" : "Their photo"} →
          </a>
        ) : null}
      </blockquote>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone px-4 py-3">
        <StatusControl
          action={setReviewStatus}
          id={review.id}
          field="status"
          current={review.status}
          options={REVIEW_STATUS}
          legend="Visibility"
        />
        <DangerForm
          action={deleteReview}
          id={review.id}
          label="Delete"
          message={`Delete the review from ${review.client_name}?`}
        />
      </div>
    </li>
  );
}

export default async function AdminReviewsPage() {
  const reviews = await listReviews();
  const pending = reviews.filter((review) => review.status !== "published");
  const published = reviews.filter((review) => review.status === "published");

  return (
    <div className="space-y-8">
      <header>
        <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-gold-ink">Reviews</p>
        <h1 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.3rem)] leading-tight text-espresso">
          Testimonials
        </h1>
        <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-espresso-muted">
          Nothing is published automatically. Read it, check it against the adoption record, then
          publish. Photos are watermarked; video is not.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-display text-[1.3rem] text-espresso">
          Awaiting a read <span className="text-espresso-muted">({pending.length})</span>
        </h2>
        {pending.length === 0 ? (
          <p className="border border-stone bg-ivory px-4 py-6 text-[0.875rem] text-espresso-muted">
            Nothing waiting. Good.
          </p>
        ) : (
          <ul className="space-y-3">
            {pending.map((review) => (
              <ReviewRow key={review.id} review={review} />
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-[1.3rem] text-espresso">
          Published <span className="text-espresso-muted">({published.length})</span>
        </h2>
        {published.length === 0 ? (
          <p className="border border-stone bg-ivory px-4 py-6 text-[0.875rem] text-espresso-muted">
            No published reviews yet.
          </p>
        ) : (
          <ul className="space-y-3">
            {published.map((review) => (
              <ReviewRow key={review.id} review={review} />
            ))}
          </ul>
        )}
      </section>

      <section className="border border-champagne/60 bg-sand/20 p-5">
        <h2 className="font-display text-[1.3rem] text-espresso">Add a testimonial</h2>
        <p className="mt-1.5 max-w-2xl text-[0.875rem] leading-relaxed text-espresso-muted">
          For a family who sent their words and photos by email. Publish it straight away only if you
          have their permission on file.
        </p>
        <div className="mt-5">
          <ReviewForm
            folder="reviews"
            values={{
              id: "",
              clientName: "",
              location: "",
              kittenName: "",
              breed: "",
              rating: "5",
              content: "",
              mediaUrl: "",
              mediaType: "",
              status: "pending",
            }}
          />
        </div>
      </section>
    </div>
  );
}
