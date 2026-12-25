import Link from "next/link";

import { deleteGuide } from "@/app/admin/actions";
import { DangerForm } from "@/components/admin/danger-form";
import { listGuides } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

export default async function AdminGuidesPage() {
  const guides = await listGuides();
  const published = guides.filter((guide) => guide.published_at);
  const drafts = guides.filter((guide) => !guide.published_at);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-gold-ink">Care guides</p>
          <h1 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.3rem)] leading-tight text-espresso">
            Writing desk
          </h1>
          <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-espresso-muted">
            {published.length} live, {drafts.length} draft. Guides only appear on the site once
            published.
          </p>
        </div>
        <Link
          href="/admin/guides/new"
          className="rounded-[2px] bg-plum px-4 py-2.5 text-[0.6875rem] uppercase tracking-[0.14em] text-ivory hover:bg-plum-deep"
        >
          Write a guide
        </Link>
      </header>

      {guides.length === 0 ? (
        <div className="border border-stone bg-ivory px-5 py-10">
          <p className="text-[0.9375rem] leading-relaxed text-espresso-muted">
            No guides yet. The public Care Guides page shows the placeholder articles in{" "}
            <code>src/data</code> until you publish one here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-stone bg-ivory">
          <table className="w-full min-w-[640px] text-left text-[0.875rem]">
            <thead className="border-b border-stone text-[0.6875rem] uppercase tracking-[0.14em] text-espresso-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Title</th>
                <th scope="col" className="px-4 py-3 font-medium">Breed</th>
                <th scope="col" className="px-4 py-3 font-medium">Status</th>
                <th scope="col" className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone">
              {guides.map((guide) => (
                <tr key={guide.id}>
                  <td className="px-4 py-3">
                    <Link href={`/admin/guides/${guide.id}`} className="text-espresso hover:text-plum">
                      {guide.title}
                    </Link>
                    <span className="mt-0.5 block text-[0.75rem] text-espresso-muted">/{guide.slug}</span>
                  </td>
                  <td className="px-4 py-3 text-espresso-soft">
                    {guide.breed === "sphynx" ? "Sphynx" : guide.breed === "devon-rex" ? "Devon Rex" : "Both"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`border px-2 py-0.5 text-[0.625rem] uppercase tracking-[0.12em] ${
                        guide.published_at
                          ? "border-sage-ink/40 bg-sage/30 text-sage-ink"
                          : "border-champagne bg-sand/40 text-gold-ink"
                      }`}
                    >
                      {guide.published_at ? "Live" : "Draft"}
                    </span>
                    {guide.vet_reviewed ? (
                      <span className="ml-1.5 border border-plum/30 px-2 py-0.5 text-[0.625rem] uppercase tracking-[0.12em] text-plum">
                        Vet read
                      </span>
                    ) : null}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        href={`/admin/guides/${guide.id}`}
                        className="text-[0.6875rem] uppercase tracking-[0.14em] text-plum hover:text-plum-deep"
                      >
                        Edit
                      </Link>
                      {guide.published_at ? (
                        <Link
                          href={`/care-guides/${guide.slug}`}
                          className="text-[0.6875rem] uppercase tracking-[0.14em] text-espresso-muted hover:text-plum"
                        >
                          View
                        </Link>
                      ) : null}
                      <DangerForm
                        action={deleteGuide}
                        id={guide.id}
                        label="Delete"
                        message={`Delete "${guide.title}"?`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
