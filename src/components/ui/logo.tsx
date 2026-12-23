import Link from "next/link";

import { siteConfig } from "@/lib/site";

type LogoProps = {
  tone?: "default" | "inverse";
  className?: string;
  showTagline?: boolean;
};

export function Logo({ tone = "default", className = "", showTagline = true }: LogoProps) {
  const ink = tone === "inverse" ? "text-ivory" : "text-espresso";
  const sub = tone === "inverse" ? "text-ivory/55" : "text-espresso-muted";

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={`group flex items-center gap-3 ${ink} ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="h-9 w-9 shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11.5 34V20.5C11.5 15.8 15.3 12 20 12s8.5 3.8 8.5 8.5V34" />
        <path d="M11.5 20.5 8 8.5l8.2 5" />
        <path d="M28.5 20.5 32 8.5l-8.2 5" />
        <path d="M16.5 23.5h.01M23.5 23.5h.01" strokeWidth="1.6" />
        <path d="M18.5 27.5c.9.7 2.1.7 3 0" strokeWidth="1" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-[1.45rem] leading-none tracking-[0.01em]">
          Velvet Pixie
        </span>
        {showTagline ? (
          <span className={`mt-1.5 text-[9px] uppercase tracking-[0.34em] ${sub}`}>Cattery</span>
        ) : null}
      </span>
    </Link>
  );
}
