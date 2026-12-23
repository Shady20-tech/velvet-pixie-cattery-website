import { faqs, type FaqItem } from "@/lib/content";

type FaqListProps = {
  items?: FaqItem[];
  className?: string;
};

export function FaqList({ items = faqs, className = "" }: FaqListProps) {
  return (
    <div className={`border-t border-stone ${className}`}>
      {items.map((item) => (
        <details key={item.question} className="group border-b border-stone">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-[1.15rem] leading-snug text-espresso transition-colors group-hover:text-plum sm:text-[1.3rem]">
              {item.question}
            </span>
            <span
              aria-hidden="true"
              className="relative mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center"
            >
              <span className="absolute h-px w-4 bg-plum transition-transform duration-300" />
              <span className="absolute h-4 w-px bg-plum transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
            </span>
          </summary>
          <div className="max-w-2xl pb-6 text-[0.925rem] leading-relaxed text-espresso-muted">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
