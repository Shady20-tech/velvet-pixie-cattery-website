import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { messageForError } from "@/lib/auth/forms";
import { SignedInNotice } from "@/components/auth/signed-in-notice";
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
  searchParams: Promise<{ next?: string | string[]; error?: string | string[]; sent?: string | string[] }>;
}) {
  const { next, error, sent } = await searchParams;
  const destination = safeNext(next);
  const sentEmail = Array.isArray(sent) ? sent[0] : sent;

  const viewer = await getViewer();

  return (
    <section className="py-16 sm:py-20">
      <div className="shell grid max-w-5xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="eyebrow text-gold-ink">Accounts</p>
          <h1 className="mt-4 display-2 text-espresso">Sign in</h1>
          <p className="mt-4 lead text-espresso-soft">
            One door for everyone. Applications and enquiries come from a confirmed account — it takes
            a moment, and it keeps the scammers out of your inbox as much as ours.
          </p>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-espresso-muted">
            The breeder signs in here too and lands straight in the cattery desk.
          </p>
        </div>
        <div className="border border-stone bg-ivory p-6 sm:p-8">
          {viewer ? <SignedInNotice viewer={viewer} /> : null}
          <AuthForm
            defaultMode="sign-in"
            next={destination}
            initialError={messageForError(Array.isArray(error) ? error[0] : error)}
            sentEmail={sentEmail}
          />
          <p className="mt-6 text-[0.875rem] text-espresso-muted">
            <Link
              href="/account/register"
              className="text-plum underline decoration-champagne underline-offset-4"
            >
              New here? Create an account →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
