"use client";

import { useState } from "react";

import { uploadReviewMedia } from "@/lib/storage/upload";
import { formatBytes } from "@/lib/watermark";

/**
 * Photos are watermarked and stored in `review-media`; video is uploaded as-is.
 * Both the URL and the detected type are posted with the form.
 */
export function ReviewMediaUploader({
  folder,
  initialUrl = "",
  initialType = "",
}: {
  folder: string;
  initialUrl?: string;
  initialType?: string;
}) {
  const [url, setUrl] = useState(initialUrl);
  const [type, setType] = useState(initialType);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError("");
    setInfo("");

    try {
      const result = await uploadReviewMedia(file, folder);
      setUrl(result.url);
      setType(file.type.startsWith("video/") ? "video" : "image");
      setInfo(
        `${file.type.startsWith("video/") ? "Video" : "Watermarked photo"} · ${formatBytes(result.bytes)}`,
      );
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="border border-stone bg-alabaster/40 p-4">
      <input type="hidden" name="mediaUrl" value={url} />
      <input type="hidden" name="mediaType" value={type} />
      <span className="text-[0.75rem] uppercase tracking-[0.18em] text-espresso-muted">
        Photo or video testimonial
      </span>
      <p className="mt-1 text-[0.8125rem] leading-relaxed text-espresso-muted">
        Photos are watermarked and converted to WebP. Video (up to 60 MB) uploads untouched.
      </p>

      {url ? (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="text-[0.8125rem] text-plum underline decoration-champagne underline-offset-4"
          >
            Open the stored {type === "video" ? "video" : "photo"}
          </a>
          <button
            type="button"
            onClick={() => {
              setUrl("");
              setType("");
              setInfo("");
            }}
            className="rounded-[2px] border border-stone-deep px-2.5 py-1 text-[0.625rem] uppercase tracking-[0.12em] text-espresso-muted hover:border-plum hover:text-plum"
          >
            Remove
          </button>
        </div>
      ) : null}

      <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-dashed border-stone-deep px-4 py-2.5 text-[0.6875rem] uppercase tracking-[0.14em] text-espresso hover:border-plum hover:text-plum">
        {busy ? "Uploading…" : "Choose a file"}
        <input
          type="file"
          accept="image/*,video/*"
          className="sr-only"
          disabled={busy}
          onChange={(event) => void handleFile(event.target.files?.[0])}
        />
      </label>

      {info ? <p className="mt-2 text-[0.75rem] text-sage-ink">{info}</p> : null}
      {error ? (
        <p role="alert" className="mt-2 border-l-2 border-rose-ink pl-2 text-[0.8125rem] text-rose-ink">
          {error}
        </p>
      ) : null}
    </div>
  );
}
