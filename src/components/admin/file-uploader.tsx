"use client";

import { useState } from "react";

import { uploadHealthPdf, uploadReviewMedia, uploadWatermarkedPhoto } from "@/lib/storage/upload";
import { formatBytes } from "@/lib/watermark";

type Kind = "pdf" | "video" | "cover";

const CONFIG: Record<Kind, { accept: string; label: string; hint: string }> = {
  pdf: {
    accept: "application/pdf",
    label: "Health record (PDF)",
    hint: "HCM scan, DNA panel or FeLV/FiV result, straight from the lab or cardiologist.",
  },
  video: {
    accept: "video/*",
    label: "Video testimonial",
    hint: "Up to 60 MB. Video is uploaded as-is; the watermark only applies to photos.",
  },
  cover: {
    accept: "image/*",
    label: "Cover photo",
    hint: "Watermarked and converted to WebP before upload.",
  },
};

export function FileUploader({
  name,
  folder,
  kind,
  initialUrl = "",
  label,
}: {
  name: string;
  folder: string;
  kind: Kind;
  initialUrl?: string;
  label?: string;
}) {
  const config = CONFIG[kind];
  const [url, setUrl] = useState(initialUrl);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError("");
    setInfo("");

    try {
      const result =
        kind === "pdf"
          ? await uploadHealthPdf(file, folder)
          : kind === "video"
            ? await uploadReviewMedia(file, folder)
            : await uploadWatermarkedPhoto(file, folder);

      setUrl(result.url);
      setInfo(
        `${result.watermark ? "Watermarked · " : ""}${formatBytes(result.bytes)}${
          result.width ? ` · ${result.width}×${result.height}` : ""
        }`,
      );
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="border border-stone bg-alabaster/40 p-4">
      <input type="hidden" name={name} value={url} />
      <span className="text-[0.75rem] uppercase tracking-[0.18em] text-espresso-muted">
        {label ?? config.label}
      </span>
      <p className="mt-1 text-[0.8125rem] leading-relaxed text-espresso-muted">{config.hint}</p>

      {url ? (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="break-all text-[0.8125rem] text-plum underline decoration-champagne underline-offset-4"
          >
            {kind === "pdf" ? "Open the stored PDF" : "Open the stored file"}
          </a>
          <button
            type="button"
            onClick={() => {
              setUrl("");
              setInfo("");
            }}
            className="rounded-[2px] border border-stone-deep px-2.5 py-1 text-[0.625rem] uppercase tracking-[0.12em] text-espresso-muted hover:border-plum hover:text-plum"
          >
            Replace
          </button>
        </div>
      ) : null}

      <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-dashed border-stone-deep px-4 py-2.5 text-[0.6875rem] uppercase tracking-[0.14em] text-espresso hover:border-plum hover:text-plum">
        {busy ? "Uploading…" : url ? "Choose another file" : "Choose a file"}
        <input
          type="file"
          accept={config.accept}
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
