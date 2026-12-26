"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { AccountLink } from "@/components/layout/account-link";
import { Logo } from "@/components/ui/logo";
import { mainNav, siteConfig } from "@/lib/site";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activePath, setActivePath] = useState(pathname);

  // Close the mobile menu during navigation without a post-render effect.
  if (activePath !== pathname) {
    setActivePath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-ivory/92 backdrop-blur-md transition-all duration-500 ${
        scrolled ? "border-stone shadow-[0_10px_30px_-28px_rgba(30,27,24,0.6)]" : "border-transparent"
      }`}
    >
      <div className="shell flex items-center justify-between gap-6">
        <div className={`transition-all duration-500 ${scrolled ? "py-3.5" : "py-5"}`}>
          <Logo priority />
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-2.5 xl:flex">
          {mainNav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={active}
                aria-current={active ? "page" : undefined}
                className={`link-underline whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.07em] transition-colors duration-300 ${
                  active ? "text-plum" : "text-espresso-soft hover:text-plum"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <span aria-hidden="true" className="hidden h-4 w-px bg-stone-deep 2xl:block" />
          <AccountLink />
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/apply"
            className="hidden items-center gap-2 whitespace-nowrap rounded-[2px] bg-plum px-3.5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ivory transition-colors duration-300 hover:bg-plum-deep md:inline-flex"
          >
            Apply for a Kitten
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] border border-stone text-espresso transition-colors hover:border-espresso/40 xl:hidden"
          >
            <span
              className={`h-px w-5 bg-current transition-transform duration-300 ${
                open ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-5 bg-current transition-transform duration-300 ${
                open ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        // Collapsed by max-height, so it has to be pulled out of the tab order
        // and the accessibility tree while closed.
        inert={!open}
        className={`overflow-hidden border-t border-stone bg-ivory transition-[max-height,opacity] duration-500 ease-out xl:hidden ${
          open ? "max-h-[calc(100dvh-5rem)] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="shell max-h-[calc(100dvh-5rem)] overflow-y-auto py-6">
          <nav aria-label="Mobile" className="flex flex-col">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-baseline justify-between border-b border-stone/70 py-3.5 ${
                    active ? "text-plum" : "text-espresso"
                  }`}
                >
                  <span className="font-display text-2xl">{item.label}</span>
                  <span className="hidden max-w-[45%] text-right text-[0.8125rem] uppercase leading-snug tracking-[0.2em] text-espresso-muted sm:block">
                    {item.summary}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-7 flex flex-col gap-4">
            <Link
              href="/apply"
              className="inline-flex items-center justify-center rounded-[2px] bg-plum px-6 py-4 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ivory"
            >
              Apply for a Kitten
            </Link>
            <AccountLink variant="drawer" />
            <div className="text-[0.8125rem] leading-relaxed text-espresso-muted">
              <p className="uppercase tracking-[0.2em]">Adoptions</p>
              <a
                href={`mailto:${siteConfig.emails.adoptions}`}
                className="mt-1 inline-block text-espresso hover:text-plum"
              >
                {siteConfig.emails.adoptions}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
