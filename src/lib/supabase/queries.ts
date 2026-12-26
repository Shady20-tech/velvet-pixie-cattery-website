import { cache } from "react";

import type { Article, Cat, Litter, Review } from "@/data";

import { getSupabase } from "./client";
import {
  mapCareGuide,
  mapCat,
  mapLitter,
  mapReview,
  type CareGuideRow,
  type CatRow,
  type KittenRow,
  type LitterRow,
  type ReviewRow,
} from "./mappers";

function warn(scope: string, error: unknown) {
  if (process.env.NODE_ENV !== "production") {
    console.warn(`[supabase] ${scope} unavailable, falling back to local data:`, error);
  }
}

/** Returns null when Supabase is not configured or the query fails. */
export const fetchCats = cache(async (): Promise<Cat[] | null> => {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("cats")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("birthdate", { ascending: true });

  if (error || !data) {
    warn("cats", error);
    return null;
  }

  return (data as CatRow[]).map(mapCat);
});

export const fetchLitters = cache(async (): Promise<Litter[] | null> => {
  const supabase = getSupabase();
  if (!supabase) return null;

  const [litters, kittens, cats] = await Promise.all([
    supabase
      .from("litters")
      .select("id,title,breed,birthdate,sire_id,dam_id,status,description,go_home_from,photos_json")
      .order("sort_order", { ascending: true })
      .order("birthdate", { ascending: false }),
    supabase
      .from("kittens")
      .select("id,litter_id,slug,name,sex,color,pattern,status,temperament,notes,photos_json")
      .order("created_at", { ascending: true }),
    supabase.from("cats").select("id,slug"),
  ]);

  if (litters.error || kittens.error || cats.error || !litters.data) {
    warn("litters", litters.error ?? kittens.error ?? cats.error);
    return null;
  }

  const catSlugById = new Map<string, string>(
    ((cats.data ?? []) as { id: string; slug: string }[]).map((row) => [row.id, row.slug]),
  );

  return (litters.data as LitterRow[]).map((row) =>
    mapLitter(row, (kittens.data ?? []) as KittenRow[], catSlugById),
  );
});

export const fetchPublishedReviews = cache(async (): Promise<Review[] | null> => {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error || !data) {
    warn("reviews", error);
    return null;
  }

  return (data as ReviewRow[]).map(mapReview);
});

export const fetchCareGuides = cache(async (): Promise<Article[] | null> => {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("care_guides")
    .select("*")
    .not("published_at", "is", null)
    .order("sort_order", { ascending: true })
    .order("published_at", { ascending: false });

  if (error || !data) {
    warn("care guides", error);
    return null;
  }

  return (data as CareGuideRow[])
    .map(mapCareGuide)
    .filter((article) => article.sections.length > 0);
});
