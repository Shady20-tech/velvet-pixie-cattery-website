import { NextResponse } from "next/server";

import { getViewer } from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Who is signed in, for the header link. Kept out of the layout on purpose: a
 * cookie read there would opt every marketing page out of static rendering.
 */
export async function GET() {
  const viewer = await getViewer();

  return NextResponse.json(
    { signedIn: Boolean(viewer), isStaff: Boolean(viewer?.isStaff) },
    { headers: { "cache-control": "no-store" } },
  );
}
