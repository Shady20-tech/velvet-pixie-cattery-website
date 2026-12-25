import Link from "next/link";

export type CatFilter = "all" | "devon-rex" | "sphynx" | "kings" | "queens";

const filters: { key: CatFilter; label: string; short: string }[] = [
  { key: "all", label: "All cats", short: "All" },
  { key: "devon-rex", label: "Devon Rex", short: "Devon Rex" },
  { key: "sphynx", label: "Sphynx", short: "Sphynx" },
  { key: "kings", label: "Kings (studs)", short: "Kings" },
  { key: "queens", label: "Queens", short: "Queens" },
];

type FilterTabsProps = {
  active: CatFilter;
  counts: Record<CatFilter, number>;
};

export function FilterTabs({ active, counts }: FilterTabsProps) {
  return (
    <nav aria-label="Filter breeding cats" className="border-y border-stone">
      <ul className="shell flex flex-wrap items-stretch gap-px py-px">
        {filters.map((filter) => {
          const isActive = filter.key === active;
          const href = filter.key === "all" ? "/kings-and-queens" : `/kings-and-queens?filter=${filter.key}`;

          return (
            <li key={filter.key}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                scroll={false}
                className={`group flex items-baseline gap-2 px-4 py-4 text-[0.8125rem] uppercase tracking-[0.18em] transition-colors duration-300 sm:px-5 ${
                  isActive
                    ? "bg-plum text-ivory"
                    : "text-espresso-muted hover:bg-sand/60 hover:text-espresso"
                }`}
              >
                <span className="hidden sm:inline">{filter.label}</span>
                <span className="sm:hidden">{filter.short}</span>
                <span
                  className={`text-[0.75rem] tracking-[0.08em] ${
                    isActive ? "text-ivory/70" : "text-espresso-muted/70"
                  }`}
                >
                  {counts[filter.key]}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function filterCats<T extends { breed: string; role: string }>(
  cats: T[],
  filter: CatFilter,
): T[] {
  switch (filter) {
    case "devon-rex":
      return cats.filter((cat) => cat.breed === "devon-rex");
    case "sphynx":
      return cats.filter((cat) => cat.breed === "sphynx");
    case "kings":
      return cats.filter((cat) => cat.role === "stud");
    case "queens":
      return cats.filter((cat) => cat.role === "dam");
    default:
      return cats;
  }
}

export function parseCatFilter(value: string | string[] | undefined): CatFilter {
  const raw = Array.isArray(value) ? value[0] : value;
  const keys: CatFilter[] = ["devon-rex", "sphynx", "kings", "queens"];
  return keys.includes(raw as CatFilter) ? (raw as CatFilter) : "all";
}
