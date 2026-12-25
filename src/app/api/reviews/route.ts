import { NextResponse } from "next/server";

import { requireConfirmedVisitor } from "@/lib/auth/guard";
import { reviewNotification } from "@/lib/email/templates";
import { sendEmail } from "@/lib/email/resend";
import { isFormspreeConfigured, isResendConfigured, serverEnv } from "@/lib/env";
import { forwardToFormspree } from "@/lib/formspree";
import { clientKey, rateLimit, referenceCode } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site";
import { getSupabase } from "@/lib/supabase/client";
import { fieldErrors } from "@/lib/validation/application";
import { reviewSchema } from "@/lib/validation/review";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function storeReview(review: ReturnType<typeof reviewSchema.parse>, userId: string) {
  const supabase = getSupabase();
  if (!supabase) return { ok: false as const, error: "Supabase is not configured" };

  const { error } = await supabase.from("reviews").insert({
    user_id: userId,
    client_name: review.name,
    contact_email: review.email,
    location: `${review.city}, ${review.state.toUpperCase()}`,
    kitten_name: review.kitten,
    content: review.quote,
    media_type: review.format === "none" ? null : review.format,
    status: "pending",
  });

  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const };
}

export async function POST(request: Request) {
  const gate = await requireConfirmedVisitor();
  if (!gate.ok) return gate.response;

  const body: unknown = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json(
      { ok: false, message: "We could not read that review. Please try again." },
      { status: 400 },
    );
  }

  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and send it again.",
        errors: fieldErrors(parsed.error),
      },
      { status: 422 },
    );
  }

  const review = parsed.data;
  if (review.website) {
    return NextResponse.json({ ok: true, reference: "VP-RECEIVED", delivered: [] });
  }

  const limit = rateLimit(`reviews:${clientKey(request)}`, 3, 10 * 60_000);
  if (!limit.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: `Too many submissions from this connection. Try again in ${Math.ceil(
          limit.retryAfterSeconds / 60,
        )} minutes, or email ${siteConfig.emails.hello}.`,
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const reference = referenceCode("REV");
  const delivered: string[] = [];
  const failures: string[] = [];

  const stored = await storeReview(review, gate.viewer.id);
  if (stored.ok) delivered.push("database");
  else failures.push(`database: ${stored.error}`);

  if (isResendConfigured()) {
    const sent = await sendEmail(reviewNotification(review, reference));
    if (sent.ok) delivered.push("inbox notification");
    else failures.push(`inbox notification: ${sent.error}`);
  }

  if (isFormspreeConfigured()) {
    const forwarded = await forwardToFormspree(serverEnv.formspreeEnquiryFormId, {
      _subject: `Review pending approval — ${review.name} (${reference})`,
      reference,
      name: review.name,
      email: review.email,
      location: `${review.city}, ${review.state.toUpperCase()}`,
      kitten: review.kitten,
      media: review.format,
      review: review.quote,
    });
    if (forwarded.ok) delivered.push("formspree");
    else failures.push(`formspree: ${forwarded.error}`);
  }

  if (delivered.length === 0) {
    console.error("[reviews] no delivery channel accepted the review", { reference, failures });
    return NextResponse.json(
      {
        ok: false,
        message: `The review form is not connected yet. Please email ${siteConfig.emails.hello} and we will add it by hand.`,
      },
      { status: 503 },
    );
  }

  if (failures.length) console.warn("[reviews] partial delivery", { reference, delivered, failures });

  return NextResponse.json({ ok: true, reference, delivered });
}
