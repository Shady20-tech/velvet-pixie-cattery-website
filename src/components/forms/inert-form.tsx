"use client";

import type { ReactNode } from "react";

/** The application form is emailed until the backend lands; this stops the
    browser's implicit Enter-key submission from reloading the page. */
export function InertForm({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <form className={className} onSubmit={(event) => event.preventDefault()}>
      {children}
    </form>
  );
}
