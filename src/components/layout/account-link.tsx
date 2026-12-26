"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Session = { signedIn: boolean; isStaff: boolean };

/**
 * Sign in / Account / Desk, depending on who is asking. The label is resolved
 * after hydration so the site layout can stay static. Every state keeps the
 * same box, so the button changes colour rather than size when it swaps.
 */
export function AccountLink({ variant = "nav" }: { variant?: "nav" | "drawer" }) {
  const pathname = usePathname();
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    let live = true;

    fetch("/api/session", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: Session | null) => {
        if (live && data) setSession(data);
      })
      .catch(() => {});

    return () => {
      live = false;
    };
  }, [pathname]);

  const onAuthPage = pathname.startsWith("/account");
  const signInHref = onAuthPage
    ? "/account/sign-in"
    : `/account/sign-in?next=${encodeURIComponent(pathname)}`;

  const { href, label, filled } = session?.isStaff
    ? { href: "/admin", label: "Desk", filled: false }
    : session?.signedIn
      ? { href: "/account", label: "Account", filled: false }
      : { href: signInHref, label: "Sign in", filled: true };

  const skin = filled
    ? "bg-champagne text-espresso hover:bg-champagne-light"
    : "border border-stone-deep text-plum hover:border-plum hover:bg-plum/5";

  const className =
    variant === "drawer"
      ? `inline-flex min-h-12 items-center justify-center rounded-[2px] px-6 py-4 text-[0.8125rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${skin}`
      : `inline-flex min-h-9 min-w-[5.2rem] items-center justify-center whitespace-nowrap rounded-[2px] px-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.09em] transition-colors duration-300 ${skin}`;

  return (
    <Link
      href={href}
      className={className}
      data-account-link={session?.isStaff ? "staff" : session?.signedIn ? "member" : "guest"}
    >
      {label}
    </Link>
  );
}
