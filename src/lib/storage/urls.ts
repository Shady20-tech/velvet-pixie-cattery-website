import { publicEnv } from "@/lib/env";

export const CAT_MEDIA_BUCKET = "cat-media";
export const HEALTH_PDF_BUCKET = "health-pdfs";
export const REVIEW_MEDIA_BUCKET = "review-media";

/**
 * Server-side check that a URL handed back by the browser really points at our
 * own public storage. A form field is attacker-controlled, so the admin actions
 * never trust a URL they did not expect.
 */
export function isOwnStorageUrl(value: string, bucket: string): boolean {
  if (!publicEnv.supabaseUrl) return false;
  const prefix = `${publicEnv.supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/${bucket}/`;
  return value.startsWith(prefix) && value.length > prefix.length;
}
