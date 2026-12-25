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
    <nav aria-label="Admin sections" className="flex gap-1 overflow-x-auto">
      {ITEMS.map((item) => {
        const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap border-b-2 px-3 py-2.5 text-[0.6875rem] uppercase tracking-[0.16em] transition-colors ${
              active
                ? "border-champagne text-ivory"
                : "border-transparent text-ivory/70 hover:text-ivory"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
