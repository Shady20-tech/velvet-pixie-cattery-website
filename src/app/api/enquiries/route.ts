import { NextResponse } from "next/server";

import { requireConfirmedVisitor } from "@/lib/auth/guard";
import { enquiryConfirmation, enquiryNotification } from "@/lib/email/templates";
import { sendEmail } from "@/lib/email/resend";
import { isFormspreeConfigured, isResendConfigured, serverEnv } from "@/lib/env";
import { forwardToFormspree } from "@/lib/formspree";
import { clientKey, rateLimit, referenceCode } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site";
import { enquirySchema, fieldErrors } from "@/lib/validation/enquiry";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 16_000;

export async function POST(request: Request) {
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BYTES) {
    return NextResponse.json({ ok: false, message: "That submission is too large." }, { status: 413 });
  }

  const gate = await requireConfirmedVisitor();
  if (!gate.ok) return gate.response;

  const body: unknown = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json(
      { ok: false, message: "We could not read that message. Please try again." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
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

  const enquiry = parsed.data;
  if (enquiry.website) {
    return NextResponse.json({ ok: true, reference: "VP-RECEIVED", delivered: [] });
  }

  const limit = rateLimit(`enquiries:${clientKey(request)}`, 5, 10 * 60_000);
  if (!limit.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: `Too many messages from this connection. Try again in ${Math.ceil(
          limit.retryAfterSeconds / 60,
        )} minutes, or email ${siteConfig.emails.hello}.`,
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const reference = referenceCode("ENQ");
  const delivered: string[] = [];
  const failures: string[] = [];

  if (isFormspreeConfigured()) {
    const forwarded = await forwardToFormspree(serverEnv.formspreeEnquiryFormId, {
      _subject: `Enquiry — ${enquiry.name} (${reference})`,
      reference,
      name: enquiry.name,
      email: enquiry.email,
      topic: enquiry.topic,
      delivery_preference: enquiry.deliveryPreference ?? "Not given",
      message: enquiry.message,
    });
    if (forwarded.ok) delivered.push("formspree");
    else failures.push(forwarded.error);
  }

  if (isResendConfigured()) {
    const [confirmation, notification] = await Promise.all([
      sendEmail(enquiryConfirmation(enquiry)),
      sendEmail(enquiryNotification(enquiry)),
    ]);
    if (confirmation.ok) delivered.push("sender confirmation");
    else failures.push(`sender confirmation: ${confirmation.error}`);
    if (notification.ok) delivered.push("inbox notification");
    else failures.push(`inbox notification: ${notification.error}`);
  }

  if (delivered.length === 0) {
    console.error("[enquiries] no delivery channel accepted the message", { reference, failures });
    return NextResponse.json(
      {
        ok: false,
        message: `The form is not connected yet. Please email ${siteConfig.emails.hello} and we will answer there.`,
      },
      { status: 503 },
    );
  }

  if (failures.length) console.warn("[enquiries] partial delivery", { reference, delivered, failures });

  return NextResponse.json({ ok: true, reference, delivered });
}
