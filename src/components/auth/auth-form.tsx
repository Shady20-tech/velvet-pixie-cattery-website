"use client";

import Link from "next/link";
import { useActionState, useState } from "react";

import { resendConfirmationAction, registerAction, signInAction } from "@/lib/auth/actions";
import { initialAuthState } from "@/lib/auth/state";

const inputClass =
  "w-full border border-stone bg-ivory px-4 py-3 text-[0.9375rem] text-espresso transition-colors placeholder:text-espresso-muted focus:border-plum focus:outline-none";
const labelClass = "mb-2 block text-[0.8125rem] uppercase tracking-[0.2em] text-espresso-muted";
const buttonClass =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[2px] bg-plum px-7 py-3.5 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-plum-deep disabled:cursor-not-allowed disabled:opacity-70";

export type AuthMode = "sign-in" | "register";

type AuthFormProps = {
  defaultMode?: AuthMode;
  next: string;
  variant?: "visitor" | "staff";
  onSwitchMode?: (mode: AuthMode) => void;
};

export function AuthForm({ defaultMode = "sign-in", next, variant = "visitor", onSwitchMode }: AuthFormProps) {
  const [mode, setMode] = useState<AuthMode>(defaultMode);
  const [signInState, signIn, signingIn] = useActionState(signInAction, initialAuthState);
  const [registerState, register, registering] = useActionState(registerAction, initialAuthState);
  const [resendState, resend, resending] = useActionState(resendConfirmationAction, initialAuthState);

  const state = mode === "sign-in" ? signInState : registerState;
  const pending = mode === "sign-in" ? signingIn : registering;
  const action = mode === "sign-in" ? signIn : register;

  function switchMode(nextMode: AuthMode) {
    setMode(nextMode);
    onSwitchMode?.(nextMode);
  }

  if (registerState.status === "sent" && mode === "register") {
    return (
      <div className="border border-sage-ink/40 bg-sage/30 p-6 sm:p-7">
        <p className="eyebrow text-sage-ink">Confirm your email</p>
        <h3 className="mt-3 font-display text-[1.45rem] leading-tight text-espresso">
          One more step, then you are in.
        </h3>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso-soft">
          We sent a confirmation link to <strong className="font-medium text-espresso">{registerState.message}</strong>.
          Open it on this device, and you will come back here signed in. Nothing is sent to us until your
          address is confirmed.
        </p>

        <form action={resend} className="mt-5 flex flex-wrap items-end gap-3">
          <input type="hidden" name="email" value={registerState.message ?? ""} />
          <button type="submit" disabled={resending} className={buttonClass}>
            {resending ? "Sending…" : "Resend the link"}
          </button>
          <button
            type="button"
            onClick={() => switchMode("sign-in")}
            className="text-[0.8125rem] uppercase tracking-[0.16em] text-plum underline decoration-champagne underline-offset-4"
          >
            I have confirmed already
          </button>
        </form>

        {resendState.status === "sent" ? (
          <p className="mt-3 text-[0.875rem] text-sage-ink">Another link is on its way.</p>
        ) : null}
        {resendState.status === "error" ? (
          <p className="mt-3 text-[0.875rem] text-rose-ink">{resendState.message}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div>
      <div className="flex gap-1 border-b border-stone" role="tablist" aria-label="Account access">
        {(["sign-in", "register"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={mode === tab}
            onClick={() => switchMode(tab)}
            className={`-mb-px border-b-2 px-4 py-3 text-[0.8125rem] uppercase tracking-[0.18em] transition-colors ${
              mode === tab
                ? "border-plum text-espresso"
                : "border-transparent text-espresso-muted hover:text-plum"
            }`}
          >
            {tab === "sign-in" ? "Sign in" : "Create an account"}
          </button>
        ))}
      </div>

      <form action={action} className="mt-6 grid gap-5" noValidate>
        <input type="hidden" name="next" value={next} />
        <div>
          <label className={labelClass} htmlFor={`${variant}-email`}>
            Email
          </label>
          <input
            id={`${variant}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="you@example.com"
            aria-invalid={state.field === "email" || undefined}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`${variant}-password`}>
            Password
          </label>
          <input
            id={`${variant}-password`}
            name="password"
            type="password"
            required
            autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
            minLength={mode === "sign-in" ? 6 : 8}
            className={inputClass}
            placeholder={mode === "sign-in" ? "Your password" : "At least eight characters"}
            aria-invalid={state.field === "password" || undefined}
          />
        </div>

        {state.status === "error" && state.message ? (
          <div role="alert" className="border-l-2 border-rose-ink bg-blush/40 px-4 py-3">
            <p className="text-[0.9375rem] leading-relaxed text-espresso-soft">{state.message}</p>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" disabled={pending} className={buttonClass}>
            {pending ? "One moment…" : mode === "sign-in" ? "Sign in" : "Create account"}
            <span aria-hidden="true">→</span>
          </button>
          {mode === "register" ? (
            <p className="max-w-xs text-[0.8125rem] leading-relaxed text-espresso-muted">
              We email a confirmation link. No marketing, ever.
            </p>
          ) : null}
        </div>
      </form>

      {variant === "staff" ? (
        <p className="mt-5 text-[0.875rem] leading-relaxed text-espresso-muted">
          Staff accounts are created in Supabase and added to the <code>staff</code> table. There is no
          self-service admin registration.
        </p>
      ) : (
        <p className="mt-5 text-[0.875rem] leading-relaxed text-espresso-muted">
          Your account exists so we can reply to a real person. We never publish it, and you can ask us
          to delete it at any time —{" "}
          <Link href="/contact" className="text-plum underline decoration-champagne underline-offset-4">
            write to us
          </Link>
          .
        </p>
      )}
    </div>
  );
}
