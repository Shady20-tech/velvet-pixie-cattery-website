import Link from "next/link";

import { updateApplicationStatus } from "@/app/admin/actions";
import { StatusControl } from "@/components/admin/status-control";
import { listApplications } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

const FILTERS = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "waitlisted", label: "Waitlisted" },
  { value: "declined", label: "Declined" },
  { value: "all", label: "Everyone" },
] as const;

const STATUS_OPTIONS = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approve" },
  { value: "waitlisted", label: "Waitlist" },
  { value: "declined", label: "Decline" },
];

const STATUS_STYLES: Record<string, string> = {
  pending: "border-champagne bg-sand/40 text-gold-ink",
  approved: "border-sage-ink/40 bg-sage/30 text-sage-ink",
  waitlisted: "border-plum/30 bg-plum/10 text-plum",
  declined: "border-rose-ink/40 bg-blush/40 text-rose-ink",
};

function when(value: string): string {
  return new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default async function AdminApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.status) ? params.status[0] : params.status;
  const active = FILTERS.some((filter) => filter.value === raw) ? (raw as string) : "pending";

  const applications = await listApplications(active);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-gold-ink">Applications</p>
        <h1 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.3rem)] leading-tight text-espresso">
          The inbox
        </h1>
        <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-espresso-muted">
          Newest first. Changing a status here is the only place it changes — the applicant is not
          emailed automatically, so a short reply is still yours to send.
        </p>
      </header>

      <nav aria-label="Filter by status" className="flex flex-wrap gap-1.5">
        {FILTERS.map((filter) => {
          const isActive = filter.value === active;
          return (
            <Link
              key={filter.value}
              href={`/admin/applications?status=${filter.value}`}
              aria-current={isActive ? "page" : undefined}
              className={`rounded-[2px] border px-3 py-1.5 text-[0.6875rem] uppercase tracking-[0.14em] transition-colors ${
                isActive
                  ? "border-plum bg-plum text-ivory"
                  : "border-stone-deep text-espresso-muted hover:border-plum hover:text-plum"
              }`}
            >
              {filter.label}
            </Link>
          );
        })}
      </nav>

      {applications.length === 0 ? (
        <p className="border border-stone bg-ivory px-5 py-10 text-[0.9375rem] text-espresso-muted">
          Nothing with that status. Try another filter.
        </p>
      ) : (
        <ul className="space-y-3">
          {applications.map((application) => (
            <li key={application.id} className="border border-stone bg-ivory">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone px-5 py-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[1.05rem] text-espresso">{application.applicant_name}</h2>
                    <span
                      className={`border px-2 py-0.5 text-[0.625rem] uppercase tracking-[0.14em] ${
                        STATUS_STYLES[application.status] ?? "border-stone text-espresso-muted"
                      }`}
                    >
                      {application.status}
                    </span>
                    {application.breeding_rights ? (
                      <span className="border border-plum/30 px-2 py-0.5 text-[0.625rem] uppercase tracking-[0.14em] text-plum">
                        Breeding rights
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-[0.8125rem] text-espresso-muted">
                    <a
                      href={`mailto:${application.email}`}
                      className="text-plum underline decoration-champagne underline-offset-4"
                    >
                      {application.email}
                    </a>
                    {application.phone ? ` · ${application.phone}` : ""} · {application.location}
                  </p>
                </div>
                <time className="text-[0.75rem] text-espresso-muted" dateTime={application.created_at}>
                  {when(application.created_at)}
                </time>
              </div>

              <div className="grid gap-4 px-5 py-4 lg:grid-cols-[1.4fr_0.6fr]">
                <dl className="grid gap-x-6 gap-y-2 text-[0.8125rem] sm:grid-cols-2">
                  <div>
                    <dt className="text-[0.6875rem] uppercase tracking-[0.14em] text-espresso-muted">
                      Preference
                    </dt>
                    <dd className="text-espresso-soft">
                      {application.kitten_preference || "Waitlist"} ·{" "}
                      {application.breed_preference ?? "either breed"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.6875rem] uppercase tracking-[0.14em] text-espresso-muted">
                      Timeline
                    </dt>
                    <dd className="text-espresso-soft">{application.timeline || "Not given"}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.6875rem] uppercase tracking-[0.14em] text-espresso-muted">
                      Household
                    </dt>
                    <dd className="text-espresso-soft">
                      {application.household_members || "Not given"}
                      {application.home_type ? ` · ${application.home_type}` : ""}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.6875rem] uppercase tracking-[0.14em] text-espresso-muted">
                      Other pets
                    </dt>
                    <dd className="text-espresso-soft">{application.other_pets_details || "None noted"}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.6875rem] uppercase tracking-[0.14em] text-espresso-muted">
                      Vet
                    </dt>
                    <dd className="text-espresso-soft">{application.vet_reference || "Not given"}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.6875rem] uppercase tracking-[0.14em] text-espresso-muted">
                      Experience
                    </dt>
                    <dd className="text-espresso-soft">{application.breed_experience || "Not given"}</dd>
                  </div>
                </dl>

                <StatusControl
                  action={updateApplicationStatus}
                  id={application.id}
                  field="status"
                  current={application.status}
                  options={STATUS_OPTIONS}
                  legend="Set status"
                />
              </div>

              {application.message ? (
                <details className="border-t border-stone px-5 py-3">
                  <summary className="cursor-pointer text-[0.75rem] uppercase tracking-[0.14em] text-espresso-muted">
                    Their message
                  </summary>
                  <p className="mt-2 max-w-3xl whitespace-pre-line text-[0.875rem] leading-relaxed text-espresso-soft">
                    {application.message}
                  </p>
                </details>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
