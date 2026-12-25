import Link from "next/link";

import { Logo } from "@/components/ui/logo";
import { Ornament } from "@/components/ui/ornament";
import { SocialLinks } from "@/components/ui/social-links";
import { footerNav, legalNav, siteConfig, siteDirectory } from "@/lib/site";

const contactRows = [
  { label: "Adoptions & waitlist", email: siteConfig.emails.adoptions },
  { label: "Health & records", email: siteConfig.emails.health },
  { label: "General & press", email: siteConfig.emails.hello },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-aubergine text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(92,61,78,0.55),transparent_65%)]"
      />
      <div className="shell relative">
        <div className="grid gap-14 border-b border-ivory/10 py-16 lg:grid-cols-[1.1fr_1.9fr] lg:gap-20 lg:py-20">
          <div>
            <Logo tone="inverse" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/80">
              A TICA &amp; CFA registered cattery raising Devon Rex and Sphynx kittens underfoot —
              health-tested parents, honest contracts, and adopters who stay in touch.
            </p>

            <ul className="mt-8 space-y-4">
              {contactRows.map((row) => (
                <li key={row.email}>
                  <span className="block text-[0.8125rem] uppercase tracking-[0.2em] text-ivory/80">
                    {row.label}
                  </span>
                  <a
                    href={`mailto:${row.email}`}
                    className="mt-1 inline-block text-[0.9375rem] text-ivory/85 transition-colors hover:text-ivory"
                  >
                    {row.email}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-7 border-l border-ivory/20 pl-4">
              <span className="block text-[0.8125rem] uppercase tracking-[0.2em] text-ivory/80">
                Cattery
              </span>
              <p className="mt-1 text-[0.9375rem] text-ivory/85">{siteConfig.location.display}</p>
              <p className="text-[0.8125rem] text-ivory/70">Visits and pickup by appointment</p>
              <Link
                href="/contact"
                className="link-underline mt-2 inline-block text-[0.8125rem] uppercase tracking-[0.16em] text-champagne-light hover:text-ivory"
              >
                Contact &amp; enquiries →
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {(["TICA", "CFA"] as const).map((registry) => (
                <span
                  key={registry}
                  className="border border-ivory/20 px-3.5 py-2 text-[0.8125rem] uppercase tracking-[0.22em] text-ivory/85"
                >
                  {registry} Registered
                </span>
              ))}
              <span className="border border-ivory/20 px-3.5 py-2 text-[0.8125rem] uppercase tracking-[0.22em] text-ivory/85">
                Health Tested Parents
              </span>
            </div>

            <div className="mt-8">
              <p className="text-[0.8125rem] uppercase tracking-[0.2em] text-ivory/80">
                Follow the litters
              </p>
              <SocialLinks className="mt-3" />
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="text-[0.8125rem] font-medium uppercase tracking-[0.26em] text-champagne-light">
                  {group.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[0.9375rem] text-ivory/80 transition-colors hover:text-ivory"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <nav aria-label="All pages" className="border-b border-ivory/10 py-8">
          <h2 className="text-[0.8125rem] font-medium uppercase tracking-[0.26em] text-champagne-light">
            Every page on this site
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5">
            {siteDirectory.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[0.875rem] text-ivory/75 transition-colors hover:text-ivory"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-b border-ivory/10 py-8">
          <div className="flex items-start gap-3">
            <span aria-hidden="true" className="mt-1.5 text-[0.8125rem] text-champagne">
              ◆
            </span>
            <p className="max-w-4xl text-[0.8125rem] leading-relaxed text-ivory/80">
              <span className="uppercase tracking-[0.18em] text-ivory/85">Scam warning:</span>{" "}
              Velvet Pixie Cattery only writes from @{siteConfig.domain}. We never request deposits
              through social media DMs or gift cards, and we never ship a kitten without a signed
              contract. Verify any offer with us before sending money.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-5 py-9 text-center">
          <Ornament className="text-champagne/50" />
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {legalNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-underline text-[0.8125rem] uppercase tracking-[0.18em] text-ivory/80 transition-colors hover:text-ivory"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="link-underline text-[0.8125rem] uppercase tracking-[0.18em] text-ivory/80 transition-colors hover:text-ivory"
              >
                Contact
              </Link>
            </li>
          </ul>
          <p className="text-[0.8125rem] uppercase tracking-[0.22em] text-ivory/80">
            © {new Date().getFullYear()} {siteConfig.name} · All rights reserved ·{" "}
            {siteConfig.location.display}
          </p>
        </div>
      </div>
    </footer>
  );
}
