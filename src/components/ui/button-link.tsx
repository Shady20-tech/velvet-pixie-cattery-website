import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "quiet" | "gold";
type Tone = "default" | "inverse";

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-[2px] text-[0.8125rem] font-medium uppercase tracking-[0.18em] transition-all duration-300 ease-out";

const variants: Record<Variant, string> = {
  primary:
    "bg-plum px-7 py-3.5 text-ivory hover:bg-plum-deep hover:shadow-[0_16px_30px_-20px_rgba(69,46,58,0.9)]",
  outline:
    "border border-espresso/25 px-7 py-3.5 text-espresso hover:border-espresso hover:bg-espresso hover:text-ivory",
  quiet:
    "border border-ivory/35 px-7 py-3.5 text-ivory hover:border-ivory hover:bg-ivory hover:text-espresso",
  gold: "bg-champagne px-7 py-3.5 text-espresso hover:bg-champagne-light hover:shadow-[0_16px_30px_-20px_rgba(0,0,0,0.8)]",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  tone?: Tone;
  className?: string;
  showArrow?: boolean;
} & Omit<ComponentProps<typeof Link>, "href" | "children" | "className">;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  tone = "default",
  className = "",
  showArrow = true,
  ...rest
}: ButtonLinkProps) {
  const resolved = tone === "inverse" && variant === "outline" ? "quiet" : variant;

  return (
    <Link href={href} className={`${base} ${variants[resolved]} ${className}`} {...rest}>
      <span>{children}</span>
      {showArrow ? (
        <span
          aria-hidden="true"
          className="translate-x-0 transition-transform duration-300 ease-out group-hover:translate-x-1"
        >
          →
        </span>
      ) : null}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  className = "",
  ...rest
}: { href: string; children: ReactNode; className?: string } & Omit<
  ComponentProps<typeof Link>,
  "href" | "children" | "className"
>) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-plum transition-colors hover:text-plum-deep ${className}`}
      {...rest}
    >
      <span className="link-underline">{children}</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}
