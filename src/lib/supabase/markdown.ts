import type { ArticleSection } from "@/data";

/**
 * A deliberately small Markdown subset for `care_guides.content_mdx`:
 * `##` sections, paragraphs, `-` and `1.` lists, `>` callouts, and pipe tables.
 * Anything richer belongs in the typed block model in `src/data/types.ts`.
 */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function stripEmphasis(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/_(.+?)_/g, "$1");
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

export function parseMarkdownSections(mdx: string): ArticleSection[] {
  const lines = mdx.replace(/\r\n/g, "\n").split("\n");
  const sections: ArticleSection[] = [];

  let current: ArticleSection | null = null;
  let paragraph: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  let callout: { lines: string[]; tone?: "note" | "warning" } | null = null;

  const ensureSection = (title: string): ArticleSection => {
    const section: ArticleSection = {
      id: `${slugifyHeading(title)}-${sections.length + 1}`,
      title,
      blocks: [],
    };
    sections.push(section);
    return section;
  };

  const flush = () => {
    if (!current) return;
    if (paragraph.length) {
      current.blocks.push({ type: "paragraph", text: stripEmphasis(paragraph.join(" ")) });
      paragraph = [];
    }
    if (list) {
      current.blocks.push(
        list.ordered
          ? { type: "list", items: list.items, ordered: true }
          : { type: "list", items: list.items },
      );
      list = null;
    }
    if (callout) {
      const [first = "", ...rest] = callout.lines;
      const titled = first.match(/^\*\*(.+?)\*\*$/);
      current.blocks.push({
        type: "callout",
        title: titled ? (titled[1] ?? "Note") : "Note",
        text: stripEmphasis((titled ? rest : callout.lines).join(" ")),
        tone: callout.tone ?? "note",
      });
      callout = null;
    }
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] ?? "";
    const trimmed = line.trim();

    if (!trimmed) {
      flush();
      continue;
    }

    const heading = trimmed.match(/^(#{2,3})\s+(.*)$/);
    if (heading) {
      flush();
      current = ensureSection((heading[2] ?? "").trim());
      continue;
    }

    if (/^>\s?/.test(trimmed)) {
      if (paragraph.length || list) flush();
      callout ??= { lines: [] };
      const text = trimmed.replace(/^>\s?/, "");
      if (/never|do not|don't|avoid|warning/i.test(text) && !callout.tone) callout.tone = "warning";
      callout.lines.push(text);
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      if (paragraph.length) flush();
      callout = null;
      list ??= { ordered: false, items: [] };
      list.items.push(stripEmphasis(trimmed.replace(/^[-*]\s+/, "")));
      continue;
    }

    const ordered = trimmed.match(/^\d+\.\s+(.*)$/);
    if (ordered) {
      if (paragraph.length) flush();
      callout = null;
      list ??= { ordered: true, items: [] };
      list.items.push(stripEmphasis(ordered[1] ?? ""));
      continue;
    }

    if (trimmed.startsWith("|") && (lines[i + 1] ?? "").includes("---")) {
      flush();
      callout = null;
      const head = parseTableRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && (lines[i] ?? "").trim().startsWith("|")) {
        rows.push(parseTableRow(lines[i] ?? ""));
        i += 1;
      }
      i -= 1;
      current?.blocks.push({ type: "table", head, rows });
      continue;
    }

    if (list || callout) flush();
    paragraph.push(trimmed);
  }

  flush();
  return sections.filter((section) => section.blocks.length > 0);
}

export function takeawaysFromSections(sections: ArticleSection[]): string[] {
  const firstList = sections.flatMap((section) => section.blocks).find((block) => block.type === "list");
  return firstList && firstList.type === "list" ? firstList.items.slice(0, 4) : [];
}
