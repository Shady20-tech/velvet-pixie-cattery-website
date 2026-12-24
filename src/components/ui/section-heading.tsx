import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: "default" | "inverse";
  className?: string;
  action?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "default",
  className = "",
  action,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`flex flex-col gap-6 ${
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      } ${className}`}
    >
      <div className={`max-w-2xl ${centered ? "flex flex-col items-center" : ""}`}>
        {eyebrow ? (
          <p className={`eyebrow ${tone === "inverse" ? "text-champagne" : ""} mb-4`}>{eyebrow}</p>
        ) : null}
        <h2
          className={`text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.08] ${
            tone === "inverse" ? "text-ivory" : "text-espresso"
          }`}
        >
          {title}
        </h2>
        {lead ? (
          <p
            className={`mt-5 text-[1.0625rem] leading-relaxed ${
              tone === "inverse" ? "text-ivory/85" : "text-espresso-muted"
            }`}
          >
            {lead}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
