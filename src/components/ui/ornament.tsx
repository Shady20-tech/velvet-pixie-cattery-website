export function Ornament({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 12"
      className={`h-3 w-[120px] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M0 6h46" />
      <path d="M74 6h46" />
      <path d="M60 1.5 64.5 6 60 10.5 55.5 6z" />
      <circle cx="49.5" cy="6" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="70.5" cy="6" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

type RegistryBadgeProps = {
  registry: "TICA" | "CFA";
  registration: string | null;
  note?: string;
};

export function RegistryBadge({ registry, registration, note }: RegistryBadgeProps) {
  return (
    <div className="flex items-center gap-3 border border-stone bg-ivory px-3.5 py-2.5">
      <span className="font-display text-[1rem] tracking-[0.08em] text-espresso">{registry}</span>
      <span aria-hidden="true" className="h-7 w-px bg-stone-deep" />
      <span className="flex flex-col">
        <span className="text-[0.8125rem] uppercase tracking-[0.22em] text-espresso-muted">
          {note ?? "Registered"}
        </span>
        {registration ? (
          <span className="mt-1 text-[0.8125rem] tracking-[0.08em] text-espresso-soft">
            {registration}
          </span>
        ) : null}
      </span>
    </div>
  );
}
