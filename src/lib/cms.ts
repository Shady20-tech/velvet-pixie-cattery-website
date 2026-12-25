import { cache } from "react";

import {
  archivedLitters as mockArchivedLitters,
  articles as mockArticles,
  cats as mockCats,
  nurseryLitters as mockNurseryLitters,
  publishedReviews as mockReviews,
  type Article,
  type Cat,
  type Kitten,
  type Litter,
  type Review,
} from "@/data";

import { isSupabaseConfigured } from "@/lib/env";
import {
  fetchCareGuides,
  fetchCats,
  fetchLitters,
  fetchPublishedReviews,
} from "@/lib/supabase/queries";

/**
 * Read side of the site. Every function prefers Supabase and falls back to the
 * typed records in `src/data` when the project has no credentials or a query
 * fails — so a fresh clone builds, and a Supabase outage degrades instead of
 * 500ing.
 */
export type ContentSource = "supabase" | "local";

export function contentSource(): ContentSource {
  return isSupabaseConfigured() ? "supabase" : "local";
}

export const getCats = cache(async (): Promise<Cat[]> => (await fetchCats()) ?? mockCats);

export const getCat = cache(async (slug: string): Promise<Cat | undefined> => {
  const cats = await getCats();
  return cats.find((cat) => cat.slug === slug);
});

export const getLitters = cache(async (): Promise<Litter[]> => (await fetchLitters()) ?? allMockLitters);

const allMockLitters: Litter[] = [...mockNurseryLitters, ...mockArchivedLitters];

export const getNurseryLitters = cache(async (): Promise<Litter[]> =>
  (await getLitters()).filter((litter) => litter.status === "nursery"),
);

export const getArchivedLitters = cache(async (): Promise<Litter[]> =>
  (await getLitters())
    .filter((litter) => litter.status === "archived")
    .sort((a, b) => b.born.localeCompare(a.born)),
);

export const getKitten = cache(
  async (slug: string): Promise<{ kitten: Kitten; litter: Litter } | undefined> => {
    const litters = await getLitters();
    for (const litter of litters) {
      const kitten = litter.kittens.find((entry) => entry.slug === slug);
      if (kitten) return { kitten, litter };
    }
    return undefined;
  },
);

export const getPublishedReviews = cache(
  async (): Promise<Review[]> => (await fetchPublishedReviews()) ?? mockReviews,
);

export const getArticles = cache(async (): Promise<Article[]> => (await fetchCareGuides()) ?? mockArticles);

export const getArticle = cache(async (slug: string): Promise<Article | undefined> => {
  const articles = await getArticles();
  return articles.find((article) => article.slug === slug);
});

export const getAvailableKittenCount = cache(async (): Promise<number> => {
  const litters = await getNurseryLitters();
  return litters.reduce(
    (total, litter) => total + litter.kittens.filter((kitten) => kitten.status === "available").length,
    0,
  );
});

export async function parentsFor(
  litter: Litter,
): Promise<{ sire?: Cat; dam?: Cat }> {
  const cats = await getCats();
  return {
    sire: cats.find((cat) => cat.slug === litter.sireSlug),
    dam: cats.find((cat) => cat.slug === litter.damSlug),
  };
}

export async function littersForCat(slug: string): Promise<Litter[]> {
  const litters = await getLitters();
  return litters.filter((litter) => litter.sireSlug === slug || litter.damSlug === slug);
}

export async function reviewsForLitters(litterIds: string[]): Promise<Review[]> {
  const reviews = await getPublishedReviews();
  return reviews.filter((review) => review.litterId && litterIds.includes(review.litterId));
}
