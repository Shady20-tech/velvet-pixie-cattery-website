/**
 * Formspree delivery. The forms dossier lives in the cattery inbox, so this is
 * the channel that must keep working even when Resend or Supabase are down.
 */
export type FormspreeResult = { ok: true } | { ok: false; error: string };

// Overridable so the delivery path can be exercised against a local stub.
const ENDPOINT = process.env.FORMSPREE_BASE_URL ?? "https://formspree.io/f";

export async function forwardToFormspree(
  formId: string,
  payload: Record<string, unknown>,
): Promise<FormspreeResult> {
  if (!/^[A-Za-z0-9]{6,20}$/.test(formId)) {
    return { ok: false, error: "FORMSPREE_FORM_ID is not a valid form id" };
  }

  try {
    const response = await fetch(`${ENDPOINT}/${formId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      return { ok: false, error: `Formspree responded ${response.status}${detail ? `: ${detail.slice(0, 200)}` : ""}` };
    }

    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Formspree request failed" };
  }
}
