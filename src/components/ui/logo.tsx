import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/lib/site";

type LogoProps = {
  tone?: "default" | "inverse";
  className?: string;
  showTagline?: boolean;
  priority?: boolean;
};

export function Logo({
  tone = "default",
  className = "",
  showTagline = true,
  priority = false,
}: LogoProps) {
  const inverse = tone === "inverse";
  const ink = inverse ? "text-ivory" : "text-espresso";
  const sub = inverse ? "text-ivory/80" : "text-espresso-muted";

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={`group flex items-center gap-3 ${ink} ${className}`}
    >
      {/* The supplied logo has a near-white ground: multiply blends it into the
          ivory header, and the inverse tone sits it on an ivory tile. */}
      <span
        className={`shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 ${
          inverse ? "bg-ivory p-1" : ""
        }`}
      >
        <Image
          src="/brand/velvet-pixie-mark.png"
          alt=""
          width={560}
          height={560}
          priority={priority}
          sizes="56px"
          className="h-11 w-11 object-contain mix-blend-multiply sm:h-12 sm:w-12"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-[1.5rem] leading-none tracking-[0.01em]">
          Velvet Pixie
        </span>
        {showTagline ? (
          <span className={`mt-1.5 text-[0.8125rem] uppercase tracking-[0.3em] ${sub}`}>
            Cattery
          </span>
        ) : null}
      </span>
    </Link>
  );
}
