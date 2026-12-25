"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { getBrowserSupabase } from "@/lib/supabase/browser";

type Phase = "working" | "done" | "error";

const MESSAGES: Record<string, string> = {
  "Email link is invalid or has expired":
    "That link has expired. Sign in and we will send a fresh one.",
  "Token has expired or is invalid":
    "That link has expired. Sign in and we will send a fresh one.",
};

function safeNext(value: string | null): string {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : "/account";
}

export function ConfirmClient() {
  const params = useSearchParams();
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("working");
  const [message, setMessage] = useState("");
  const started = useRef(false);

  const next = safeNext(params.get("next"));

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const run = async () => {
      const supabase = getBrowserSupabase();
      if (!supabase) {
        setPhase("error");
        setMessage("Accounts are not connected on this deployment yet.");
        return;
      }

      const linkError = params.get("error_description") ?? params.get("error");
      if (linkError) {
        setPhase("error");
        setMessage(MESSAGES[linkError] ?? decodeURIComponent(linkError.replaceAll("+", " ")));
        return;
      }

      const tokenHash = params.get("token_hash");
      const type = params.get("type");
      const code = params.get("code");

      if (tokenHash && type) {
        const { error } = await supabase.auth.verifyOtp({
          token_hash: tokenHash,
          type: type as "signup" | "email" | "recovery" | "invite" | "magiclink" | "email_change",
        });
        if (error) {
          setPhase("error");
          setMessage(MESSAGES[error.message] ?? error.message);
          return;
        }
      } else if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) {
          setPhase("error");
          setMessage(MESSAGES[error.message] ?? error.message);
          return;
        }
      } else {
        // Implicit flow: the browser client consumes the tokens in the hash.
        const { data, error } = await supabase.auth.getSession();
        if (error || !data.session) {
          setPhase("error");
          setMessage("That link did not carry a usable session. Sign in to continue.");
          return;
        }
      }

      setPhase("done");
      router.replace(next);
      router.refresh();
    };

    // Start on a microtask so the first render is never blocked by the exchange.
    void Promise.resolve().then(run);
  }, [next, params, router]);

  if (phase === "error") {
    return (
      <div className="border border-rose-ink/40 bg-blush/40 p-7">
        <p className="eyebrow text-rose-ink">Link not usable</p>
        <h1 className="mt-3 font-display text-[1.6rem] leading-tight text-espresso">
          We could not confirm that link.
        </h1>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso-soft">{message}</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href="/account/sign-in"
            className="inline-flex items-center gap-2 rounded-[2px] bg-plum px-6 py-3 text-[0.8125rem] uppercase tracking-[0.18em] text-ivory hover:bg-plum-deep"
          >
            Go to sign in
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-[2px] border border-stone-deep px-6 py-3 text-[0.8125rem] uppercase tracking-[0.18em] text-espresso hover:border-plum hover:text-plum"
          >
            Ask us for help
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-stone bg-ivory p-7">
      <p className="eyebrow text-gold-ink">{phase === "done" ? "Confirmed" : "Confirming"}</p>
      <h1 className="mt-3 font-display text-[1.6rem] leading-tight text-espresso">
        {phase === "done" ? "You are signed in." : "One moment — checking your link."}
      </h1>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso-soft">
        {phase === "done"
          ? "Taking you to your account…"
          : "This only takes a second. Do not close the tab."}
      </p>
    </div>
  );
}
