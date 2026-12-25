import { kittenStatusLabels, type KittenStatus } from "@/data";

const styles: Record<KittenStatus, string> = {
  available: "border-sage-ink/50 bg-sage text-sage-ink",
  "under-evaluation": "border-gold-ink/50 bg-sand text-gold-ink",
  reserved: "border-stone-deep bg-alabaster text-espresso-muted",
  home: "border-stone-deep bg-alabaster text-espresso-muted",
};

export function StatusPill({ status }: { status: KittenStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[0.6875rem] uppercase tracking-[0.14em] ${styles[status]}`}
    >
      {status === "available" ? (
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-sage-ink" />
      ) : null}
      {kittenStatusLabels[status]}
    </span>
  );
}
