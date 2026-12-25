import Link from "next/link";

import { deleteLitter } from "@/app/admin/actions";
import { DangerForm } from "@/components/admin/danger-form";
import { listCats, listLitters } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

const STATUS_LABELS: Record<string, string> = {
  current: "Nursery",
  past: "Archive",
  planned: "Planned",
};

export default async function AdminLittersPage() {
  const [litters, cats] = await Promise.all([listLitters(), listCats()]);
  const byId = new Map(cats.map((cat) => [cat.id, cat.name]));

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-gold-ink">Litters &amp; kittens</p>
          <h1 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.3rem)] leading-tight text-espresso">
            Nursery and archive
          </h1>
          <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-espresso-muted">
            A current litter appears under Available Kittens; a past litter moves to the archive.
            Open a litter to add kittens, set their status and upload photos.
          </p>
        </div>
        <Link
          href="/admin/litters/new"
          className="rounded-[2px] bg-plum px-4 py-2.5 text-[0.6875rem] uppercase tracking-[0.14em] text-ivory hover:bg-plum-deep"
        >
          Add a litter
        </Link>
      </header>

      {litters.length === 0 ? (
        <div className="border border-stone bg-ivory px-5 py-10">
          <p className="text-[0.9375rem] leading-relaxed text-espresso-muted">
            No litters yet. Create one, then add the kittens inside it.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-stone bg-ivory">
          <table className="w-full min-w-[720px] text-left text-[0.875rem]">
            <thead className="border-b border-stone text-[0.6875rem] uppercase tracking-[0.14em] text-espresso-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Litter</th>
                <th scope="col" className="px-4 py-3 font-medium">Parents</th>
                <th scope="col" className="px-4 py-3 font-medium">Born</th>
                <th scope="col" className="px-4 py-3 font-medium">Sits in</th>
                <th scope="col" className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone">
              {litters.map((litter) => (
                <tr key={litter.id} className="align-top">
                  <td className="px-4 py-3">
                    <Link href={`/admin/litters/${litter.id}`} className="text-espresso hover:text-plum">
                      {litter.title}
                    </Link>
                    <span className="mt-0.5 block text-[0.75rem] uppercase tracking-[0.12em] text-espresso-muted">
                      {litter.breed === "sphynx" ? "Sphynx" : "Devon Rex"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-espresso-soft">
                    {litter.sire_id ? byId.get(litter.sire_id) ?? "Unknown" : "—"}
                    <span className="mx-1 text-plum">×</span>
                    {litter.dam_id ? byId.get(litter.dam_id) ?? "Unknown" : "—"}
                  </td>
                  <td className="px-4 py-3 text-espresso-soft">{litter.birthdate}</td>
                  <td className="px-4 py-3">
                    <span className="border border-stone px-2 py-0.5 text-[0.625rem] uppercase tracking-[0.12em] text-espresso-muted">
                      {STATUS_LABELS[litter.status] ?? litter.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        href={`/admin/litters/${litter.id}`}
                        className="text-[0.6875rem] uppercase tracking-[0.14em] text-plum hover:text-plum-deep"
                      >
                        Open
                      </Link>
                      <DangerForm
                        action={deleteLitter}
                        id={litter.id}
                        label="Delete"
                        message={`Delete "${litter.title}" and every kitten inside it?`}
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
