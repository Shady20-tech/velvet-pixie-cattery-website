"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";

import { getViewer } from "@/lib/auth/session";
import {
  CAT_MEDIA_BUCKET,
  HEALTH_PDF_BUCKET,
  REVIEW_MEDIA_BUCKET,
  isOwnStorageUrl,
} from "@/lib/storage/urls";
import { createServerSupabase } from "@/lib/supabase/server";
import {
  catSchema,
  guideSchema,
  kittenSchema,
  litterSchema,
  reviewSchema,
  slugPattern,
} from "@/lib/validation/admin";

export type ActionState = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
};

type StaffContext = { supabase: SupabaseClient };

const NOT_STAFF: ActionState = {
  ok: false,
  message: "That action needs a signed-in staff account. Sign in again.",
};

async function staffContext(): Promise<
  { ok: true; context: StaffContext } | { ok: false; state: ActionState }
> {
  const viewer = await getViewer();
  if (!viewer?.isStaff) return { ok: false, state: NOT_STAFF };

  const supabase = await createServerSupabase();
  if (!supabase) {
    return {
      ok: false,
      state: { ok: false, message: "Supabase is not configured on this deployment." },
    };
  }

  return { ok: true, context: { supabase } };
}

function fd(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function flag(formData: FormData, key: string): boolean {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

function fieldErrors(error: { issues: { path: PropertyKey[]; message: string }[] }): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    errors[key] ??= issue.message;
  }
  return errors;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

/** Keep slugs unique without failing the save: append -2, -3, … */
async function uniqueSlug(
  supabase: SupabaseClient,
  table: "cats" | "kittens" | "care_guides",
  desired: string,
  currentId?: string,
): Promise<string> {
  const base = slugPattern.test(desired) ? desired : slugify(desired) || "record";
  let candidate = base;

  for (let attempt = 2; attempt < 40; attempt += 1) {
    const { data } = await supabase.from(table).select("id").eq("slug", candidate).maybeSingle();
    const taken = data as { id?: string } | null;
    if (!taken || taken.id === currentId) return candidate;
    candidate = `${base}-${attempt}`;
  }

  return `${base}-${Date.now().toString(36)}`;
}

function photoRows(urls: string[], bucket: string): { url: string }[] {
  return urls.filter((url) => isOwnStorageUrl(url, bucket)).map((url) => ({ url }));
}

function nullable(value: string): string | null {
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}

function parseTraits(value: string): { label: string; value: string }[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label, ...rest] = line.split("|");
      return { label: (label ?? "").trim(), value: rest.join("|").trim() };
    })
    .filter((trait) => trait.label && trait.value);
}

