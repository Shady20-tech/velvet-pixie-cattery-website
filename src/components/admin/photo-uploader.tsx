"use client";

import { useRef, useState } from "react";

import { uploadImageBlob } from "@/lib/storage/upload";
import { formatBytes, watermarkImage } from "@/lib/watermark";

type Staged = {
  key: string;
  previewUrl: string;
  blob: Blob;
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
 * Watermarks every chosen file on the canvas before anything leaves the
 * browser, shows exactly what will be stored, and uploads only when the
 * breeder presses save. Several photos can be chosen at once.
 */
export function PhotoUploader({
  folder,
  bucket,
  name = "photos",
  initialUrls = [],
  max = 6,
  label = "Photos",
  hint = "Watermarked on this device, then saved at 1600px wide.",
}: PhotoUploaderProps) {
  const [urls, setUrls] = useState<string[]>(initialUrls);
  const [staged, setStaged] = useState<Staged[]>([]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const room = Math.max(max - urls.length - staged.length, 0);
  const canAdd = room > 0 && !busy;

  async function addFiles(fileList: FileList | null) {
    if (!fileList?.length) return;

    const files = Array.from(fileList).slice(0, room);
    const skipped = fileList.length - files.length;
    const failures: string[] = [];

    setError("");
    setBusy(true);
    try {
      for (const [index, file] of files.entries()) {
        setProgress(`Watermarking ${index + 1} of ${files.length}…`);
        try {
          const marked = await watermarkImage(file);
          setStaged((current) => [
            ...current,
            {
              key: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 8)}`,
              previewUrl: URL.createObjectURL(marked.blob),
              blob: marked.blob,
              extension: marked.extension,
              width: marked.width,
              height: marked.height,
              bytes: marked.bytes,
              originalWidth: marked.originalWidth,
              originalHeight: marked.originalHeight,
              originalBytes: file.size,
            },
          ]);
        } catch (caught) {
          failures.push(
            `${file.name}: ${caught instanceof Error ? caught.message : "could not be processed"}`,
          );
        }
      }
    } finally {
      setBusy(false);
      setProgress("");
      if (inputRef.current) inputRef.current.value = "";
    }

    if (skipped > 0) failures.push(`Only ${max} photos fit here — ${skipped} were left out.`);
    if (failures.length > 0) setError(failures.join(" "));
  }

  async function saveStaged() {
    if (staged.length === 0) return;
    setBusy(true);
    setError("");

    const saved: string[] = [];
    let remaining = staged;

    for (const [index, item] of staged.entries()) {
      setProgress(`Saving ${index + 1} of ${staged.length}…`);
      try {
        const uploaded = await uploadImageBlob(item.blob, item.extension, folder, bucket);
        saved.push(uploaded.url);
        remaining = staged.slice(index + 1);
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : "The upload failed.");
        break;
      }
    }

    if (saved.length > 0) setUrls((current) => [...current, ...saved]);
    for (const item of staged.slice(0, saved.length)) URL.revokeObjectURL(item.previewUrl);
    setStaged(remaining);
    setBusy(false);
    setProgress("");
  }

  function discardStaged() {
    for (const item of staged) URL.revokeObjectURL(item.previewUrl);
    setStaged([]);
    setError("");
  }

  function removeUrl(url: string) {
    setUrls((current) => current.filter((item) => item !== url));
  }

  function makeLead(url: string) {
    setUrls((current) => [url, ...current.filter((item) => item !== url)]);
  }

  return (
    <div className="border border-stone bg-alabaster/40 p-4">
      <input type="hidden" name={name} value={JSON.stringify(urls)} />

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-[0.75rem] uppercase tracking-[0.18em] text-espresso-muted">{label}</span>
        <span className="text-[0.75rem] text-espresso-muted">
          {urls.length}/{max} saved
        </span>
      </div>
      <p className="mt-1 text-[0.8125rem] leading-relaxed text-espresso-muted">{hint}</p>

      {urls.length > 0 ? (
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {urls.map((url, index) => (
            <li key={url} className="group relative">
              {/* eslint-disable-next-line @next/next/no-img-element -- storage host is not known at build time */}
              <img
                src={url}
                alt=""
                className="aspect-square w-full border border-stone object-cover"
                loading="lazy"
              />
              {index === 0 ? (
                <span className="absolute bottom-1 left-1 bg-espresso/80 px-1.5 py-0.5 text-[0.5625rem] uppercase tracking-[0.1em] text-ivory">
                  Lead
                </span>
              ) : null}
              <div className="absolute right-1 top-1 flex gap-1">
                {index > 0 ? (
                  <button
                    type="button"
                    onClick={() => makeLead(url)}
                    className="rounded-[2px] bg-espresso/80 px-1.5 py-0.5 text-[0.5625rem] uppercase tracking-[0.1em] text-ivory"
                  >
                    Lead
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => removeUrl(url)}
                  className="rounded-[2px] bg-espresso/80 px-1.5 py-0.5 text-[0.5625rem] uppercase tracking-[0.1em] text-ivory"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}

      {staged.length > 0 ? (
        <div className="mt-4 border border-champagne bg-ivory p-3">
          <p className="text-[0.6875rem] uppercase tracking-[0.16em] text-gold-ink">
            Preview — {staged.length} {staged.length === 1 ? "photo" : "photos"} not saved yet
          </p>
          <ul className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {staged.map((item) => (
              <li key={item.key} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element -- object URL preview */}
                <img
                  src={item.previewUrl}
                  alt="Watermarked preview"
                  className="aspect-square w-full border border-stone object-cover"
                />
                <span className="absolute bottom-1 left-1 bg-espresso/80 px-1.5 py-0.5 text-[0.5625rem] tracking-[0.06em] text-ivory">
                  {formatBytes(item.bytes)}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[0.8125rem] leading-relaxed text-espresso-muted">
            The mark reads “Velvet Pixie Cattery • velvetpixiecattery.com”. Check it is discreet,
            then save.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void saveStaged()}
              disabled={busy}
              className="rounded-[2px] bg-plum px-4 py-2 text-[0.6875rem] uppercase tracking-[0.14em] text-ivory hover:bg-plum-deep disabled:opacity-60"
            >
              {busy
                ? progress || "Saving…"
                : `Save ${staged.length === 1 ? "this photo" : `${staged.length} photos`}`}
            </button>
            <button
              type="button"
              onClick={discardStaged}
              disabled={busy}
              className="rounded-[2px] border border-stone-deep px-4 py-2 text-[0.6875rem] uppercase tracking-[0.14em] text-espresso-muted hover:border-plum hover:text-plum disabled:opacity-60"
            >
              Discard
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-3">
          <label
            className={`inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-dashed px-4 py-2.5 text-[0.6875rem] uppercase tracking-[0.14em] ${
              canAdd
                ? "border-stone-deep text-espresso hover:border-plum hover:text-plum"
                : "pointer-events-none border-stone text-espresso-muted opacity-60"
            }`}
          >
            {busy ? progress || "Working…" : canAdd ? "Choose photos" : "Limit reached"}
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              disabled={!canAdd}
              onChange={(event) => void addFiles(event.target.files)}
            />
          </label>
          <span className="ml-3 text-[0.75rem] text-espresso-muted">
            {room} {room === 1 ? "slot" : "slots"} left
          </span>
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
