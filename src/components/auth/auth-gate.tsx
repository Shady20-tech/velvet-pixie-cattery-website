"use client";

import { useActionState } from "react";

import { AuthForm } from "@/components/auth/auth-form";
import { resendConfirmationAction } from "@/lib/auth/actions";
import { initialAuthState } from "@/lib/auth/state";

export type GateViewer = { email: string; emailConfirmed: boolean } | null;

type AuthGateProps = {
  viewer: GateViewer;
  next: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
};

/**
 * Wraps a form that must come from a confirmed account. The server decides who
 * is signed in, so there is no loading flash; the API route checks again.
 */
export function AuthGate({
  viewer,
  next,
  eyebrow = "Account required",
  title = "Sign in to send this.",
  description = "Applications and enquiries come from an account with a confirmed email, so we can reply to a real person and keep scammers out.",
  children,
}: AuthGateProps) {
  const [resendState, resend, resending] = useActionState(resendConfirmationAction, initialAuthState);

  if (viewer?.emailConfirmed) return <>{children}</>;

  if (viewer && !viewer.emailConfirmed) {
    return (
      <div className="border border-champagne/60 bg-sand/30 p-6 sm:p-8">
        <p className="eyebrow text-gold-ink">One step left</p>
        <h3 className="mt-3 font-display text-[1.5rem] leading-tight text-espresso">
          Confirm {viewer.email} to continue.
        </h3>
        <p className="mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-espresso-soft">
          The link is in your inbox — it may be in spam the first time. Nothing you write here is sent
          to us until the address is confirmed.
        </p>
        <form action={resend} className="mt-5 flex flex-wrap items-center gap-4">
          <input type="hidden" name="email" value={viewer.email} />
          <button
            type="submit"
            disabled={resending}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-[2px] bg-plum px-6 py-3 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-plum-deep disabled:opacity-70"
          >
            {resending ? "Sending…" : "Send the link again"}
          </button>
          {resendState.status === "sent" ? (
            <span className="text-[0.875rem] text-sage-ink">Sent. Check your inbox.</span>
          ) : null}
          {resendState.status === "error" ? (
            <span className="text-[0.875rem] text-rose-ink">{resendState.message}</span>
          ) : null}
        </form>
      </div>
    );
  }

  return (
    <div className="border border-stone bg-ivory p-6 sm:p-8">
      <p className="eyebrow text-gold-ink">{eyebrow}</p>
      <h3 className="mt-3 font-display text-[clamp(1.4rem,2.4vw,1.85rem)] leading-tight text-espresso">
        {title}
      </h3>
      <p className="mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-espresso-soft">{description}</p>
      <div className="mt-6">
        <AuthForm next={next} />
      </div>
    </div>
  );
}
