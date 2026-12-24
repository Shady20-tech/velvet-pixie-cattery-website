import Link from "next/link";

import { ButtonLink } from "@/components/ui/button-link";
import { Ornament } from "@/components/ui/ornament";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-20">
      <div className="shell text-center">
        <Ornament className="mx-auto text-champagne" />
        <p className="eyebrow mt-8">Error 404</p>
        <h1 className="mt-4 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.05] text-espresso">
          This page has wandered off.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[1rem] leading-relaxed text-espresso-muted">
          The link may be old, or the page may not exist yet. The kittens are still where you left
          them.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/kittens" variant="outline">
            Available kittens
          </ButtonLink>
        </div>
        <p className="mt-8 text-[0.8125rem] uppercase tracking-[0.18em] text-espresso-muted">
          Or{" "}
          <Link href="/faq" className="link-underline text-plum">
            read the FAQ
          </Link>
        </p>
      </div>
    </section>
  );
}
