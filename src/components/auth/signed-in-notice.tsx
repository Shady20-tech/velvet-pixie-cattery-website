import Link from "next/link";

import { signOutAction } from "@/lib/auth/actions";
import type { Viewer } from "@/lib/auth/session";

/**
 * Shown on the sign-in and register pages when a session already exists. The
 * pages stay open rather than bouncing to the desk, so the breeder can look at
 * them, switch accounts, or sign out.
 */
export function SignedInNotice({ viewer }: { viewer: Viewer }) {
  return (
    <div className="mt-6 border border-champagne bg-champagne/10 p-4">
      <p className="text-[0.6875rem] uppercase tracking-[0.16em] text-gold-ink">Already signed in</p>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-espresso-soft">
        You are signed in as <strong className="font-medium text-espresso">{viewer.email}</strong>. The
        form below signs you in to a different account.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-4 text-[0.6875rem] uppercase tracking-[0.14em]">
        <Link
          href={viewer.isStaff ? "/admin" : "/account"}
          className="text-plum underline decoration-champagne underline-offset-4"
        >
          {viewer.isStaff ? "Open the desk" : "Open your account"}
        </Link>
        <form action={signOutAction}>
          <button type="submit" className="text-espresso-muted hover:text-plum">
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
