import Link from "next/link";

import { dashboardSummary } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

const STATUS_STYLES: Record<string, string> = {
  pending: "border-champagne bg-sand/40 text-gold-ink",
  approved: "border-sage-ink/40 bg-sage/30 text-sage-ink",
  waitlisted: "border-plum/30 bg-plum/10 text-plum",
  declined: "border-rose-ink/40 bg-blush/40 text-rose-ink",
};

function Stat({ label, value, href, note }: { label: string; value: number; href: string; note?: string }) {
  return (
    <Link
      href={href}
      className="group border border-stone bg-ivory p-5 transition-colors hover:border-plum"
    >
      <span className="text-[0.6875rem] uppercase tracking-[0.18em] text-espresso-muted">{label}</span>
      <span className="mt-2 block font-display text-[2.1rem] leading-none text-espresso group-hover:text-plum">
        {value}
      </span>
      {note ? <span className="mt-1.5 block text-[0.75rem] text-espresso-muted">{note}</span> : null}
    </Link>
  );
}

export default async function AdminOverviewPage() {
  const summary = await dashboardSummary();

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-gold-ink">Overview</p>
          <h1 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.3rem)] leading-tight text-espresso">
            Good morning, breeder.
          </h1>
          <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-espresso-muted">
            Applications, kittens and photos in one place. Every photo you add here is watermarked on
            your device before it is stored.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/cats/new"
            className="rounded-[2px] bg-plum px-4 py-2.5 text-[0.6875rem] uppercase tracking-[0.14em] text-ivory hover:bg-plum-deep"
          >
            Add a king or queen
          </Link>
          <Link
            href="/admin/litters/new"
            className="rounded-[2px] border border-stone-deep px-4 py-2.5 text-[0.6875rem] uppercase tracking-[0.14em] text-espresso hover:border-plum hover:text-plum"
          >
            Add a litter
          </Link>
        </div>
      </header>

      <section aria-label="Counts" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <Stat label="Pending applications" value={summary.applications.pending} href="/admin/applications?status=pending" note="Needs a reply" />
        <Stat label="Approved" value={summary.applications.approved} href="/admin/applications?status=approved" />
        <Stat label="Waitlisted" value={summary.applications.waitlisted} href="/admin/applications?status=waitlisted" />
        <Stat label="Kittens available" value={summary.kittensAvailable} href="/admin/litters" />
        <Stat label="Reviews to read" value={summary.reviewsPending} href="/admin/reviews" note="Pending approval" />
        <Stat label="Guides live" value={summary.guidesPublished} href="/admin/guides" note={`${summary.guidesDraft} draft`} />
      </section>

      <section className="border border-stone bg-ivory">
        <header className="flex flex-wrap items-baseline justify-between gap-3 border-b border-stone px-5 py-4">
          <h2 className="font-display text-[1.2rem] text-espresso">Latest applications</h2>
          <Link
            href="/admin/applications"
            className="text-[0.6875rem] uppercase tracking-[0.16em] text-plum hover:text-plum-deep"
          >
            Open the inbox →
          </Link>
        </header>

        {summary.recent.length === 0 ? (
          <p className="px-5 py-8 text-[0.9375rem] text-espresso-muted">
            No applications yet. When one arrives it appears here, and the applicant gets a reference
            code by email.
          </p>
        ) : (
          <ul className="divide-y divide-stone">
            {summary.recent.map((application) => (
              <li key={application.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3.5">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.9375rem] text-espresso">
                    {application.applicant_name}
                  </span>
                  <span className="block truncate text-[0.8125rem] text-espresso-muted">
                    {application.kitten_preference || "Waitlist"} · {application.location}
                  </span>
                </span>
                <span
                  className={`border px-2 py-1 text-[0.625rem] uppercase tracking-[0.14em] ${
                    STATUS_STYLES[application.status] ?? "border-stone text-espresso-muted"
                  }`}
                >
                  {application.status}
                </span>
                <time className="text-[0.75rem] text-espresso-muted" dateTime={application.created_at}>
                  {new Date(application.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </time>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <div className="border border-stone bg-alabaster/50 p-5">
          <h3 className="font-display text-[1.05rem] text-espresso">Watermarking</h3>
          <p className="mt-2 text-[0.8125rem] leading-relaxed text-espresso-muted">
            Photos are stamped with “Velvet Pixie Cattery • velvetpixiecattery.com” on the canvas and
            re-encoded to WebP at 1600px before upload. The unmarked original never leaves the browser.
          </p>
        </div>
        <div className="border border-stone bg-alabaster/50 p-5">
          <h3 className="font-display text-[1.05rem] text-espresso">Health records</h3>
          <p className="mt-2 text-[0.8125rem] leading-relaxed text-espresso-muted">
            HCM scans and DNA panels upload to the private-by-URL <code>health-pdfs</code> bucket and
            are linked from the cat&apos;s public page.
          </p>
        </div>
        <div className="border border-stone bg-alabaster/50 p-5">
          <h3 className="font-display text-[1.05rem] text-espresso">Visitors need an account</h3>
          <p className="mt-2 text-[0.8125rem] leading-relaxed text-espresso-muted">
            Applications, enquiries and reviews only accept confirmed accounts. The API refuses
            anything else, so a spam run never reaches this inbox.
          </p>
        </div>
      </section>
    </div>
  );
}
