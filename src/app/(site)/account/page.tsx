import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { signOutAction } from "@/lib/auth/actions";
import { getViewer } from "@/lib/auth/session";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Your account",
  description: "Manage the account you use to apply for a kitten or write to Velvet Pixie Cattery.",
  path: "/account",
  noIndex: true,
});

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const viewer = await getViewer();
  if (!viewer) redirect("/account/sign-in?next=/account");

  return (
    <section className="py-16 sm:py-20">
      <div className="shell max-w-3xl">
        <p className="eyebrow text-gold-ink">Your account</p>
        <h1 className="mt-4 display-2 text-espresso">Signed in as {viewer.email}</h1>
        <p className="mt-4 lead text-espresso-soft">
          {viewer.emailConfirmed
            ? "Your email is confirmed, so applications and enquiries from this account reach us."
            : "Your email is not confirmed yet — check your inbox before applying."}
        </p>

        <dl className="mt-10 grid gap-px border border-stone bg-stone sm:grid-cols-2">
          <div className="bg-ivory p-5">
            <dt className="text-[0.75rem] uppercase tracking-[0.18em] text-espresso-muted">Email</dt>
            <dd className="mt-1 text-espresso">{viewer.email}</dd>
          </div>
          <div className="bg-ivory p-5">
            <dt className="text-[0.75rem] uppercase tracking-[0.18em] text-espresso-muted">Status</dt>
            <dd className="mt-1 text-espresso">
              {viewer.emailConfirmed ? "Confirmed" : "Waiting for confirmation"}
            </dd>
          </div>
        </dl>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/apply"
            className="inline-flex items-center gap-2 rounded-[2px] bg-plum px-7 py-3.5 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-plum-deep"
          >
            Apply for a kitten <span aria-hidden="true">→</span>
          </Link>
          <form action={signOutAction}>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-[2px] border border-stone-deep px-7 py-3.5 text-[0.8125rem] uppercase tracking-[0.18em] text-espresso transition-colors hover:border-plum hover:text-plum"
            >
              Sign out
            </button>
          </form>
        </div>

        {viewer.isStaff ? (
          <p className="mt-8 border-l-2 border-champagne pl-4 text-[0.9375rem] text-espresso-muted">
            This account is staff.{" "}
            <Link href="/admin" className="text-plum underline decoration-champagne underline-offset-4">
              Open the dashboard
            </Link>
            .
          </p>
        ) : null}
      </div>
    </section>
  );
}
