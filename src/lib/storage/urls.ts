import { publicEnv } from "@/lib/env";

/** Keep in step with DEMO_MEDIA_PREFIX; this file is imported by client code. */
const DEMO_MEDIA_PREFIX = "/api/media";

export const CAT_MEDIA_BUCKET = "cat-media";
export const HEALTH_PDF_BUCKET = "health-pdfs";
export const REVIEW_MEDIA_BUCKET = "review-media";

/**
 * Server-side check that a URL handed back by the browser really points at our
 * own storage or our own public files. A form field is attacker-controlled, so
 * the admin actions never trust a URL they did not expect.
 */
export function isOwnStorageUrl(value: string, bucket: string): boolean {
  const demoPrefix = `${DEMO_MEDIA_PREFIX}/${bucket}/`;
  if (value.startsWith(demoPrefix)) return value.length > demoPrefix.length;

  // Seeded photos and anything we ship in /public are same-origin paths.
  if (value.startsWith("/") && !value.startsWith("//")) return true;

  if (!publicEnv.supabaseUrl) return false;
  const prefix = `${publicEnv.supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/${bucket}/`;
  return value.startsWith(prefix) && value.length > prefix.length;
}
