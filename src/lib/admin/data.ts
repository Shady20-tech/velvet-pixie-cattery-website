import { createServerSupabase } from "@/lib/supabase/server";

export type AdminApplication = {
  id: string;
  applicant_name: string;
  email: string;
  phone: string | null;
  location: string;
  kitten_preference: string | null;
  breed_preference: string | null;
  timeline: string | null;
  household_members: string | null;
  home_type: string | null;
  other_pets_details: string | null;
  vet_reference: string | null;
  breed_experience: string | null;
  message: string | null;
  breeding_rights: boolean;
  status: "pending" | "approved" | "waitlisted" | "declined";
  created_at: string;
};

export type AdminCat = {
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
  hcm_scan_date: string | null;
  hcm_result: string | null;
  hcm_detail: string | null;
  felv_fiv_status: string | null;
  felv_fiv_date: string | null;
  health_pdf_url: string | null;
  photos_json: unknown;
  is_featured: boolean;
  sort_order: number;
};

export type AdminLitter = {
  id: string;
  title: string;
  breed: string;
  birthdate: string;
  sire_id: string | null;
  dam_id: string | null;
  status: string;
  description: string | null;
  go_home_from: string | null;
  photos_json: unknown;
  sort_order: number;
};

export type AdminKitten = {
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

export type AdminReview = {
  id: string;
  client_name: string;
  location: string | null;
  kitten_name: string | null;
  breed: string | null;
  rating: number | null;
  content: string;
  media_url: string | null;
  media_type: string | null;
  status: string;
  created_at: string;
};

export type AdminGuide = {
  id: string;
  slug: string;
  title: string;
  breed: string | null;
  category: string | null;
  excerpt: string | null;
  content_mdx: string;
  cover_image_url: string | null;
  read_time: string | null;
  vet_reviewed: boolean;
  sort_order: number;
  published_at: string | null;
};

export type DashboardSummary = {
  applications: { pending: number; approved: number; waitlisted: number; declined: number };
  kittensAvailable: number;
  cats: number;
  reviewsPending: number;
  guidesPublished: number;
  guidesDraft: number;
  recent: AdminApplication[];
};

const APPLICATION_COLUMNS =
  "id, applicant_name, email, phone, location, kitten_preference, breed_preference, timeline, household_members, home_type, other_pets_details, vet_reference, breed_experience, message, breeding_rights, status, created_at";

async function client() {
  return createServerSupabase();
}

export async function listApplications(status?: string): Promise<AdminApplication[]> {
  const supabase = await client();
  if (!supabase) return [];

  let query = supabase
    .from("applications")
    .select(APPLICATION_COLUMNS)
    .order("created_at", { ascending: false })
    .limit(300);

  if (status && status !== "all") query = query.eq("status", status);

  const { data, error } = await query;
  if (error) {
    console.error("[admin] listApplications", error.message);
    return [];
  }
  return (data ?? []) as AdminApplication[];
}

export async function dashboardSummary(): Promise<DashboardSummary> {
  const supabase = await client();
  const empty: DashboardSummary = {
    applications: { pending: 0, approved: 0, waitlisted: 0, declined: 0 },
    kittensAvailable: 0,
    cats: 0,
    reviewsPending: 0,
    guidesPublished: 0,
    guidesDraft: 0,
    recent: [],
  };
  if (!supabase) return empty;

  const [pending, approved, waitlisted, declined, kittensAvailable, cats, reviewsPending, guidesPublished, guidesDraft, recent] =
    await Promise.all([
      supabase.from("applications").select("id", { count: "exact", head: true }).eq("status", "pending"),
      supabase.from("applications").select("id", { count: "exact", head: true }).eq("status", "approved"),
      supabase.from("applications").select("id", { count: "exact", head: true }).eq("status", "waitlisted"),
      supabase.from("applications").select("id", { count: "exact", head: true }).eq("status", "declined"),
      supabase.from("kittens").select("id", { count: "exact", head: true }).eq("status", "available"),
      supabase.from("cats").select("id", { count: "exact", head: true }),
      supabase.from("reviews").select("id", { count: "exact", head: true }).eq("status", "pending"),
      supabase.from("care_guides").select("id", { count: "exact", head: true }).not("published_at", "is", null),
      supabase.from("care_guides").select("id", { count: "exact", head: true }).is("published_at", null),
      supabase
        .from("applications")
        .select(APPLICATION_COLUMNS)
        .order("created_at", { ascending: false })
        .limit(5),
    ]);

  return {
    applications: {
      pending: pending.count ?? 0,
      approved: approved.count ?? 0,
      waitlisted: waitlisted.count ?? 0,
      declined: declined.count ?? 0,
    },
    kittensAvailable: kittensAvailable.count ?? 0,
    cats: cats.count ?? 0,
    reviewsPending: reviewsPending.count ?? 0,
    guidesPublished: guidesPublished.count ?? 0,
    guidesDraft: guidesDraft.count ?? 0,
    recent: (recent.data ?? []) as AdminApplication[],
  };
}

export async function listCats(): Promise<AdminCat[]> {
  const supabase = await client();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("cats")
    .select("*")
    .order("role", { ascending: true })
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    console.error("[admin] listCats", error.message);
    return [];
  }
  return (data ?? []) as AdminCat[];
}

