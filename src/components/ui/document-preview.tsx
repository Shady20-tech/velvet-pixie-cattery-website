"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";

type DocumentPreviewProps = {
  href: string;
  title: string;
  children: ReactNode;
  note?: string;
  tone?: "light" | "dark";
  className?: string;
};

const tones = {
  light:
    "bg-plum text-ivory hover:bg-plum-deep hover:shadow-[0_16px_30px_-20px_rgba(69,46,58,0.9)]",
  dark: "bg-ivory text-espresso hover:bg-champagne hover:text-espresso",
} as const;

export function DocumentPreview({
  href,
  title,
  children,
  note,
  tone = "light",
  className = "",
}: DocumentPreviewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const open = useCallback(() => {
    dialogRef.current?.showModal();
    document.body.style.overflow = "hidden";
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const unlock = () => {
      document.body.style.removeProperty("overflow");
    };

    dialog.addEventListener("close", unlock);
    return () => {
      dialog.removeEventListener("close", unlock);
      unlock();
    };
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className={`group inline-flex items-center justify-center gap-2.5 rounded-[2px] px-6 py-3.5 text-[0.8125rem] font-medium uppercase tracking-[0.18em] transition-all duration-300 ease-out ${tones[tone]} ${className}`}
      >
        <span>{children}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M2.5 13.5h11" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={title}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        className="document-dialog w-[min(94vw,64rem)] bg-ivory p-0 text-espresso"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="eyebrow">Document preview</p>
            <p className="mt-1.5 font-display text-[1.15rem] leading-tight text-espresso">{title}</p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="border border-stone px-3 py-2 text-[0.8125rem] uppercase tracking-[0.16em] text-espresso-muted transition-colors hover:border-espresso hover:text-espresso"
            >
              Open
            </a>
            <a
              href={href}
              download
              className="border border-stone px-3 py-2 text-[0.8125rem] uppercase tracking-[0.16em] text-espresso-muted transition-colors hover:border-espresso hover:text-espresso"
            >
              Download
            </a>
            <button
              type="button"
              onClick={close}
              aria-label="Close document preview"
              className="flex h-9 w-9 items-center justify-center border border-stone text-espresso-muted transition-colors hover:border-espresso hover:text-espresso"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              >
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
              </svg>
            </button>
          </div>
        </div>

        <iframe
          src={`${href}#view=FitH`}
          title={`${title} — PDF preview`}
          className="h-[64vh] w-full bg-alabaster sm:h-[70vh]"
        />

        {note ? (
          <p className="border-t border-stone px-5 py-3 text-[0.8125rem] leading-relaxed text-espresso-muted sm:px-6">
            {note}
          </p>
        ) : null}
      </dialog>
    </>
  );
}
