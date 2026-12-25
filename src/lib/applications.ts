import { getSupabase, getSupabaseAdmin } from "@/lib/supabase/client";
import type { ApplicationInput } from "@/lib/validation/application";

export type StoreResult = { ok: true; id: string } | { ok: false; error: string };

/** The catalogue is read through the anon client; ids are uuid strings. */
export async function resolveKittenId(slug: string | undefined): Promise<string | null> {
  if (!slug) return null;
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data } = await supabase.from("kittens").select("id").eq("slug", slug).maybeSingle();
  return (data as { id?: string } | null)?.id ?? null;
}

export async function storeApplication(
  application: ApplicationInput,
  kittenId: string | null,
  userId: string,
): Promise<StoreResult> {
  const supabase = getSupabaseAdmin() ?? getSupabase();
  if (!supabase) return { ok: false, error: "Supabase is not configured" };

  const { data, error } = await supabase
    .from("applications")
    .insert({
      user_id: userId,
      kitten_id: kittenId,
      kitten_preference: application.kittenPreference || null,
      breed_preference: application.breedPreference,
      applicant_name: application.applicantName,
      email: application.email,
      phone: application.phone || null,
      location: application.location,
      household_members: application.householdMembers || null,
      home_type: application.homeType ?? null,
      landlord_approval: application.landlordApproval ?? null,
      has_other_pets: application.hasOtherPets,
      other_pets_details: application.otherPetsDetails || null,
      vet_reference: application.vetReference || null,
      breed_experience: application.breedExperience || null,
      timeline: application.timeline ?? null,
      breeding_rights: application.breedingRights,
      indoor_only_agreement: application.indoorOnlyAgreement,
      no_declaw_agreement: application.noDeclawAgreement,
      spay_neuter_agreement: application.spayNeuterAgreement,
      vet_exam_agreement: application.vetExamAgreement,
      lifetime_return_agreement: application.lifetimeReturnAgreement,
      referral_source: application.referralSource || null,
      message: application.message || null,
      status: "pending",
    })
    .select("id")
    .maybeSingle();

  if (error) return { ok: false, error: error.message };
  const id = (data as { id?: string } | null)?.id;
  return id ? { ok: true, id } : { ok: false, error: "Insert returned no id" };
}
