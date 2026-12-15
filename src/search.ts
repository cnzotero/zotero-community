import type { GuideEntry, PluginCategory, PluginEntry } from "./content.ts";
import type { Article } from "./guides/markdown.ts";

function norm(s: string): string {
  return s.normalize("NFKC").toLowerCase().trim();
}

function matches(haystack: string[], query: string): boolean {
  const terms = norm(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;
  const text = haystack.map(norm).join(" ");
  return terms.every((t) => text.includes(t));
}

export function filterPlugins(
  list: readonly PluginEntry[],
  opts: { query?: string; category?: PluginCategory | "all" },
): PluginEntry[] {
  const category = opts.category ?? "all";
  return list.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      matches([p.name, p.author, p.summary], opts.query ?? ""),
  );
}

/** 按文章的可见文字匹配，链接地址、图片路径和标记不参与。 */
export function filterArticles(articles: Article[], query: string): Article[] {
  if (!query.trim()) return articles;
  const terms = norm(query).split(/\s+/);
  const hits = (value: string) => {
    const compact = norm(value).replace(/\s+/g, "");
    return terms.every(t => compact.includes(t));
  };
  const top: Article[] = [], summaries: Article[] = [], body: Article[] = [];
  for (const a of articles) {
    if (hits(a.title)) { top.push(a); continue; }
    const intro = a.title + "\n" + a.description;
    if (hits(intro)) { summaries.push(a); continue; }
    const blocks = a.blocks.map(b => {
      if (b.t === "image") return b.alt;
      if (b.t === "code") return b.v;
      if ("items" in b) return b.items.map(row => row.map(x => x.v).join("")).join(" ");
      return b.inline.map(x => x.v).join("");
    });
    if (hits(intro + "\n" + blocks.join("\n"))) body.push(a);
  }
  return [...top, ...summaries, ...body];
}

export function filterGuides(
  list: readonly GuideEntry[],
  opts: { query?: string; topic?: GuideEntry["topic"] | "all" },
): GuideEntry[] {
  const topic = opts.topic ?? "all";
  return list.filter(
    (g) => (topic === "all" || g.topic === topic) && matches([g.title, g.summary, g.topic], opts.query ?? ""),
  );
}

/** 全站搜索:教程 + 插件,各自保持原顺序。 */
export function searchAll(
  plugins: readonly PluginEntry[],
  guides: readonly GuideEntry[],
  query: string,
): { plugins: PluginEntry[]; guides: GuideEntry[] } {
  return { plugins: filterPlugins(plugins, { query }), guides: filterGuides(guides, { query }) };
}
