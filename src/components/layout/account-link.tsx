"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Session = { signedIn: boolean; isStaff: boolean };

/**
 * Sign in / Account / Desk, depending on who is asking. The label is resolved
 * after hydration so the site layout can stay static; the signed-in labels are
 * the same width as "Sign in" so nothing shifts when they swap in.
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

  const { href, label } = session?.isStaff
    ? { href: "/admin", label: "Desk" }
    : session?.signedIn
      ? { href: "/account", label: "Account" }
      : { href: signInHref, label: "Sign in" };

  const className =
    variant === "drawer"
      ? "inline-flex min-h-11 items-center justify-center rounded-[2px] border border-stone-deep px-6 py-4 text-[0.8125rem] uppercase tracking-[0.18em] text-espresso transition-colors hover:border-plum hover:text-plum"
      : "link-underline inline-flex min-h-11 min-w-[3.4rem] items-center justify-end whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-espresso-soft transition-colors duration-300 hover:text-plum";

  return (
    <Link href={href} className={className} data-account-link={session?.isStaff ? "staff" : session?.signedIn ? "member" : "guest"}>
      {label}
    </Link>
  );
}
