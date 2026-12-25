import { DocumentPreview } from "@/components/ui/document-preview";
import { formatDate, type Cat } from "@/data";

const statusStyles = {
  clear: "border-sage-ink/40 bg-sage/50 text-sage-ink",
  negative: "border-sage-ink/40 bg-sage/50 text-sage-ink",
  pending: "border-gold-ink/40 bg-sand/60 text-gold-ink",
} as const;

const statusLabels = {
  clear: "Clear",
  negative: "Negative",
  pending: "Awaiting result",
} as const;

function plusOneYear(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCFullYear(date.getUTCFullYear() + 1);
  return date.toISOString().slice(0, 10);
}

export function HealthRecord({ cat }: { cat: Cat }) {
  const hasPending = cat.health.some((test) => test.status === "pending");
  const hcm = cat.health.find((test) => test.key === "hcm-echo");

  return (
    <div className="border border-stone bg-ivory">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-stone px-6 py-5">
        <h3 className="text-[1.15rem] text-espresso">Screening record</h3>
        <p className="text-[0.8125rem] uppercase tracking-[0.16em] text-espresso-muted">
          {hasPending ? "Partial — one result pending" : "All results in"}
        </p>
      </div>

      <div className="grid gap-px bg-stone sm:grid-cols-2">
        {cat.health.map((test) => (
          <div key={test.key} className="bg-ivory p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="max-w-[16rem] text-[1rem] leading-snug text-espresso">{test.label}</p>
              <span
                className={`shrink-0 border px-2.5 py-1 text-[0.6875rem] uppercase tracking-[0.14em] ${
                  statusStyles[test.status]
                }`}
              >
                {statusLabels[test.status]}
              </span>
            </div>
            <p className="mt-1 text-[0.8125rem] uppercase tracking-[0.12em] text-espresso-muted">
              {test.method}
            </p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso-soft">{test.result}</p>
            <p className="mt-3 text-[0.8125rem] text-espresso-muted">
              {test.status === "pending" ? "Scheduled" : "Tested"} {formatDate(test.date)}
            </p>
          </div>
        ))}

        {cat.health.length % 2 === 1 ? (
          <div className="bg-alabaster/60 p-5 sm:p-6">
            <p className="max-w-[16rem] text-[1rem] leading-snug text-espresso">
              Re-screening schedule
            </p>
            <p className="mt-1 text-[0.8125rem] uppercase tracking-[0.12em] text-espresso-muted">
              Breeder protocol
            </p>
            <ul className="mt-3 grid gap-1.5 text-[0.875rem] leading-relaxed text-espresso-soft">
              <li>Cardiac echo annually for life</li>
              <li>FeLV / FIV before entry to the program</li>
              <li>DNA panels once, repeated only if a test changes</li>
            </ul>
            {hcm ? (
              <p className="mt-3 text-[0.8125rem] text-espresso-muted">
                Next echo due {formatDate(plusOneYear(hcm.date))}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 border-t border-stone px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-[0.875rem] leading-relaxed text-espresso-muted">
          Full reports, including the cardiologist&apos;s read, are sent as PDFs to approved
          adopters. The button below opens a sample so you know what you will receive.
        </p>
        {cat.healthRecord ? (
          <DocumentPreview
            href={cat.healthRecord.href}
            title={`${cat.callName} — screening summary`}
            note="Sample document — a layout example, not this cat's veterinary record. Request the real report from health@velvetpixiecattery.com."
          >
            View sample PDF
          </DocumentPreview>
        ) : null}
      </div>
    </div>
  );
}
