import type { ReactNode } from "react";

type MediaFrameProps = {
  label: string;
  caption?: ReactNode;
  aspect?: "portrait" | "square" | "landscape" | "tall";
  tone?: "plum" | "champagne" | "stone";
  showNote?: boolean;
  className?: string;
};

const aspects = {
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
  tall: "aspect-[3/4]",
} as const;

const tones = {
  plum: "from-plum/12 via-alabaster to-champagne/18",
  champagne: "from-champagne/22 via-ivory to-plum/10",
  stone: "from-stone/70 via-ivory to-alabaster",
} as const;

/**
 * Stands in for photography until Phase 2 delivers the real image library.
 * Deliberately styled as an editorial plate rather than a broken image box.
 */
export function MediaFrame({
  label,
  caption,
  aspect = "portrait",
  tone = "plum",
  showNote = true,
  className = "",
}: MediaFrameProps) {
  return (
    <figure className={`group ${className}`}>
      <div
        className={`relative overflow-hidden border border-stone bg-gradient-to-br ${tones[tone]} ${
          aspects[aspect]
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 40 40"
          className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 text-plum/15 transition-transform duration-700 ease-out group-hover:scale-105"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
        >
          <path d="M11.5 34V20.5C11.5 15.8 15.3 12 20 12s8.5 3.8 8.5 8.5V34" />
          <path d="M11.5 20.5 8 8.5l8.2 5" />
          <path d="M28.5 20.5 32 8.5l-8.2 5" />
          <path d="M16.5 23.5h.01M23.5 23.5h.01" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <span className="absolute left-4 top-4 text-[0.8125rem] uppercase tracking-[0.26em] text-espresso-muted">
          {label}
        </span>
        {showNote ? (
          <span className="absolute bottom-4 left-4 right-4 text-[0.8125rem] uppercase tracking-[0.26em] text-espresso-muted">
            Photography reserved
          </span>
        ) : null}
      </div>
      {caption ? (
        <figcaption className="mt-4 text-sm leading-relaxed text-espresso-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
