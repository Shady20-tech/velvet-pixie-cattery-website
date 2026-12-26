import type {
  Article,
  ArticleSection,
  BreedSlug,
  Cat,
  HealthTest,
  Kitten,
  Litter,
  Pedigree,
  Photo,
  Review,
} from "@/data";

import { parseMarkdownSections, takeawaysFromSections } from "./markdown";

export type CatRow = {
  id: string;
  slug: string;
  name: string;
  registered_name: string;
  breed: string;
  role: string;
  sex: string;
  birthdate: string;
  color: string;
  pattern: string | null;
  eye_colour: string | null;
  weight_kg: number | string | null;
  titles: unknown;
  registration: unknown;
  summary: string | null;
  personality: string | null;
  traits: unknown;
  pedigree_json: unknown;
  hcm_scan_date: string | null;
  hcm_result: string | null;
  hcm_detail: string | null;
  felv_fiv_status: string | null;
  felv_fiv_date: string | null;
  felv_fiv_detail: string | null;
  cms_pkd_results: unknown;
  health_pdf_url: string | null;
  photos_json: unknown;
  is_featured: boolean;
};

export type LitterRow = {
  photos_json?: unknown;
  id: string;
  title: string;
  breed: string;
  birthdate: string;
  sire_id: string | null;
  dam_id: string | null;
  status: string;
  description: string | null;
  go_home_from: string | null;
};

export type KittenRow = {
  id: string;
  litter_id: string;
  slug: string;
  name: string;
  sex: string;
  color: string;
  pattern: string | null;
  status: string;
  temperament: string | null;
  notes: string | null;
  photos_json: unknown;
};

export type ReviewRow = {
  id: string;
  client_name: string;
  location: string | null;
  kitten_name: string | null;
  breed: string | null;
  litter_id: string | null;
  rating: number | null;
  content: string;
  media_url: string | null;
  media_type: string | null;
  status: string;
  created_at: string;
};

export type CareGuideRow = {
  id: string;
  slug: string;
  title: string;
  breed: string | null;
  category: string | null;
  excerpt: string | null;
  content_mdx: string;
  cover_image_url: string | null;
  read_time: string | null;
  author: string | null;
  vet_reviewed: boolean;
  takeaways_json: unknown;
  published_at: string | null;
  updated_at: string | null;
};

function photos(value: unknown): Photo[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (typeof item === "string") return { url: item };
      if (item && typeof item === "object" && "url" in item) {
        const url = (item as { url?: unknown }).url;
        if (typeof url !== "string") return null;
        const alt = (item as { alt?: unknown }).alt;
        return { url, alt: typeof alt === "string" ? alt : undefined };
      }
      return null;
    })
    .filter((photo): photo is Photo => Boolean(photo?.url));
}

const DEFAULT_GALLERY = [
  { label: "Portrait", note: "" },
  { label: "Coat detail", note: "" },
  { label: "At home", note: "" },
];

function asBreed(value: string | null): BreedSlug {
  return value === "sphynx" ? "sphynx" : "devon-rex";
}

function asRecords<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function healthTests(row: CatRow): HealthTest[] {
  const tests: HealthTest[] = [];

  if (row.hcm_scan_date) {
    tests.push({
      key: "hcm-echo",
      label: "HCM echocardiogram",
      method: "Cardiologist-read ultrasound, LA/Ao and wall measurements",
      date: row.hcm_scan_date,
      result: row.hcm_detail ?? "Result recorded in the screening report.",
      status: row.hcm_result === "clear" ? "clear" : "pending",
    });
  }

  if (row.felv_fiv_status) {
    tests.push({
      key: "felv-fiv",
      label: "FeLV / FIV",
      method: "Antigen and antibody screen",
      date: row.felv_fiv_date ?? row.hcm_scan_date ?? row.birthdate,
      result: row.felv_fiv_detail ?? (row.felv_fiv_status === "negative" ? "Negative on both." : "Pending."),
      status: row.felv_fiv_status === "negative" ? "negative" : "pending",
    });
  }

  const genetic = asRecord(row.cms_pkd_results);
  const geneticMeta: Record<string, { label: string; method: string }> = {
    cms: { label: "CMS (congenital myasthenic syndrome)", method: "DNA panel" },
    pkd: { label: "PKD (polycystic kidney disease)", method: "DNA panel" },
    pkd_def: { label: "Pyruvate kinase deficiency", method: "DNA panel" },
  };

  for (const [key, meta] of Object.entries(geneticMeta)) {
    const entry = asRecord(genetic[key]);
    const status = text(entry.status);
    if (!status) continue;
    tests.push({
      key,
      label: meta.label,
      method: meta.method,
      date: text(entry.date) || row.hcm_scan_date || row.birthdate,
      result: text(entry.detail) || (status === "clear" ? "Clear." : "Pending."),
      status: status === "clear" ? "clear" : "pending",
    });
  }

  return tests;
}

