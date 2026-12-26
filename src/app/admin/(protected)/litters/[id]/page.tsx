import Link from "next/link";
import { notFound } from "next/navigation";

import { deleteKitten, setKittenStatus } from "@/app/admin/actions";
import { DangerForm } from "@/components/admin/danger-form";
import { KittenForm, type KittenFormValues } from "@/components/admin/kitten-form";
import { LitterForm, type LitterFormValues } from "@/components/admin/litter-form";
import { StatusControl } from "@/components/admin/status-control";
import { getLitterById, listCats, listKittens, photoUrls } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

const KITTEN_STATUSES = [
  { value: "available", label: "Available" },
  { value: "under_evaluation", label: "Evaluating" },
  { value: "reserved", label: "Reserved" },
  { value: "placed", label: "Placed" },
];

export default async function AdminLitterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const creating = id === "new";

  if (!creating && !/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const [litter, cats] = await Promise.all([creating ? null : getLitterById(id), listCats()]);
  if (!creating && !litter) notFound();

  const kittens = litter ? await listKittens(litter.id) : [];

  const values: LitterFormValues = litter
    ? {
        id: litter.id,
        title: litter.title,
        breed: litter.breed,
        birthdate: litter.birthdate,
        sireId: litter.sire_id ?? "",
        damId: litter.dam_id ?? "",
        status: litter.status,
        description: litter.description ?? "",
        goHomeFrom: litter.go_home_from ?? "",
        photos: photoUrls(litter.photos_json),
        sortOrder: String(litter.sort_order ?? 100),
      }
    : {
        id: "",
        title: "",
        breed: "devon-rex",
        birthdate: "",
        sireId: "",
        damId: "",
        status: "current",
        description: "",
        goHomeFrom: "",
        photos: [],
        sortOrder: "100",
      };

  const kings = cats
    .filter((cat) => cat.role === "king")
    .map((cat) => ({ id: cat.id, label: `${cat.name} (${cat.registered_name})` }));
  const queens = cats
    .filter((cat) => cat.role === "queen")
    .map((cat) => ({ id: cat.id, label: `${cat.name} (${cat.registered_name})` }));

  return (
    <div className="space-y-6">
      <header>
        <Link
          href="/admin/litters"
          className="text-[0.6875rem] uppercase tracking-[0.16em] text-espresso-muted hover:text-plum"
        >
          ← All litters
        </Link>
        <h1 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-espresso">
          {creating ? "Add a litter" : values.title}
        </h1>
      </header>

      <LitterForm values={values} kings={kings} queens={queens} />

      {litter ? (
        <section className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-[1.3rem] text-espresso">
              Kittens <span className="text-espresso-muted">({kittens.length})</span>
            </h2>
            <p className="text-[0.8125rem] text-espresso-muted">
              Status changes here are live on the Available Kittens page.
            </p>
          </div>

          {kittens.length > 0 ? (
            <ul className="space-y-3">
              {kittens.map((kitten) => {
                const photos = photoUrls(kitten.photos_json);
                const editValues: KittenFormValues = {
                  id: kitten.id,
                  name: kitten.name,
                  slug: kitten.slug,
                  sex: kitten.sex,
                  colour: kitten.color,
                  pattern: kitten.pattern ?? "",
                  status: kitten.status,
                  temperament: kitten.temperament ?? "",
                  notes: kitten.notes ?? "",
                  photos,
                };

                return (
                  <li key={kitten.id} className="border border-stone bg-ivory">
                    <div className="flex flex-wrap items-center gap-3 px-4 py-3">
                      {photos[0] ? (
                        /* eslint-disable-next-line @next/next/no-img-element -- storage host is not known at build time */
                        <img
                          src={photos[0]}
                          alt=""
                          className="h-14 w-14 border border-stone object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center border border-dashed border-stone-deep text-[0.5rem] uppercase tracking-[0.08em] text-espresso-muted">
                          No photo
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.9375rem] text-espresso">
                          {kitten.name}
                          <span className="ml-2 text-[0.75rem] uppercase tracking-[0.12em] text-espresso-muted">
                            {kitten.sex} · {kitten.color}
                          </span>
                        </p>
                        <p className="text-[0.75rem] text-espresso-muted">/{kitten.slug}</p>
                      </div>
                      <DangerForm
                        action={deleteKitten}
                        id={kitten.id}
                        label="Delete"
                        message={`Delete ${kitten.name}?`}
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-3 border-t border-stone px-4 py-3">
                      <StatusControl
                        action={setKittenStatus}
                        id={kitten.id}
                        field="status"
                        current={kitten.status}
                        options={KITTEN_STATUSES}
                        legend="Status"
                      />
                    </div>

                    <details className="border-t border-stone px-4 py-3">
                      <summary className="cursor-pointer text-[0.6875rem] uppercase tracking-[0.14em] text-espresso-muted">
                        Edit {kitten.name}
                      </summary>
                      <div className="mt-4">
                        <KittenForm
                          litterId={litter.id}
                          folder={`litters/${litter.id}/${kitten.slug}`}
                          values={editValues}
                          compact
                        />
                      </div>
                    </details>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="border border-stone bg-ivory px-5 py-8 text-[0.9375rem] text-espresso-muted">
              No kittens in this litter yet.
            </p>
          )}

          <div className="border border-champagne/60 bg-sand/20 p-5">
            <h3 className="font-display text-[1.15rem] text-espresso">Add a kitten</h3>
            <div className="mt-4">
              <KittenForm
                litterId={litter.id}
                folder={`litters/${litter.id}/new`}
                compact
              />
            </div>
          </div>
        </section>
      ) : (
        <p className="border border-stone bg-ivory px-5 py-6 text-[0.9375rem] text-espresso-muted">
          Create the litter first, then kittens can be added inside it.
        </p>
      )}
    </div>
  );
}
