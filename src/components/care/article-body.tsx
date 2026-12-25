import type { ArticleBlock } from "@/data";

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p className="mt-4 text-[1rem] leading-[1.75] text-espresso-soft">{block.text}</p>;

    case "list":
      return block.ordered ? (
        <ol className="mt-5 grid gap-3">
          {block.items.map((item, index) => (
            <li key={item} className="flex gap-3 text-[1rem] leading-relaxed text-espresso-soft">
              <span className="font-display text-[0.9375rem] leading-[1.6] text-gold-ink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="mt-5 grid gap-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-[1rem] leading-relaxed text-espresso-soft">
              <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rotate-45 bg-champagne" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case "callout":
      return (
        <aside
          className={`mt-6 border-l-2 pl-5 ${
            block.tone === "warning" ? "border-rose-ink bg-blush/40" : "border-champagne bg-sand/40"
          } py-4 pr-5`}
        >
          <p className="text-[0.75rem] uppercase tracking-[0.2em] text-gold-ink">{block.title}</p>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-espresso-soft">{block.text}</p>
        </aside>
      );

    case "table":
      return (
        <div className="mt-6 overflow-x-auto border border-stone">
          <table className="w-full border-collapse text-left text-[0.9375rem]">
            <thead>
              <tr className="bg-sand/50">
                {block.head.map((cell) => (
                  <th
                    key={cell}
                    scope="col"
                    className="px-4 py-3 text-[0.6875rem] uppercase tracking-[0.16em] text-espresso-muted"
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")} className="border-t border-stone">
                  {row.map((cell, index) => (
                    <td
                      key={`${cell}-${index}`}
                      className={`px-4 py-3 align-top leading-relaxed ${
                        index === 0 ? "text-espresso" : "text-espresso-soft"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    default:
      return null;
  }
}

export function ArticleBody({ sections }: { sections: { id: string; title: string; blocks: ArticleBlock[] }[] }) {
  return (
    <div className="grid gap-12">
      {sections.map((section, index) => (
        <section key={section.id} id={section.id} className="scroll-mt-28">
          <div className="flex items-baseline gap-3 border-b border-stone pb-3">
            <span className="font-display text-[0.9375rem] tracking-[0.2em] text-gold-ink">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2 className="text-[clamp(1.35rem,2.4vw,1.85rem)] leading-tight text-espresso">
              {section.title}
            </h2>
          </div>
          {section.blocks.map((block, blockIndex) => (
            <Block key={`${section.id}-${blockIndex}`} block={block} />
          ))}
        </section>
      ))}
    </div>
  );
}
