import Link from "next/link";

import { deleteCat } from "@/app/admin/actions";
import { DangerForm } from "@/components/admin/danger-form";
import { listCats, photoUrls } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

const HCM_STYLES: Record<string, string> = {
  clear: "border-sage-ink/40 bg-sage/30 text-sage-ink",
  pending: "border-champagne bg-sand/40 text-gold-ink",
  affected: "border-rose-ink/40 bg-blush/40 text-rose-ink",
};

export default async function AdminCatsPage() {
  const cats = await listCats();
  const kings = cats.filter((cat) => cat.role === "king");
  const queens = cats.filter((cat) => cat.role === "queen");

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-gold-ink">Kings &amp; Queens</p>
          <h1 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.3rem)] leading-tight text-espresso">
            Parent cats
          </h1>
          <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-espresso-muted">
            {kings.length} king{kings.length === 1 ? "" : "s"} and {queens.length} queen
            {queens.length === 1 ? "" : "s"}. Photos and health reports attach to the public profile.
          </p>
        </div>
        <Link
          href="/admin/cats/new"
          className="rounded-[2px] bg-plum px-4 py-2.5 text-[0.6875rem] uppercase tracking-[0.14em] text-ivory hover:bg-plum-deep"
        >
          Add a cat
        </Link>
      </header>

      {cats.length === 0 ? (
        <div className="border border-stone bg-ivory px-5 py-10">
          <p className="text-[0.9375rem] leading-relaxed text-espresso-muted">
            No parent cats yet. The public Kings &amp; Queens page falls back to the placeholder
            profiles in <code>src/data</code> until you add real ones here.
          </p>
          <Link
            href="/admin/cats/new"
            className="mt-4 inline-block rounded-[2px] bg-plum px-4 py-2.5 text-[0.6875rem] uppercase tracking-[0.14em] text-ivory hover:bg-plum-deep"
          >
            Add the first cat
          </Link>
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {cats.map((cat) => {
            const photos = photoUrls(cat.photos_json);
            return (
              <li key={cat.id} className="border border-stone bg-ivory">
                <div className="flex gap-3 p-4">
                  {photos[0] ? (
                    /* eslint-disable-next-line @next/next/no-img-element -- storage host is not known at build time */
                    <img
                      src={photos[0]}
                      alt=""
                      className="h-20 w-16 shrink-0 border border-stone object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-20 w-16 shrink-0 items-center justify-center border border-dashed border-stone-deep text-[0.5625rem] uppercase tracking-[0.1em] text-espresso-muted">
                      No photo
                    </div>
                  )}
                  <div className="min-w-0">
                    <h2 className="truncate text-[1rem] text-espresso">{cat.name}</h2>
                    <p className="truncate text-[0.75rem] text-espresso-muted">{cat.registered_name}</p>
                    <p className="mt-1 text-[0.6875rem] uppercase tracking-[0.12em] text-espresso-muted">
                      {cat.role} · {cat.breed === "sphynx" ? "Sphynx" : "Devon Rex"}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      <span
                        className={`border px-1.5 py-0.5 text-[0.5625rem] uppercase tracking-[0.1em] ${
                          HCM_STYLES[cat.hcm_result ?? "pending"] ?? "border-stone text-espresso-muted"
                        }`}
                      >
                        HCM {cat.hcm_result ?? "pending"}
                      </span>
                      {cat.health_pdf_url ? (
                        <span className="border border-plum/30 px-1.5 py-0.5 text-[0.5625rem] uppercase tracking-[0.1em] text-plum">
                          PDF
                        </span>
                      ) : null}
                      <span className="border border-stone px-1.5 py-0.5 text-[0.5625rem] uppercase tracking-[0.1em] text-espresso-muted">
                        {photos.length} photo{photos.length === 1 ? "" : "s"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone px-4 py-3">
                  <Link
                    href={`/admin/cats/${cat.id}`}
                    className="text-[0.6875rem] uppercase tracking-[0.14em] text-plum hover:text-plum-deep"
                  >
                    Edit
                  </Link>
                  <Link
                    href={`/kings-and-queens/${cat.slug}`}
                    className="text-[0.6875rem] uppercase tracking-[0.14em] text-espresso-muted hover:text-plum"
                  >
                    View page
                  </Link>
                  <DangerForm
                    action={deleteCat}
                    id={cat.id}
                    label="Delete"
                    message={`Delete ${cat.name}? Litters that name this cat keep their record but lose the parent link.`}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
