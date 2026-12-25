"use client";

import { useRef, useState } from "react";

import { uploadImageBlob } from "@/lib/storage/upload";
import { formatBytes, watermarkImage } from "@/lib/watermark";

type Stage = {
  file: File;
  blob: Blob;
  previewUrl: string;
  extension: "webp" | "jpg";
  width: number;
  height: number;
  bytes: number;
  originalWidth: number;
  originalHeight: number;
  originalBytes: number;
};

type PhotoUploaderProps = {
  folder: string;
  bucket?: string;
  name?: string;
  initialUrls?: string[];
  max?: number;
  label?: string;
  hint?: string;
};

/**
 * Watermarks on the canvas before anything leaves the browser, shows the exact
 * file that will be stored, and only uploads once the breeder approves it.
 */
export function PhotoUploader({
  folder,
  bucket,
  name = "photos",
  initialUrls = [],
  max = 6,
  label = "Photos",
  hint = "Watermarked on this device, then saved as WebP at 1600px wide.",
}: PhotoUploaderProps) {
  const [urls, setUrls] = useState<string[]>(initialUrls);
  const [stage, setStage] = useState<Stage | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setError("");
    setBusy(true);

    try {
      const marked = await watermarkImage(file);
      setStage((previous) => {
        if (previous) URL.revokeObjectURL(previous.previewUrl);
        return {
          file,
          blob: marked.blob,
          previewUrl: URL.createObjectURL(marked.blob),
          extension: marked.extension,
          width: marked.width,
          height: marked.height,
          bytes: marked.bytes,
          originalWidth: marked.originalWidth,
          originalHeight: marked.originalHeight,
          originalBytes: file.size,
        };
      });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "That photo could not be processed.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function confirmUpload() {
    if (!stage) return;
    setBusy(true);
    setError("");
    try {
      const uploaded = await uploadImageBlob(stage.blob, stage.extension, folder, bucket);
      setUrls((current) => [...current, uploaded.url]);
      URL.revokeObjectURL(stage.previewUrl);
      setStage(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The upload failed.");
    } finally {
      setBusy(false);
    }
  }

  function discardStage() {
    if (!stage) return;
    URL.revokeObjectURL(stage.previewUrl);
    setStage(null);
  }

  function removeUrl(url: string) {
    setUrls((current) => current.filter((item) => item !== url));
  }

  const canAdd = urls.length < max;

  return (
    <div className="border border-stone bg-alabaster/40 p-4">
      <input type="hidden" name={name} value={JSON.stringify(urls)} />

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-[0.75rem] uppercase tracking-[0.18em] text-espresso-muted">{label}</span>
        <span className="text-[0.75rem] text-espresso-muted">
          {urls.length}/{max}
        </span>
      </div>
      <p className="mt-1 text-[0.8125rem] leading-relaxed text-espresso-muted">{hint}</p>

      {urls.length > 0 ? (
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {urls.map((url) => (
            <li key={url} className="group relative">
              {/* eslint-disable-next-line @next/next/no-img-element -- storage host is not known at build time */}
              <img
                src={url}
                alt=""
                className="aspect-square w-full border border-stone object-cover"
                loading="lazy"
              />
              <button
                type="button"
                onClick={() => removeUrl(url)}
                className="absolute right-1 top-1 rounded-[2px] bg-espresso/80 px-1.5 py-0.5 text-[0.625rem] uppercase tracking-[0.1em] text-ivory"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {stage ? (
        <div className="mt-4 border border-champagne bg-ivory p-3">
          <p className="text-[0.6875rem] uppercase tracking-[0.16em] text-gold-ink">Preview — not saved yet</p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start">
            {/* eslint-disable-next-line @next/next/no-img-element -- object URL preview */}
            <img
              src={stage.previewUrl}
              alt="Watermarked preview"
              className="w-full max-w-[220px] border border-stone"
            />
            <div className="text-[0.8125rem] leading-relaxed text-espresso-soft">
              <p>
                {stage.originalWidth}×{stage.originalHeight} · {formatBytes(stage.originalBytes)} →
                <br />
                {stage.width}×{stage.height} · {formatBytes(stage.bytes)} ·{" "}
                {stage.extension === "webp" ? "WebP" : "JPEG"}
              </p>
              <p className="mt-2 text-espresso-muted">
                The mark reads “Velvet Pixie Cattery • velvetpixiecattery.com”. Check it is discreet
                before saving.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={confirmUpload}
                  disabled={busy}
                  className="rounded-[2px] bg-plum px-4 py-2 text-[0.6875rem] uppercase tracking-[0.14em] text-ivory hover:bg-plum-deep disabled:opacity-60"
                >
                  {busy ? "Uploading…" : "Use this photo"}
                </button>
                <button
                  type="button"
                  onClick={discardStage}
                  disabled={busy}
                  className="rounded-[2px] border border-stone-deep px-4 py-2 text-[0.6875rem] uppercase tracking-[0.14em] text-espresso-muted hover:border-plum hover:text-plum disabled:opacity-60"
                >
                  Discard
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-3">
          <label
            className={`inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-dashed px-4 py-2.5 text-[0.6875rem] uppercase tracking-[0.14em] ${
              canAdd && !busy
                ? "border-stone-deep text-espresso hover:border-plum hover:text-plum"
                : "pointer-events-none border-stone text-espresso-muted opacity-60"
            }`}
          >
            {busy ? "Watermarking…" : canAdd ? "Choose a photo" : "Limit reached"}
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="sr-only"
              disabled={!canAdd || busy}
              onChange={(event) => void handleFile(event.target.files?.[0])}
            />
          </label>
        </div>
      )}

      {error ? (
        <p role="alert" className="mt-3 border-l-2 border-rose-ink pl-2 text-[0.8125rem] text-rose-ink">
          {error}
        </p>
      ) : null}
    </div>
  );
}
