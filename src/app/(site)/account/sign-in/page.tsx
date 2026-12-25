import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AuthForm } from "@/components/auth/auth-form";
import { getViewer } from "@/lib/auth/session";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Sign in",
  description: "Sign in to apply for a kitten or write to Velvet Pixie Cattery.",
  path: "/account/sign-in",
  noIndex: true,
});

export const dynamic = "force-dynamic";

function safeNext(value: string | string[] | undefined): string {
  const next = Array.isArray(value) ? value[0] : value;
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/account";
}

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const { next } = await searchParams;
  const destination = safeNext(next);

  const viewer = await getViewer();
  if (viewer) redirect(destination);

  return (
    <section className="py-16 sm:py-20">
      <div className="shell grid max-w-5xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="eyebrow text-gold-ink">Accounts</p>
          <h1 className="mt-4 display-2 text-espresso">Sign in</h1>
          <p className="mt-4 lead text-espresso-soft">
            Applications and enquiries come from a confirmed account. It takes a moment, and it keeps
            the scammers out of your inbox as much as ours.
          </p>
        </div>
        <div className="border border-stone bg-ivory p-6 sm:p-8">
          <AuthForm defaultMode="sign-in" next={destination} />
        </div>
      </div>
    </section>
  );
}
