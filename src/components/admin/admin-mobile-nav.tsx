"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { AdminNav } from "@/components/admin/admin-nav";

/** The desk's sections as a disclosure under the small-screen header. */
export function AdminMobileNav({ email, signOut }: { email: string; signOut: React.ReactNode }) {
  const pathname = usePathname();
  // Remember the route the panel was opened on: any navigation closes it
  // without an effect.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;

  return (
    <>
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        <Link href="/admin" className="flex items-baseline gap-2">
          <span className="font-display text-[1.1rem] leading-none">Velvet Pixie</span>
          <span className="border border-champagne/50 px-1.5 py-0.5 text-[0.5rem] uppercase tracking-[0.2em] text-champagne-light">
            Desk
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setOpenedAt(open ? null : pathname)}
          aria-expanded={open}
          aria-controls="admin-mobile-sections"
          className="inline-flex items-center gap-2 border border-ivory/25 px-3 py-2 text-[0.625rem] uppercase tracking-[0.16em] text-ivory/80 transition-colors hover:border-champagne/60 hover:text-ivory"
        >
          {open ? "Close" : "Sections"}
          <svg
            aria-hidden="true"
            viewBox="0 0 10 6"
            className={`h-1.5 w-2.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          >
            <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
      </div>

      {open ? (
        <div id="admin-mobile-sections" className="border-t border-ivory/10 pb-5">
          <AdminNav />
          <div className="mt-4 flex flex-col gap-3 px-4 text-[0.625rem] uppercase tracking-[0.16em]">
            <span className="truncate normal-case tracking-normal text-ivory/50">{email}</span>
            <Link href="/" className="text-ivory/70 hover:text-ivory">
              View site
            </Link>
            {signOut}
          </div>
        </div>
      ) : null}
    </>
  );
}