function listFrom(value: string): string[] {
  return value
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

/* -------------------------------------------------------------------------- */
/* Applications                                                               */
/* -------------------------------------------------------------------------- */

const APPLICATION_STATUSES = ["pending", "approved", "waitlisted", "declined"] as const;

export async function updateApplicationStatus(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const gate = await staffContext();
  if (!gate.ok) return gate.state;

  const id = fd(formData, "id");
  const status = fd(formData, "status");
  if (!APPLICATION_STATUSES.includes(status as (typeof APPLICATION_STATUSES)[number])) {
    return { ok: false, message: "That is not a status we use." };
  }

  const { error } = await gate.context.supabase
    .from("applications")
    .update({ status })
    .eq("id", id);

  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/applications");
  revalidatePath("/admin");
  return { ok: true, message: `Marked ${status}.` };
}

/* -------------------------------------------------------------------------- */
/* Cats                                                                       */
/* -------------------------------------------------------------------------- */

export async function saveCat(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const gate = await staffContext();
  if (!gate.ok) return gate.state;
  const { supabase } = gate.context;

  const parsed = catSchema.safeParse({
    id: fd(formData, "id"),
    callName: fd(formData, "callName"),
    registeredName: fd(formData, "registeredName"),
    slug: fd(formData, "slug"),
    breed: fd(formData, "breed"),
    role: fd(formData, "role"),
    birthdate: fd(formData, "birthdate"),
    colour: fd(formData, "colour"),
    pattern: fd(formData, "pattern"),
    eyeColour: fd(formData, "eyeColour"),
    weight: fd(formData, "weight"),
    titles: fd(formData, "titles"),
    tica: fd(formData, "tica"),
    cfa: fd(formData, "cfa"),
    summary: fd(formData, "summary"),
    personality: fd(formData, "personality"),
    traits: fd(formData, "traits"),
    hcmScanDate: fd(formData, "hcmScanDate"),
    hcmResult: fd(formData, "hcmResult") || "pending",
    hcmDetail: fd(formData, "hcmDetail"),
    felvStatus: fd(formData, "felvStatus"),
    felvDate: fd(formData, "felvDate"),
    healthPdfUrl: fd(formData, "healthPdfUrl"),
    photos: fd(formData, "photos") || "[]",
    isFeatured: flag(formData, "isFeatured"),
    sortOrder: fd(formData, "sortOrder") || "100",
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: "Check the highlighted fields.",
      errors: fieldErrors(parsed.error),
    };
  }

  const cat = parsed.data;
  const existingId = cat.id || undefined;
  const slug = await uniqueSlug(supabase, "cats", cat.slug, existingId);
  const weight = cat.weight ? Number.parseFloat(cat.weight.replace(/[^0-9.]/g, "")) : Number.NaN;

  if (cat.healthPdfUrl && !isOwnStorageUrl(cat.healthPdfUrl, HEALTH_PDF_BUCKET)) {
    return { ok: false, errors: { healthPdfUrl: "Upload the record through this form." } };
  }

  const payload = {
    slug,
    name: cat.callName,
    registered_name: cat.registeredName,
    breed: cat.breed,
    role: cat.role,
    sex: cat.role === "king" ? "male" : "female",
    birthdate: cat.birthdate,
    color: cat.colour,
    pattern: nullable(cat.pattern),
    eye_colour: nullable(cat.eyeColour),
    weight_kg: Number.isFinite(weight) ? weight : null,
    titles: listFrom(cat.titles),
    registration: { tica: nullable(cat.tica), cfa: nullable(cat.cfa) },
    summary: nullable(cat.summary),
    personality: nullable(cat.personality),
    traits: parseTraits(cat.traits),
    hcm_scan_date: nullable(cat.hcmScanDate),
    hcm_result: cat.hcmResult,
    hcm_detail: nullable(cat.hcmDetail),
    felv_fiv_status: nullable(cat.felvStatus),
    felv_fiv_date: nullable(cat.felvDate),
    health_pdf_url: nullable(cat.healthPdfUrl),
    photos_json: photoRows(cat.photos, CAT_MEDIA_BUCKET),
    is_featured: cat.isFeatured,
    sort_order: cat.sortOrder,
  };

  const { error } = existingId
    ? await supabase.from("cats").update(payload).eq("id", existingId)
    : await supabase.from("cats").insert(payload);

  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/cats");
  revalidatePath("/kings-and-queens");
  revalidatePath(`/kings-and-queens/${slug}`);
  redirect("/admin/cats");
}

export async function deleteCat(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const gate = await staffContext();
  if (!gate.ok) return gate.state;

  const { error } = await gate.context.supabase.from("cats").delete().eq("id", fd(formData, "id"));
  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/cats");
  revalidatePath("/kings-and-queens");
  return { ok: true, message: "Removed." };
}

/* -------------------------------------------------------------------------- */
/* Litters                                                                    */
/* -------------------------------------------------------------------------- */

export async function saveLitter(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const gate = await staffContext();
  if (!gate.ok) return gate.state;
  const { supabase } = gate.context;

  const parsed = litterSchema.safeParse({
    id: fd(formData, "id"),
    title: fd(formData, "title"),
    breed: fd(formData, "breed"),
    birthdate: fd(formData, "birthdate"),
    sireId: fd(formData, "sireId"),
    damId: fd(formData, "damId"),
    status: fd(formData, "status") || "current",
    description: fd(formData, "description"),
    goHomeFrom: fd(formData, "goHomeFrom"),
    photos: fd(formData, "photos") || "[]",
    sortOrder: fd(formData, "sortOrder") || "100",
  });

  if (!parsed.success) {
    return { ok: false, message: "Check the highlighted fields.", errors: fieldErrors(parsed.error) };
  }

  const litter = parsed.data;
  const payload = {
    title: litter.title,
    breed: litter.breed,
    birthdate: litter.birthdate,
    sire_id: litter.sireId || null,
    dam_id: litter.damId || null,
    status: litter.status,
    description: nullable(litter.description),
    go_home_from: nullable(litter.goHomeFrom),
    photos_json: photoRows(litter.photos, CAT_MEDIA_BUCKET),
    sort_order: litter.sortOrder,
  };

  const { error } = litter.id
    ? await supabase.from("litters").update(payload).eq("id", litter.id)
    : await supabase.from("litters").insert(payload);

  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/litters");
  revalidatePath("/kittens");
  revalidatePath("/past-litters");
  redirect("/admin/litters");
}

export async function deleteLitter(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const gate = await staffContext();
  if (!gate.ok) return gate.state;

  const { error } = await gate.context.supabase.from("litters").delete().eq("id", fd(formData, "id"));
  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/litters");
  revalidatePath("/kittens");
  revalidatePath("/past-litters");
  return { ok: true, message: "Litter removed, kittens included." };
}

/* -------------------------------------------------------------------------- */
/* Kittens                                                                    */
/* -------------------------------------------------------------------------- */

const KITTEN_STATUSES = ["available", "under_evaluation", "reserved", "placed"] as const;

export async function saveKitten(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const gate = await staffContext();
  if (!gate.ok) return gate.state;
  const { supabase } = gate.context;

  const parsed = kittenSchema.safeParse({
    id: fd(formData, "id"),
    litterId: fd(formData, "litterId"),
    name: fd(formData, "name"),
    slug: fd(formData, "slug"),
    sex: fd(formData, "sex"),
    colour: fd(formData, "colour"),
    pattern: fd(formData, "pattern"),
    status: fd(formData, "status") || "available",
    temperament: fd(formData, "temperament"),
    notes: fd(formData, "notes"),
    photos: fd(formData, "photos") || "[]",
  });

  if (!parsed.success) {
    return { ok: false, message: "Check the highlighted fields.", errors: fieldErrors(parsed.error) };
  }

  const kitten = parsed.data;
  const slug = await uniqueSlug(supabase, "kittens", kitten.slug || kitten.name, kitten.id || undefined);

  const payload = {
    litter_id: kitten.litterId,
    slug,
    name: kitten.name,
    sex: kitten.sex,
    color: kitten.colour,
    pattern: nullable(kitten.pattern),
    status: kitten.status,
    temperament: nullable(kitten.temperament),
    notes: nullable(kitten.notes),
    photos_json: photoRows(kitten.photos, CAT_MEDIA_BUCKET),
  };

  const { error } = kitten.id
    ? await supabase.from("kittens").update(payload).eq("id", kitten.id)
    : await supabase.from("kittens").insert(payload);

  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/litters");
  revalidatePath(`/admin/litters/${kitten.litterId}`);
  revalidatePath("/kittens");
  revalidatePath("/apply");
  redirect(`/admin/litters/${kitten.litterId}`);
}

export async function setKittenStatus(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const gate = await staffContext();
  if (!gate.ok) return gate.state;

  const status = fd(formData, "status");
  if (!KITTEN_STATUSES.includes(status as (typeof KITTEN_STATUSES)[number])) {
    return { ok: false, message: "That is not a kitten status we use." };
  }

  const { error } = await gate.context.supabase
    .from("kittens")
    .update({ status })
    .eq("id", fd(formData, "id"));

  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/litters");
  revalidatePath("/kittens");
  return { ok: true, message: "Status updated." };
}

export async function deleteKitten(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const gate = await staffContext();
  if (!gate.ok) return gate.state;

  const { error } = await gate.context.supabase.from("kittens").delete().eq("id", fd(formData, "id"));
  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/litters");
  revalidatePath("/kittens");
  return { ok: true, message: "Kitten removed." };
}

/* -------------------------------------------------------------------------- */
/* Reviews                                                                    */
/* -------------------------------------------------------------------------- */

export async function saveReview(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const gate = await staffContext();
  if (!gate.ok) return gate.state;
  const { supabase } = gate.context;

  const parsed = reviewSchema.safeParse({
    id: fd(formData, "id"),
    clientName: fd(formData, "clientName"),
    location: fd(formData, "location"),
    kittenName: fd(formData, "kittenName"),
    breed: fd(formData, "breed"),
    rating: fd(formData, "rating") || undefined,
    content: fd(formData, "content"),
    mediaUrl: fd(formData, "mediaUrl"),
    mediaType: fd(formData, "mediaType"),
    status: fd(formData, "status") || "pending",
  });

  if (!parsed.success) {
    return { ok: false, message: "Check the highlighted fields.", errors: fieldErrors(parsed.error) };
  }

  const review = parsed.data;
  if (review.mediaUrl && !isOwnStorageUrl(review.mediaUrl, REVIEW_MEDIA_BUCKET)) {
    return { ok: false, errors: { mediaUrl: "Upload the media through this form." } };
  }

  const payload = {
    client_name: review.clientName,
    location: nullable(review.location),
    kitten_name: nullable(review.kittenName),
    breed: review.breed || null,
    rating: review.rating ?? null,
    content: review.content,
    media_url: nullable(review.mediaUrl),
    media_type: review.mediaType || null,
    status: review.status,
  };

  const { error } = review.id
    ? await supabase.from("reviews").update(payload).eq("id", review.id)
    : await supabase.from("reviews").insert(payload);

  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/reviews");
  revalidatePath("/reviews");
  redirect("/admin/reviews");
}

export async function setReviewStatus(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const gate = await staffContext();
  if (!gate.ok) return gate.state;

  const status = fd(formData, "status");
  if (status !== "pending" && status !== "published") {
    return { ok: false, message: "That is not a review status we use." };
  }

  const { error } = await gate.context.supabase
    .from("reviews")
    .update({ status })
    .eq("id", fd(formData, "id"));

  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/reviews");
  revalidatePath("/reviews");
  return { ok: true, message: status === "published" ? "Published." : "Unpublished." };
}

export async function deleteReview(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const gate = await staffContext();
  if (!gate.ok) return gate.state;

  const { error } = await gate.context.supabase.from("reviews").delete().eq("id", fd(formData, "id"));
  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/reviews");
  revalidatePath("/reviews");
  return { ok: true, message: "Review removed." };
}

/* -------------------------------------------------------------------------- */
/* Care guides                                                                */
/* -------------------------------------------------------------------------- */

export async function saveGuide(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const gate = await staffContext();
  if (!gate.ok) return gate.state;
  const { supabase } = gate.context;

  const parsed = guideSchema.safeParse({
    id: fd(formData, "id"),
    title: fd(formData, "title"),
    slug: fd(formData, "slug"),
    breed: fd(formData, "breed"),
    category: fd(formData, "category"),
    excerpt: fd(formData, "excerpt"),
    content: fd(formData, "content"),
    coverUrl: fd(formData, "coverUrl"),
    readTime: fd(formData, "readTime"),
    vetReviewed: flag(formData, "vetReviewed"),
    publish: flag(formData, "publish"),
    sortOrder: fd(formData, "sortOrder") || "100",
  });

  if (!parsed.success) {
    return { ok: false, message: "Check the highlighted fields.", errors: fieldErrors(parsed.error) };
  }

  const guide = parsed.data;
  if (guide.coverUrl && !isOwnStorageUrl(guide.coverUrl, CAT_MEDIA_BUCKET)) {
    return { ok: false, errors: { coverUrl: "Upload the cover through this form." } };
  }

  const existingId = guide.id || undefined;
  const slug = await uniqueSlug(supabase, "care_guides", guide.slug || guide.title, existingId);

  let publishedAt: string | null = null;
  if (existingId) {
    const { data } = await supabase
      .from("care_guides")
      .select("published_at")
      .eq("id", existingId)
      .maybeSingle();
    publishedAt = (data as { published_at?: string | null } | null)?.published_at ?? null;
  }

  const payload = {
    slug,
    title: guide.title,
    breed: guide.breed || null,
    category: nullable(guide.category),
    excerpt: nullable(guide.excerpt),
    content_mdx: guide.content,
    cover_image_url: nullable(guide.coverUrl),
    read_time: nullable(guide.readTime),
    vet_reviewed: guide.vetReviewed,
    sort_order: guide.sortOrder,
    published_at: guide.publish ? (publishedAt ?? new Date().toISOString().slice(0, 10)) : null,
  };

  const { error } = existingId
    ? await supabase.from("care_guides").update(payload).eq("id", existingId)
    : await supabase.from("care_guides").insert(payload);

  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/guides");
  revalidatePath("/care-guides");
  revalidatePath(`/care-guides/${slug}`);
  redirect("/admin/guides");
}

export async function deleteGuide(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const gate = await staffContext();
  if (!gate.ok) return gate.state;

  const { error } = await gate.context.supabase.from("care_guides").delete().eq("id", fd(formData, "id"));
  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin/guides");
  revalidatePath("/care-guides");
  return { ok: true, message: "Guide removed." };
}
