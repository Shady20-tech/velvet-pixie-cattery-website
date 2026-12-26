import { NextResponse } from "next/server";

import { getViewer } from "@/lib/auth/session";
import { isMediaBucket, putObject } from "@/lib/storage/server";

const IMAGE_TYPES = new Set(["image/webp", "image/jpeg", "image/png"]);
const OTHER_TYPES = new Set(["application/pdf", "video/mp4", "video/quicktime", "video/webm"]);
const MAX_IMAGE_BYTES = 12 * 1024 * 1024;
const MAX_OTHER_BYTES = 60 * 1024 * 1024;
const PATH_PATTERN = /^[a-z0-9][a-z0-9/_.-]*$/;

/**
 * Uploads land here instead of going straight to Supabase from the browser:
 * the storage host is not always reachable from where the breeder is sitting,
 * and a staff check on the server is worth more than an anon key in the page.
 */
export async function POST(request: Request) {
  const viewer = await getViewer();
  if (!viewer?.isStaff) {
    return NextResponse.json({ error: "Only staff can upload files." }, { status: 403 });
  }

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  const bucket = String(form?.get("bucket") ?? "cat-media");
  const objectPath = String(form?.get("path") ?? "");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file was sent." }, { status: 400 });
  }
  if (!isMediaBucket(bucket)) {
    return NextResponse.json({ error: "Unknown storage bucket." }, { status: 400 });
  }
  if (!PATH_PATTERN.test(objectPath) || objectPath.includes("..")) {
    return NextResponse.json({ error: "That file path is not allowed." }, { status: 400 });
  }

  const isImage = IMAGE_TYPES.has(file.type);
  if (!isImage && !OTHER_TYPES.has(file.type)) {
    return NextResponse.json({ error: "Upload a photo, a PDF or a video." }, { status: 415 });
  }
  if (file.size > (isImage ? MAX_IMAGE_BYTES : MAX_OTHER_BYTES)) {
    return NextResponse.json(
      { error: isImage ? "That photo is larger than 12 MB." : "That file is larger than 60 MB." },
      { status: 413 },
    );
  }

  try {
    const stored = await putObject(
      bucket,
      objectPath,
      Buffer.from(await file.arrayBuffer()),
      file.type,
    );
    return NextResponse.json(stored);
  } catch (error) {
    const message = error instanceof Error ? error.message : "The upload failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