export function mapCat(row: CatRow): Cat {
  const registration = asRecord(row.registration);
  const weight = row.weight_kg === null ? null : Number(row.weight_kg);
  const pedigree = asRecord(row.pedigree_json) as Partial<Pedigree>;

  return {
    slug: row.slug,
    registeredName: row.registered_name,
    callName: row.name,
    breed: asBreed(row.breed),
    role: row.role === "king" ? "stud" : "dam",
    sex: row.sex === "female" ? "female" : "male",
    born: row.birthdate,
    colour: row.color,
    pattern: row.pattern ?? "",
    eyeColour: row.eye_colour ?? "—",
    weight: weight && Number.isFinite(weight) ? `${weight.toFixed(1)} kg` : "—",
    titles: asRecords<string>(row.titles),
    registration: {
      tica: text(registration.tica) || null,
      cfa: text(registration.cfa) || null,
    },
    summary: row.summary ?? "",
    temperament: row.personality ?? "",
    traits: asRecords<{ label: string; value: string }>(row.traits),
    pedigree: {
      sire: pedigree.sire ?? { name: "Pedigree on request", detail: "Five-generation certificate with the kitten" },
      dam: pedigree.dam ?? { name: "Pedigree on request", detail: "Five-generation certificate with the kitten" },
    },
    health: healthTests(row),
    healthRecord: row.health_pdf_url
      ? { href: row.health_pdf_url, label: "Screening record (PDF)" }
      : null,
    gallery: DEFAULT_GALLERY,
    photos: photos(row.photos_json),
  };
}

function mapKittenStatus(value: string): Kitten["status"] {
  if (value === "under_evaluation") return "under-evaluation";
  if (value === "placed") return "home";
  if (value === "reserved") return "reserved";
  return "available";
}

function mapLitterStatus(value: string): Litter["status"] {
  if (value === "past") return "archived";
  if (value === "planned") return "planned";
  return "nursery";
}

export function mapKitten(row: KittenRow): Kitten {
  return {
    slug: row.slug,
    name: row.name,
    sex: row.sex === "female" ? "female" : "male",
    colour: row.color,
    pattern: row.pattern ?? "",
    status: mapKittenStatus(row.status),
    temperament: row.temperament ?? "",
    note: row.notes ?? "",
    photos: photos(row.photos_json),
  };
}

export function mapLitter(
  row: LitterRow,
  kittens: KittenRow[],
  catSlugById: Map<string, string>,
): Litter {
  return {
    id: row.id,
    name: row.title,
    breed: asBreed(row.breed),
    born: row.birthdate,
    status: mapLitterStatus(row.status),
    sireSlug: row.sire_id ? (catSlugById.get(row.sire_id) ?? "") : "",
    damSlug: row.dam_id ? (catSlugById.get(row.dam_id) ?? "") : "",
    goHomeFrom: row.go_home_from ?? "",
    story: row.description ?? "",
    photos: photos(row.photos_json),
    kittens: kittens.filter((kitten) => kitten.litter_id === row.id).map(mapKitten),
    reviewIds: [],
  };
}

export function splitLocation(location: string | null): { city: string; region: string } {
  if (!location) return { city: "United States", region: "" };
  const [city, region] = location.split(",").map((part) => part.trim());
  return { city: city || location, region: region ?? "" };
}

export function mapReview(row: ReviewRow): Review {
  const { city, region } = splitLocation(row.location);

  return {
    id: row.id,
    family: row.client_name,
    city,
    region,
    kittenName: row.kitten_name ?? "",
    breed: asBreed(row.breed),
    format: row.media_type === "video" ? "video" : "photo",
    quote: row.content,
    submitted: row.created_at.slice(0, 10),
    status: row.status === "published" ? "published" : "pending",
    litterId: row.litter_id,
    video: row.media_type === "video" ? { provider: row.media_url ?? "file", title: "Filmed by the adopter" } : null,
    media: row.media_url
      ? { url: row.media_url, type: row.media_type === "video" ? "video" : "image" }
      : null,
  };
}

export function mapCareGuide(row: CareGuideRow): Article {
  const sections: ArticleSection[] = parseMarkdownSections(row.content_mdx);
  const takeaways = asRecords<string>(row.takeaways_json);

  return {
    slug: row.slug,
    title: row.title,
    subtitle: row.excerpt ?? "",
    category: row.category ?? "Care",
    breed: asBreed(row.breed),
    summary: row.excerpt ?? "",
    readTime: row.read_time ?? "5 min",
    published: (row.published_at ?? new Date().toISOString()).slice(0, 10),
    updated: (row.updated_at ?? row.published_at ?? new Date().toISOString()).slice(0, 10),
    author: row.author ?? "Velvet Pixie Cattery",
    vetReviewed: row.vet_reviewed,
    takeaways: takeaways.length ? takeaways : takeawaysFromSections(sections),
    sections,
    coverImage: row.cover_image_url,
  };
}
