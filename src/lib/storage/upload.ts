"use client";

import { getBrowserSupabase } from "@/lib/supabase/browser";
import { watermarkImage, type WatermarkMode } from "@/lib/watermark";

import { CAT_MEDIA_BUCKET, HEALTH_PDF_BUCKET, REVIEW_MEDIA_BUCKET } from "./urls";

export type UploadResult = {
  url: string;
  path: string;
  bytes: number;
  width?: number;
  height?: number;
  watermark: boolean;
};

const MAX_PDF_BYTES = 20 * 1024 * 1024;
const MAX_VIDEO_BYTES = 60 * 1024 * 1024;

function slugSegment(value: string): string {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return slug || "photo";
}

function stamp(): string {
  return new Date().toISOString().replace(/[-:.TZ]/g, "").slice(0, 14);
}

async function upload(
  bucket: string,
  path: string,
  body: Blob,
  contentType: string,
): Promise<{ url: string; path: string; bytes: number }> {
  const supabase = getBrowserSupabase();
  if (!supabase) throw new Error("Storage is not connected on this deployment yet.");

  const { error } = await supabase.storage.from(bucket).upload(path, body, {
    contentType,
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return { url: data.publicUrl, path, bytes: body.size };
}

/** Upload an already-watermarked blob (the preview the breeder approved). */
export async function uploadImageBlob(
  blob: Blob,
  extension: "webp" | "jpg",
  folder: string,
  bucket: string = CAT_MEDIA_BUCKET,
): Promise<UploadResult> {
  const path = `${slugSegment(folder)}/${stamp()}-${Math.random().toString(36).slice(2, 8)}.${extension}`;
  const uploaded = await upload(bucket, path, blob, blob.type || "image/webp");
  return { ...uploaded, watermark: true };
}

/**
 * Watermark on the canvas, then upload the finished WebP. The original never
 * leaves the browser, so an unmarked copy cannot be recovered from storage.
 */
export async function uploadWatermarkedPhoto(
  file: File,
  folder: string,
  options: { bucket?: string; mode?: WatermarkMode } = {},
): Promise<UploadResult> {
  const bucket = options.bucket ?? CAT_MEDIA_BUCKET;
  const marked = await watermarkImage(file, { mode: options.mode ?? "both" });
  const uploaded = await uploadImageBlob(marked.blob, marked.extension, folder, bucket);

  return {
    ...uploaded,
    width: marked.width,
    height: marked.height,
  };
}

export async function uploadHealthPdf(file: File, folder: string): Promise<UploadResult> {
  if (file.type !== "application/pdf") throw new Error("Health records must be PDF files.");
  if (file.size > MAX_PDF_BYTES) throw new Error("That PDF is larger than 20 MB.");

  const name = slugSegment(file.name.replace(/\.pdf$/i, ""));
  const path = `${slugSegment(folder)}/${stamp()}-${name}.pdf`;
  const uploaded = await upload(HEALTH_PDF_BUCKET, path, file, "application/pdf");

  return { ...uploaded, watermark: false };
}

/** Testimonial media: photos are watermarked, video is uploaded untouched. */
export async function uploadReviewMedia(file: File, folder: string): Promise<UploadResult> {
  if (file.type.startsWith("image/")) {
    return uploadWatermarkedPhoto(file, folder, { bucket: REVIEW_MEDIA_BUCKET });
  }

  if (file.type.startsWith("video/")) {
    if (file.size > MAX_VIDEO_BYTES) throw new Error("That video is larger than 60 MB.");
    const extension = file.type.split("/")[1]?.replace(/[^a-z0-9]/g, "") || "mp4";
    const path = `${slugSegment(folder)}/${stamp()}-${Math.random().toString(36).slice(2, 8)}.${extension}`;
    const uploaded = await upload(REVIEW_MEDIA_BUCKET, path, file, file.type);
    return { ...uploaded, watermark: false };
  }

  throw new Error("Upload a photo or a video.");
}
