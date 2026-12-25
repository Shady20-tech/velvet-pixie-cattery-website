import { articles } from "./care-guides";
import { cats } from "./cats";
import { litters } from "./litters";
import { reviews } from "./reviews";
import type { BreedSlug, Cat, Kitten, Litter, Review } from "./types";

export * from "./types";
export { articles, plannedGuides } from "./care-guides";
export { cats } from "./cats";
export { litters } from "./litters";
export { reviews } from "./reviews";

export const breedLabels: Record<BreedSlug, string> = {
  "devon-rex": "Devon Rex",
  sphynx: "Sphynx",
};

export const roleLabels = { stud: "King", dam: "Queen" } as const;

export const kittenStatusLabels = {
  available: "Available",
  "under-evaluation": "Under evaluation",
  reserved: "Reserved",
  home: "Home",
} as const;

const dateFormat = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function parseIsoDate(iso: string): Date | null {
  if (!iso) return null;
  const date = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDate(iso: string): string {
  const date = parseIsoDate(iso);
  return date ? dateFormat.format(date) : "";
}

export function formatMonthYear(iso: string): string {
  const date = parseIsoDate(iso);
  return date
    ? new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(date)
    : "";
}

export function ageFrom(iso: string): string {
  const born = parseIsoDate(iso);
  if (!born) return "—";
  const now = new Date();
  let months = (now.getUTCFullYear() - born.getUTCFullYear()) * 12;
  months -= born.getUTCMonth() - now.getUTCMonth();
  if (now.getUTCDate() < born.getUTCDate()) months -= 1;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (years === 0) return `${rest} month${rest === 1 ? "" : "s"}`;
  if (rest === 0) return `${years} year${years === 1 ? "" : "s"}`;
  return `${years} yr ${rest} mo`;
}

export function weeksBetween(iso: string, until = new Date()): number {
  const born = parseIsoDate(iso);
  if (!born) return 0;
  return Math.max(0, Math.floor((until.getTime() - born.getTime()) / (7 * 86_400_000)));
}

export function getCat(slug: string): Cat | undefined {
  return cats.find((cat) => cat.slug === slug);
}

export function getCatOrThrow(slug: string): Cat {
  const cat = getCat(slug);
  if (!cat) throw new Error(`Unknown cat slug: ${slug}`);
  return cat;
}

export const nurseryLitters = litters.filter((litter) => litter.status === "nursery");

export const archivedLitters = litters
  .filter((litter) => litter.status === "archived")
  .sort((a, b) => b.born.localeCompare(a.born));

export function getKitten(slug: string): { kitten: Kitten; litter: Litter } | undefined {
  for (const litter of litters) {
    const kitten = litter.kittens.find((entry) => entry.slug === slug);
    if (kitten) return { kitten, litter };
  }
  return undefined;
}

export function litterParents(litter: Litter): { sire: Cat; dam: Cat } {
  return { sire: getCatOrThrow(litter.sireSlug), dam: getCatOrThrow(litter.damSlug) };
}

export const publishedReviews = reviews
  .filter((review) => review.status === "published")
  .sort((a, b) => b.submitted.localeCompare(a.submitted));

export function reviewsForLitter(litterId: string): Review[] {
  return publishedReviews.filter((review) => review.litterId === litterId);
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export const availableKittenCount = nurseryLitters.reduce(
  (total, litter) => total + litter.kittens.filter((kitten) => kitten.status === "available").length,
  0,
);
