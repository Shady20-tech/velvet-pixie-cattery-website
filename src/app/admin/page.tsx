import type { Metadata } from "next";
import Link from "next/link";

import { Logo } from "@/components/ui/logo";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Cattery Admin",
  description: "Private cattery administration area.",
  path: "/admin",
  noIndex: true,
});

const planned = [
  "Supabase email/password authentication with a single owner account",
  "Litter and kitten records: status, colour, sex, photos, reservation history",
  "Application review queue with approve / decline / waitlist actions",
  "Automatic Resend confirmations from adoptions@velvetpixiecattery.com",
  "Health document storage for HCM scans, panels and vaccine records",
];

export default function AdminPage() {
  return (
    <section className="flex min-h-[70vh] items-center bg-alabaster/40 py-20">
      <div className="shell">
        <div className="mx-auto max-w-xl border border-stone bg-ivory p-8 sm:p-12">
          <Logo />
          <p className="eyebrow mt-10">Phase 5 · Private area</p>
          <h1 className="mt-4 text-[clamp(1.8rem,3.6vw,2.6rem)] leading-[1.08] text-espresso">
            Cattery admin is not open yet.
          </h1>
          <p className="mt-5 text-[1rem] leading-relaxed text-espresso-muted">
            This route is reserved for the cattery owner. Authentication, records and email
            automation arrive in Phase 5, after the public site is complete.
          </p>

          <ul className="mt-7 space-y-2.5 border-t border-stone pt-6">
            {planned.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[0.9375rem] text-espresso-soft">
                <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-champagne" />
                {item}
              </li>
            ))}
          </ul>

          <Link
            href="/"
            className="mt-9 inline-flex items-center gap-2 text-[0.8125rem] uppercase tracking-[0.18em] text-plum transition-colors hover:text-plum-deep"
          >
            <span className="link-underline">Return to the website</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
