import type { ReactNode } from "react";

import { breadcrumbJsonLd } from "@/lib/seo";

export type IntroTone = "aubergine" | "mulberry" | "clay" | "cocoa" | "moss" | "storm";

type ToneStyle = {
  surface: string;
  glow: string;
  eyebrow: string;
  border: string;
  bar: string;
};

const tones: Record<IntroTone, ToneStyle> = {
  aubergine: {
    surface: "bg-aubergine",
    glow: "rgba(220,192,154,0.16)",
    eyebrow: "text-champagne-light",
    border: "border-aubergine",
    bar: "bg-champagne-light",
  },
  mulberry: {
    surface: "bg-mulberry",
    glow: "rgba(220,192,154,0.18)",
    eyebrow: "text-champagne-light",
    border: "border-mulberry",
    bar: "bg-champagne-light",
  },
  clay: {
    surface: "bg-clay",
    glow: "rgba(220,192,154,0.2)",
    eyebrow: "text-champagne-light",
    border: "border-clay",
    bar: "bg-champagne-light",
  },
  cocoa: {
    surface: "bg-cocoa",
    glow: "rgba(220,192,154,0.18)",
    eyebrow: "text-champagne-light",
    border: "border-cocoa",
    bar: "bg-champagne-light",
  },
  moss: {
    surface: "bg-moss",
    glow: "rgba(220,192,154,0.16)",
    eyebrow: "text-champagne-light",
    border: "border-moss",
    bar: "bg-champagne-light",
  },
  storm: {
    surface: "bg-storm",
    glow: "rgba(220,192,154,0.16)",
    eyebrow: "text-champagne-light",
    border: "border-storm",
    bar: "bg-champagne-light",
  },
};

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  breadcrumb?: string;
  path?: string;
  tone?: IntroTone;
};

export function PageIntro({
  eyebrow,
  title,
  lead,
  aside,
  breadcrumb,
  path,
  tone = "mulberry",
}: PageIntroProps) {
  const style = tones[tone];

  return (
    <header className={`relative overflow-hidden border-b ${style.border} ${style.surface}`}>
      <div aria-hidden="true" className={`h-1.5 w-full ${style.bar}`} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full"
        style={{ background: `radial-gradient(circle at center, ${style.glow}, transparent 65%)` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-[24rem] w-[24rem] rounded-full opacity-70"
        style={{ background: `radial-gradient(circle at center, ${style.glow}, transparent 70%)` }}
      />
      <div className="shell relative py-16 sm:py-20 lg:py-24">
        <p className={`eyebrow mb-6 ${style.eyebrow}`}>
          {breadcrumb ? <span className="text-ivory/75">{breadcrumb} / </span> : null}
          {eyebrow}
        </p>
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
          <div>
            <h1 className="max-w-3xl text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1.02] text-ivory">
              {title}
            </h1>
            {lead ? (
              <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-ivory/85">{lead}</p>
            ) : null}
          </div>
          {aside ? <div className="lg:pb-2">{aside}</div> : null}
        </div>
      </div>
      {path ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              breadcrumbJsonLd([
                { name: "Home", path: "/" },
                { name: eyebrow, path },
              ]),
            ),
          }}
        />
      ) : null}
    </header>
  );
}
