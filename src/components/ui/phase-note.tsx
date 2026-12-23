import type { ReactNode } from "react";

type PhaseNoteProps = {
  phase: string;
  title: string;
  children: ReactNode;
  className?: string;
};

/**
 * Marks a section that is intentionally reserved for a later build phase, so
 * the placeholder reads as deliberate rather than unfinished.
 */
export function PhaseNote({ phase, title, children, className = "" }: PhaseNoteProps) {
  return (
    <div
      className={`relative border border-dashed border-stone-deep bg-ivory/70 p-6 sm:p-8 ${className}`}
    >
      <div className="mb-3 flex items-center gap-3">
        <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-champagne" />
        <span className="eyebrow eyebrow-muted">{phase}</span>
      </div>
      <h3 className="text-xl text-espresso">{title}</h3>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-espresso-muted">{children}</p>
    </div>
  );
}
