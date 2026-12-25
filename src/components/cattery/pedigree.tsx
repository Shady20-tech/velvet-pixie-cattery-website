import type { Cat, PedigreeAncestor } from "@/data";

function AncestorCard({
  ancestor,
  label,
}: {
  ancestor: { name: string; detail: string };
  label: string;
}) {
  return (
    <div className="border border-stone bg-ivory px-4 py-3">
      <p className="text-[0.625rem] uppercase tracking-[0.2em] text-gold-ink">{label}</p>
      <p className="mt-1.5 text-[0.9375rem] leading-snug text-espresso">{ancestor.name}</p>
      <p className="mt-0.5 text-[0.75rem] text-espresso-muted">{ancestor.detail}</p>
    </div>
  );
}

function Branch({ ancestor, side }: { ancestor: PedigreeAncestor; side: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="border border-champagne/70 bg-sand/30 px-4 py-3.5">
        <p className="text-[0.625rem] uppercase tracking-[0.2em] text-gold-ink">{side}</p>
        <p className="mt-1.5 text-[1rem] leading-snug text-espresso">{ancestor.name}</p>
        <p className="mt-0.5 text-[0.8125rem] text-espresso-muted">{ancestor.detail}</p>
      </div>
      {ancestor.sire || ancestor.dam ? (
        <div className="relative ml-3 grid gap-2 border-l border-stone pl-3 sm:ml-4 sm:pl-4">
          {ancestor.sire ? <AncestorCard ancestor={ancestor.sire} label="Grandsire" /> : null}
          {ancestor.dam ? <AncestorCard ancestor={ancestor.dam} label="Granddam" /> : null}
        </div>
      ) : null}
    </div>
  );
}

export function Pedigree({ cat }: { cat: Cat }) {
  return (
    <div className="border border-stone bg-alabaster/50">
      <div className="border-b border-stone px-6 py-5">
        <h3 className="text-[1.15rem] text-espresso">Pedigree</h3>
        <p className="mt-1 text-[0.875rem] leading-relaxed text-espresso-muted">
          Three generations, as registered. Full five-generation certificates are attached to the
          kitten paperwork.
        </p>
      </div>

      <div className="grid gap-6 p-6 sm:grid-cols-2 sm:gap-8">
        <Branch ancestor={cat.pedigree.sire} side="Sire" />
        <Branch ancestor={cat.pedigree.dam} side="Dam" />
      </div>

      <div className="border-t border-stone px-6 py-4">
        <p className="text-[0.75rem] uppercase tracking-[0.18em] text-espresso-muted">
          {cat.registeredName} · {cat.colour} {cat.pattern.toLowerCase()}
        </p>
      </div>
    </div>
  );
}
