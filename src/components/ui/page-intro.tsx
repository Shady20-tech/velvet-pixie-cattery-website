import type { ReactNode } from "react";

import { breadcrumbJsonLd } from "@/lib/seo";

export type IntroTone = "alabaster" | "blush" | "sage" | "sand" | "mauve" | "plum";

type ToneStyle = {
  surface: string;
  glow: string;
  accent: string;
  eyebrow: string;
  title: string;
  lead: string;
  crumb: string;
  border: string;
  bar: string;
};

const tones: Record<IntroTone, ToneStyle> = {
  alabaster: {
    surface: "bg-alabaster",
    glow: "rgba(198,167,122,0.22)",
    accent: "bg-champagne",
    eyebrow: "text-plum",
    title: "text-espresso",
    lead: "text-espresso-muted",
    crumb: "text-espresso-muted",
    border: "border-stone",
    bar: "bg-plum",
  },
  blush: {
    surface: "bg-blush",
    glow: "rgba(217,168,174,0.45)",
    accent: "bg-rose-ink",
    eyebrow: "text-rose-ink",
    title: "text-espresso",
    lead: "text-espresso-muted",
    crumb: "text-espresso-muted",
    border: "border-rose/60",
    bar: "bg-rose-ink",
  },
  sage: {
    surface: "bg-sage",
    glow: "rgba(77,99,80,0.18)",
    accent: "bg-sage-ink",
    eyebrow: "text-sage-ink",
    title: "text-espresso",
    lead: "text-espresso-muted",
    crumb: "text-espresso-muted",
    border: "border-sage-ink/25",
    bar: "bg-sage-ink",
  },
  sand: {
    surface: "bg-sand",
    glow: "rgba(198,167,122,0.4)",
    accent: "bg-gold-ink",
    eyebrow: "text-gold-ink",
    title: "text-espresso",
    lead: "text-espresso-muted",
    crumb: "text-espresso-muted",
    border: "border-champagne/70",
    bar: "bg-gold-ink",
  },
  mauve: {
    surface: "bg-mauve",
    glow: "rgba(107,74,99,0.2)",
    accent: "bg-mauve-ink",
    eyebrow: "text-mauve-ink",
    title: "text-espresso",
    lead: "text-espresso-muted",
    crumb: "text-espresso-muted",
    border: "border-mauve-ink/25",
    bar: "bg-mauve-ink",
  },
  plum: {
    surface: "bg-plum-deep",
    glow: "rgba(198,167,122,0.3)",
    accent: "bg-champagne-light",
    eyebrow: "text-champagne-light",
    title: "text-ivory",
    lead: "text-ivory/85",
    crumb: "text-ivory/75",
    border: "border-plum",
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
  tone = "alabaster",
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
          {breadcrumb ? <span className={style.crumb}>{breadcrumb} / </span> : null}
          {eyebrow}
        </p>
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
          <div>
            <h1
              className={`max-w-3xl text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1.02] ${style.title}`}
            >
              {title}
            </h1>
            {lead ? (
              <p className={`mt-6 max-w-xl text-[1rem] leading-relaxed ${style.lead}`}>{lead}</p>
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
