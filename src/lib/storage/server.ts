import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { getSupabaseAdmin } from "@/lib/supabase/client";

export const MEDIA_BUCKETS = ["cat-media", "review-media", "health-pdfs"] as const;
export type MediaBucket = (typeof MEDIA_BUCKETS)[number];

/** Where the demo build keeps uploads. Wiped by hand, not by a rebuild. */
export const DEMO_MEDIA_DIR = path.join(process.cwd(), ".demo-media");
export const DEMO_MEDIA_PREFIX = "/api/media";

export function isMediaBucket(value: string): value is MediaBucket {
  return (MEDIA_BUCKETS as readonly string[]).includes(value);
}

/**
 * The demo server has no Supabase Storage, so uploads land on disk and are
 * served back through /api/media. Set DEMO_MODE=1 to switch.
 */
export function isDemoStorage(): boolean {
  return process.env.DEMO_MODE === "1";
}

export type StoredObject = { url: string; path: string; bytes: number };

export async function putObject(
  bucket: MediaBucket,
  objectPath: string,
  body: Buffer,
  contentType: string,
): Promise<StoredObject> {
  if (isDemoStorage()) {
    const target = path.join(DEMO_MEDIA_DIR, bucket, objectPath);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, body);
    return { url: `${DEMO_MEDIA_PREFIX}/${bucket}/${objectPath}`, path: objectPath, bytes: body.length };
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) throw new Error("Storage is not connected on this deployment yet.");

  const { error } = await supabase.storage.from(bucket).upload(objectPath, body, {
    contentType,
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from(bucket).getPublicUrl(objectPath);
  return { url: data.publicUrl, path: objectPath, bytes: body.length };
}
