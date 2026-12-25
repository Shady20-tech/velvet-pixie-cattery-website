import type { Metadata } from "next";
import { Suspense } from "react";

import { ConfirmClient } from "@/app/auth/confirm/confirm-client";

export const metadata: Metadata = {
  title: "Confirming your email",
  robots: { index: false, follow: false },
};

export default function ConfirmPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="shell max-w-2xl">
        <Suspense
          fallback={
            <div className="border border-stone bg-ivory p-7">
              <p className="eyebrow text-gold-ink">Confirming</p>
              <h1 className="mt-3 font-display text-[1.6rem] text-espresso">One moment…</h1>
            </div>
          }
        >
          <ConfirmClient />
        </Suspense>
      </div>
    </section>
  );
}
