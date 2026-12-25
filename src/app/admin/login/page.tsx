import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { AuthForm } from "@/components/auth/auth-form";
import { signOutAction } from "@/lib/auth/actions";
import { getViewer } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";

export const metadata: Metadata = {
  title: "Staff sign in",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

function safeNext(value: string | string[] | undefined): string {
  const next = Array.isArray(value) ? value[0] : value;
  return next && next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin";
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const { next } = await searchParams;
  const destination = safeNext(next);

  const configured = isSupabaseConfigured();
  const viewer = configured ? await getViewer() : null;

  if (viewer?.isStaff) redirect(destination);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center px-6 py-16">
      <div className="border border-stone bg-ivory p-7 sm:p-9">
        <p className="eyebrow text-gold-ink">Cattery desk</p>
        <h1 className="mt-3 font-display text-[1.8rem] leading-tight text-espresso">
          Staff sign in
        </h1>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso-muted">
          The dashboard is for the breeder only. Visitors do not need this page —{" "}
          <Link href="/account/sign-in" className="text-plum underline decoration-champagne underline-offset-4">
            sign in to your account
          </Link>{" "}
          to apply instead.
        </p>

        <div className="mt-6">
          {!configured ? (
            <div className="border-l-2 border-champagne bg-sand/30 px-4 py-3 text-[0.9375rem] leading-relaxed text-espresso-soft">
              Supabase is not configured on this deployment, so there is nothing to sign in to yet.
              Add <code className="text-espresso">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
              <code className="text-espresso">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>.
            </div>
          ) : viewer && !viewer.isStaff ? (
            <div className="border-l-2 border-rose-ink bg-blush/40 px-4 py-3 text-[0.9375rem] leading-relaxed text-espresso-soft">
              <p>
                You are signed in as {viewer.email}, which is not a staff account. Sign out and use the
                breeder&apos;s login.
              </p>
              <form action={signOutAction} className="mt-3">
                <button
                  type="submit"
                  className="rounded-[2px] border border-stone-deep px-4 py-2 text-[0.6875rem] uppercase tracking-[0.14em] text-espresso hover:border-plum hover:text-plum"
                >
                  Sign out
                </button>
              </form>
            </div>
          ) : (
            <AuthForm defaultMode="sign-in" next={destination} variant="staff" />
          )}
        </div>
      </div>

      <p className="mt-6 text-center text-[0.75rem] uppercase tracking-[0.16em] text-espresso-muted">
        <Link href="/" className="hover:text-plum">
          ← Back to velvetpixiecattery.com
        </Link>
      </p>
    </div>
  );
}
