import { serverEnv } from "@/lib/env";

export type OutgoingEmail = {
  from: string;
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
};

type ResendResponse = { id?: string; message?: string; name?: string };

export type SendResult = { ok: true; id: string } | { ok: false; error: string };

/** Sends through Resend's REST API; no SDK, no extra dependency. */
export async function sendEmail(email: OutgoingEmail): Promise<SendResult> {
  if (!serverEnv.resendApiKey) {
    return { ok: false, error: "RESEND_API_KEY is not configured" };
  }

  try {
    const response = await fetch(process.env.RESEND_BASE_URL ?? "https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${serverEnv.resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: email.from,
        to: email.to,
        reply_to: email.replyTo,
        subject: email.subject,
        html: email.html,
        text: email.text,
      }),
    });

    const payload = (await response.json().catch(() => ({}))) as ResendResponse;

    if (!response.ok) {
      return { ok: false, error: payload.message ?? `Resend responded ${response.status}` };
    }

    return { ok: true, id: payload.id ?? "sent" };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Resend request failed" };
  }
}
