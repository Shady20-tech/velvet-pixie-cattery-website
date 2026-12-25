import Link from "next/link";
import { notFound } from "next/navigation";

import { CatForm, type CatFormValues } from "@/components/admin/cat-form";
import { getCatById } from "@/lib/admin/data";

export const dynamic = "force-dynamic";

function emptyValues(): CatFormValues {
  return {
    id: "",
    callName: "",
    registeredName: "",
    slug: "",
    breed: "devon-rex",
    role: "queen",
    birthdate: "",
    colour: "",
    pattern: "",
    eyeColour: "",
    weight: "",
    titles: "",
    tica: "",
    cfa: "",
    summary: "",
    personality: "",
    traits: "",
    hcmScanDate: "",
    hcmResult: "pending",
    hcmDetail: "",
    felvStatus: "",
    felvDate: "",
    healthPdfUrl: "",
    photos: [],
    isFeatured: false,
    sortOrder: "100",
  };
}

export default async function AdminCatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const creating = id === "new";

  if (!creating && !/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const cat = creating ? null : await getCatById(id);
  if (!creating && !cat) notFound();

  const values: CatFormValues = cat
    ? {
        id: cat.id,
        callName: cat.name,
        registeredName: cat.registered_name,
        slug: cat.slug,
        breed: cat.breed,
        role: cat.role,
        birthdate: cat.birthdate,
        colour: cat.color,
        pattern: cat.pattern ?? "",
        eyeColour: cat.eye_colour ?? "",
        weight: cat.weight_kg ? String(cat.weight_kg) : "",
        titles: Array.isArray(cat.titles) ? (cat.titles as string[]).join(", ") : "",
        tica: (cat.registration as { tica?: string | null } | null)?.tica ?? "",
        cfa: (cat.registration as { cfa?: string | null } | null)?.cfa ?? "",
        summary: cat.summary ?? "",
        personality: cat.personality ?? "",
        traits: Array.isArray(cat.traits)
          ? (cat.traits as { label: string; value: string }[])
              .map((trait) => `${trait.label} | ${trait.value}`)
              .join("\n")
          : "",
        hcmScanDate: cat.hcm_scan_date ?? "",
        hcmResult: cat.hcm_result ?? "pending",
        hcmDetail: cat.hcm_detail ?? "",
        felvStatus: cat.felv_fiv_status ?? "",
        felvDate: cat.felv_fiv_date ?? "",
        healthPdfUrl: cat.health_pdf_url ?? "",
        photos: Array.isArray(cat.photos_json)
          ? (cat.photos_json as { url?: string }[])
              .map((photo) => photo?.url)
              .filter((url): url is string => Boolean(url))
          : [],
        isFeatured: cat.is_featured,
        sortOrder: String(cat.sort_order ?? 100),
      }
    : emptyValues();

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link
            href="/admin/cats"
            className="text-[0.6875rem] uppercase tracking-[0.16em] text-espresso-muted hover:text-plum"
          >
            ← All parent cats
          </Link>
          <h1 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-espresso">
            {creating ? "Add a king or queen" : `Editing ${values.callName}`}
          </h1>
        </div>
        {!creating ? (
          <Link
            href={`/kings-and-queens/${values.slug}`}
            className="text-[0.6875rem] uppercase tracking-[0.14em] text-plum hover:text-plum-deep"
          >
            View the public page →
          </Link>
        ) : null}
      </header>

      <CatForm values={values} />
    </div>
  );
}
