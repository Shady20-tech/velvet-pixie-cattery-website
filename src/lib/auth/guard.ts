import { NextResponse } from "next/server";

import { getViewer, type Viewer } from "@/lib/auth/session";
import { siteConfig } from "@/lib/site";

export type VisitorGate = { ok: true; viewer: Viewer } | { ok: false; response: NextResponse };

/**
 * Server-side gate for every public form. The UI hides the form, but this is
 * what actually stops a signed-out request: no session, no submission.
 */
export async function requireConfirmedVisitor(): Promise<VisitorGate> {
  const viewer = await getViewer();

  if (!viewer) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          ok: false,
          code: "unauthenticated",
          message: "Please sign in or create an account before sending this.",
        },
        { status: 401 },
      ),
    };
  }

  if (!viewer.emailConfirmed) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          ok: false,
          code: "email-unconfirmed",
          message: `Confirm the link we sent to ${viewer.email}, then send this again. If it never arrived, write to ${siteConfig.emails.hello}.`,
        },
        { status: 403 },
      ),
    };
  }

  return { ok: true, viewer };
}
