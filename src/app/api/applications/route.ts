import { NextResponse } from "next/server";

import { storeApplication, resolveKittenId } from "@/lib/applications";
import { requireConfirmedVisitor } from "@/lib/auth/guard";
import { applicationConfirmation, applicationNotification } from "@/lib/email/templates";
import { sendEmail } from "@/lib/email/resend";
import { isFormspreeConfigured, isResendConfigured, serverEnv } from "@/lib/env";
import { forwardToFormspree } from "@/lib/formspree";
import { clientKey, rateLimit, referenceCode } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site";
import { applicationSchema, fieldErrors } from "@/lib/validation/application";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 32_000;

function payloadForFormspree(
  application: ReturnType<typeof applicationSchema.parse>,
  reference: string,
  kittenId: string | null,
) {
  return {
    _subject: `Kitten application — ${application.applicantName} (${reference})`,
    reference,
    name: application.applicantName,
    email: application.email,
    phone: application.phone || "Not given",
    location: application.location,
    home_type: application.homeType ?? "Not given",
    landlord_approval: application.landlordApproval ?? "Not applicable",
    household: application.householdMembers || "Not given",
    other_pets: application.hasOtherPets ? application.otherPetsDetails || "Yes" : "No",
    vet_reference: application.vetReference || "Not given",
    breed_experience: application.breedExperience || "Not given",
    breed_preference: application.breedPreference,
    kitten_preference: application.kittenPreference || "Waitlist",
    kitten_id: kittenId,
    timeline: application.timeline ?? "Not given",
    breeding_rights: application.breedingRights ? "Interested" : "Pet placement",
    referral_source: application.referralSource || "Not given",
    message: application.message || "Not given",
    indoor_only_agreement: application.indoorOnlyAgreement,
    no_declaw_agreement: application.noDeclawAgreement,
    spay_neuter_agreement: application.spayNeuterAgreement,
    vet_exam_agreement: application.vetExamAgreement,
    lifetime_return_agreement: application.lifetimeReturnAgreement,
  };
}

export async function POST(request: Request) {
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BYTES) {
    return NextResponse.json(
      { ok: false, message: "That submission is too large." },
      { status: 413 },
    );
  }

  const gate = await requireConfirmedVisitor();
  if (!gate.ok) return gate.response;

  const body: unknown = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json(
      { ok: false, message: "We could not read that submission. Please try again." },
      { status: 400 },
    );
  }

  const parsed = applicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted answers and send it again.",
        errors: fieldErrors(parsed.error),
      },
      { status: 422 },
    );
  }

  const application = parsed.data;

  // Honeypot hit: answer as if it worked so the bot does not retry.
  if (application.website) {
    return NextResponse.json({ ok: true, reference: "VP-RECEIVED", delivered: [] });
  }

  const limit = rateLimit(`applications:${clientKey(request)}`, 4, 10 * 60_000);
  if (!limit.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: `Too many attempts from this connection. Try again in ${Math.ceil(
          limit.retryAfterSeconds / 60,
        )} minutes, or email ${siteConfig.emails.adoptions}.`,
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const reference = referenceCode();
  const kittenSlug = application.kittenPreference?.match(/^[a-z0-9-]+$/)?.[0];
  const kittenId = kittenSlug ? await resolveKittenId(kittenSlug) : null;

  const delivered: string[] = [];
  const failures: string[] = [];

  const stored = await storeApplication(application, kittenId, gate.viewer.id);
  if (stored.ok) delivered.push("database");
  else failures.push(`database: ${stored.error}`);

  if (isFormspreeConfigured()) {
    const forwarded = await forwardToFormspree(
      serverEnv.formspreeFormId,
      payloadForFormspree(application, reference, kittenId),
    );
    if (forwarded.ok) delivered.push("formspree");
    else failures.push(forwarded.error);
  }

  if (isResendConfigured()) {
    const [confirmation, notification] = await Promise.all([
      sendEmail(applicationConfirmation(application)),
      sendEmail(applicationNotification(application, { reference, kittenSlug })),
    ]);

    if (confirmation.ok) delivered.push("applicant email");
    else failures.push(`applicant email: ${confirmation.error}`);

    if (notification.ok) delivered.push("breeder email");
    else failures.push(`breeder email: ${notification.error}`);
  }

  if (delivered.length === 0) {
    console.error("[applications] no delivery channel accepted the application", { reference, failures });
    return NextResponse.json(
      {
        ok: false,
        message: `The form is not connected yet. Please email ${siteConfig.emails.adoptions} and we will pick it up from there.`,
      },
      { status: 503 },
    );
  }

  if (failures.length) {
    console.warn("[applications] partial delivery", { reference, delivered, failures });
  }

  return NextResponse.json({ ok: true, reference, delivered });
}