export async function getCatById(id: string): Promise<AdminCat | null> {
  const supabase = await client();
  if (!supabase) return null;

  const { data, error } = await supabase.from("cats").select("*").eq("id", id).maybeSingle();
  if (error) {
    console.error("[admin] getCatById", error.message);
    return null;
  }
  return (data as AdminCat | null) ?? null;
}

export async function listLitters(): Promise<AdminLitter[]> {
  const supabase = await client();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("litters")
    .select("*")
    .order("birthdate", { ascending: false });

  if (error) {
    console.error("[admin] listLitters", error.message);
    return [];
  }
  return (data ?? []) as AdminLitter[];
}

export async function getLitterById(id: string): Promise<AdminLitter | null> {
  const supabase = await client();
  if (!supabase) return null;

  const { data, error } = await supabase.from("litters").select("*").eq("id", id).maybeSingle();
  if (error) {
    console.error("[admin] getLitterById", error.message);
    return null;
  }
  return (data as AdminLitter | null) ?? null;
}

export async function listKittens(litterId: string): Promise<AdminKitten[]> {
  const supabase = await client();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("kittens")
    .select("*")
    .eq("litter_id", litterId)
    .order("name", { ascending: true });

  if (error) {
    console.error("[admin] listKittens", error.message);
    return [];
  }
  return (data ?? []) as AdminKitten[];
}

export async function listReviews(): Promise<AdminReview[]> {
  const supabase = await client();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(300);

  if (error) {
    console.error("[admin] listReviews", error.message);
    return [];
  }
  return (data ?? []) as AdminReview[];
}

export async function listGuides(): Promise<AdminGuide[]> {
  const supabase = await client();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("care_guides")
    .select("*")
    .order("published_at", { ascending: false, nullsFirst: true })
    .order("title", { ascending: true });

  if (error) {
    console.error("[admin] listGuides", error.message);
    return [];
  }
  return (data ?? []) as AdminGuide[];
}

export async function getGuideById(id: string): Promise<AdminGuide | null> {
  const supabase = await client();
  if (!supabase) return null;

  const { data, error } = await supabase.from("care_guides").select("*").eq("id", id).maybeSingle();
  if (error) {
    console.error("[admin] getGuideById", error.message);
    return null;
  }
  return (data as AdminGuide | null) ?? null;
}

/** Photo URLs from a `photos_json` column, whether stored as strings or objects. */
export function photoUrls(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (typeof item === "string") return item;
      if (item && typeof item === "object" && "url" in item) {
        const url = (item as { url?: unknown }).url;
        return typeof url === "string" ? url : null;
      }
      return null;
    })
    .filter((url): url is string => Boolean(url));
}
