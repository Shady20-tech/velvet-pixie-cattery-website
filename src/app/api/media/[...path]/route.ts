import { readFile } from "node:fs/promises";
import path from "node:path";

import { NextResponse } from "next/server";

import { DEMO_MEDIA_DIR, isDemoStorage } from "@/lib/storage/server";

const CONTENT_TYPES: Record<string, string> = {
  webp: "image/webp",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  pdf: "application/pdf",
  mp4: "video/mp4",
  mov: "video/quicktime",
  webm: "video/webm",
};

/** Serves what /api/admin/media wrote to disk. Real deployments use Supabase. */
export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  if (!isDemoStorage()) return new NextResponse("Not found", { status: 404 });

  const { path: segments } = await params;
  if (segments.some((segment) => !segment || segment === "." || segment === ".." || /[\\/]/.test(segment))) {
    return new NextResponse("Not found", { status: 404 });
  }

  const target = path.join(DEMO_MEDIA_DIR, ...segments);
  if (!target.startsWith(DEMO_MEDIA_DIR + path.sep)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const body = await readFile(target).catch(() => null);
  if (!body) return new NextResponse("Not found", { status: 404 });

  const extension = target.split(".").pop()?.toLowerCase() ?? "";
  return new NextResponse(new Uint8Array(body), {
    headers: {
      "content-type": CONTENT_TYPES[extension] ?? "application/octet-stream",
      "cache-control": "public, max-age=31536000, immutable",
    },
  });
}
