import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { messageForError } from "@/lib/auth/forms";
import { SignedInNotice } from "@/components/auth/signed-in-notice";
import { getViewer } from "@/lib/auth/session";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Create an account",
  description: "Create an account to apply for a kitten or write to Velvet Pixie Cattery.",
  path: "/account/register",
  noIndex: true,
});

export const dynamic = "force-dynamic";

function safeNext(value: string | string[] | undefined): string {
  const next = Array.isArray(value) ? value[0] : value;
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/account";
}

export default async function RegisterPage({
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
          <h1 className="mt-4 display-2 text-espresso">Create an account</h1>
          <p className="mt-4 lead text-espresso-soft">
            One address, one password, one confirmation email. We use it to reply about your
            application — never for marketing, and never shared.
          </p>
        </div>
        <div className="border border-stone bg-ivory p-6 sm:p-8">
          {viewer ? <SignedInNotice viewer={viewer} /> : null}
          <AuthForm
            defaultMode="register"
            next={destination}
            initialError={messageForError(Array.isArray(error) ? error[0] : error)}
            sentEmail={sentEmail}
          />
          <p className="mt-6 text-[0.875rem] text-espresso-muted">
            <Link
              href="/account/sign-in"
              className="text-plum underline decoration-champagne underline-offset-4"
            >
              Already have an account? Sign in →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
