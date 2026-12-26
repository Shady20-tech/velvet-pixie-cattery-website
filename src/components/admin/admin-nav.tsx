"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/applications", label: "Applications" },
  { href: "/admin/cats", label: "Kings & Queens" },
  { href: "/admin/litters", label: "Litters & kittens" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/guides", label: "Care guides" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin sections" className="flex flex-col px-3">
      {ITEMS.map((item) => {
        const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`border-l-2 py-2.5 pl-3 pr-3 text-[0.7rem] uppercase tracking-[0.16em] transition-colors ${
              active
                ? "border-champagne bg-ivory/[0.07] text-ivory"
                : "border-transparent text-ivory/60 hover:bg-ivory/[0.04] hover:text-ivory"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
