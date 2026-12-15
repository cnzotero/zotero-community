// 教程用的小型 Markdown 解析:只支持教程实际用到的语法(标题、段落、列表、代码块、引用、
// 站内配图、行内代码/加粗/链接)。不使用 innerHTML:浏览器里转成 React 元素,构建时转成已转义的 HTML 字符串。
// 链接只允许 http(s) 与站内路径,其余一律当普通文字,杜绝 javascript: 之类的注入。
// HTML 注释(<!-- 截图:... -->,给贡献者的拍摄清单)只留在文稿里,不进页面。
import { isGuideCategory, type GuideCategory } from "./categories.ts";

export interface Frontmatter {
  title: string;
  description: string;
  slug: string;
  order: number;
  sources: string[];
  /** 首次发布日期 YYYY-MM-DD(可选,没有就不显示、不写进结构化数据) */
  published?: string;
  /** 最近一次内容更新日期 YYYY-MM-DD(可选) */
  updated?: string;
  /** 分类(可选,取值固定,见 categories.ts) */
  category?: GuideCategory;
}

export type Inline =
  | { t: "text"; v: string }
  | { t: "code"; v: string }
  | { t: "strong"; v: string }
  | { t: "link"; v: string; href: string; external: boolean };

export type Block =
  | { t: "h2"; inline: Inline[] }
  | { t: "h3"; inline: Inline[] }
  | { t: "p"; inline: Inline[] }
  | { t: "ul"; items: Inline[][] }
  | { t: "ol"; items: Inline[][] }
  | { t: "quote"; inline: Inline[] }
  | { t: "image"; src: string; alt: string }
  | { t: "code"; lang: string; v: string };

export interface Article extends Frontmatter {
  blocks: Block[];
}

const unquote = (s: string) => s.trim().replace(/^"(.*)"$/s, "$1").replace(/^'(.*)'$/s, "$1");

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * 解析文件头的简单 YAML:title / description / slug / order / published / updated / category / sources(列表)。
 * 不认识的字段一律忽略,不报错;category 的取值必须是固定分类之一。
 */
export function parseFrontmatter(src: string): { meta: Frontmatter; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src);
  if (!m) throw new Error("缺少文件头");
  const meta: Frontmatter = { title: "", description: "", slug: "", order: 0, sources: [] };
  let inSources = false;
  for (const line of m[1].split(/\r?\n/)) {
    const item = /^\s+-\s+(.*)$/.exec(line);
    if (inSources && item) { meta.sources.push(unquote(item[1])); continue; }
    inSources = false;
    const kv = /^([a-z]+):\s*(.*)$/.exec(line);
    if (!kv) continue;
    const [, k, v] = kv;
    if (k === "sources") { inSources = true; continue; }
    if (k === "title") meta.title = unquote(v);
    else if (k === "description") meta.description = unquote(v);
    else if (k === "slug") meta.slug = unquote(v);
    else if (k === "order") meta.order = Number(v) || 0;
    else if (k === "published" || k === "updated") {
      const d = unquote(v);
      if (!DATE.test(d)) throw new Error(`${k} 日期格式应为 YYYY-MM-DD: ${d}`);
      meta[k] = d;
    } else if (k === "category") {
      const c = unquote(v);
      if (!isGuideCategory(c)) throw new Error(`category 不是已有分类: ${c}`);
      meta.category = c;
    }
  }
  if (!meta.title || !meta.slug) throw new Error("文件头缺少 title 或 slug");
  if (!/^[a-z0-9][a-z0-9-]*$/.test(meta.slug)) throw new Error(`slug 不合法: ${meta.slug}`);
  return { meta, body: src.slice(m[0].length) };
}

// 站内路径必须是单个 / 开头:以 // 开头的是「协议相对地址」,会跳到别的网站,必须拒绝
const SAFE_HREF = /^(https?:\/\/[^\s<>"']+|\/(?!\/)[^\s<>"']*|#[\w-]+)$/;

export function parseInline(text: string): Inline[] {
  const out: Inline[] = [];
  const re = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index! > last) out.push({ t: "text", v: text.slice(last, m.index) });
    if (m[1] !== undefined) out.push({ t: "code", v: m[1] });
    else if (m[4] !== undefined) out.push({ t: "strong", v: m[4] });
    else if (SAFE_HREF.test(m[3])) out.push({ t: "link", v: m[2], href: m[3], external: /^https?:/.test(m[3]) });
    else out.push({ t: "text", v: m[2] }); // 不安全的链接只留文字
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push({ t: "text", v: text.slice(last) });
  return out;
}

const CJK = /[　-鿿＀-￯]$/;

export function parseBlocks(body: string): Block[] {
  const lines = body.split(/\r?\n/);
  const blocks: Block[] = [];
  let i = 0;
  let firstH1Skipped = false;
  const para: string[] = [];
  const flush = () => {
    if (para.length) {
      let text = "";
      for (const l of para) text += text && !CJK.test(text) ? " " + l : l;
      blocks.push({ t: "p", inline: parseInline(text) });
      para.length = 0;
    }
  };
  while (i < lines.length) {
    const line = lines[i];
    const fence = /^```(\w*)\s*$/.exec(line);
    if (fence) {
      flush();
      const code: string[] = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) code.push(lines[i++]);
      i++; // 结束围栏
      blocks.push({ t: "code", lang: fence[1], v: code.join("\n") });
      continue;
    }
    if (!line.trim()) { flush(); i++; continue; }
    if (/^\s*<!--/.test(line)) {
      flush();
      while (i < lines.length && !lines[i].includes("-->")) i++;
      i++; // 注释结束行
      continue;
    }
    const image = /^!\[([^\]]+)\]\((\/images\/guides\/[a-z0-9-]+\.(?:png|jpg|webp))\)$/.exec(line.trim());
    if (image) {
      flush();
      blocks.push({ t: "image", src: image[2], alt: image[1] });
      i++;
      continue;
    }
    const h = /^(#{1,3})\s+(.*)$/.exec(line);
    if (h) {
      flush();
      if (h[1] === "#") { if (!firstH1Skipped) { firstH1Skipped = true; i++; continue; } }
      blocks.push(h[1] === "###" ? { t: "h3", inline: parseInline(h[2].trim()) } : { t: "h2", inline: parseInline(h[2].trim()) });
      i++;
      continue;
    }
    if (/^\s*>\s?/.test(line)) {
      flush();
      const q: string[] = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) q.push(lines[i++].replace(/^\s*>\s?/, ""));
      blocks.push({ t: "quote", inline: parseInline(q.join(" ")) });
      continue;
    }
    const li = /^\s*([-*]|\d+\.)\s+(.*)$/.exec(line);
    if (li) {
      flush();
      const ordered = /\d/.test(li[1]);
      const items: Inline[][] = [];
      while (i < lines.length) {
        const m = /^\s*([-*]|\d+\.)\s+(.*)$/.exec(lines[i]);
        if (m && /\d/.test(m[1]) === ordered) { items.push(parseInline(m[2])); i++; continue; }
        // 缩进的续行并入上一项
        if (items.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s/.test(lines[i])) {
          items[items.length - 1] = parseInline(lines[i].trim() ? textOf(items[items.length - 1]) + " " + lines[i].trim() : "");
          i++;
          continue;
        }
        break;
      }
      blocks.push(ordered ? { t: "ol", items } : { t: "ul", items });
      continue;
    }
    para.push(line.trim());
    i++;
  }
  flush();
  return blocks;
}

function textOf(inline: Inline[]): string {
  return inline.map((x) => (x.t === "link" ? `[${x.v}](${x.href})` : x.t === "code" ? `\`${x.v}\`` : x.t === "strong" ? `**${x.v}**` : x.v)).join("");
}

export function parseArticle(src: string): Article {
  const { meta, body } = parseFrontmatter(src);
  return { ...meta, blocks: parseBlocks(body) };
}

// ---------- 构建时:转成已转义的 HTML 字符串(供预渲染,正文进入静态页面) ----------

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function inlineToHtml(inline: Inline[]): string {
  return inline.map((x) => {
    if (x.t === "code") return `<code>${esc(x.v)}</code>`;
    if (x.t === "strong") return `<strong>${esc(x.v)}</strong>`;
    if (x.t === "link") return x.external ? `<a href="${esc(x.href)}" target="_blank" rel="noopener noreferrer">${esc(x.v)}</a>` : `<a href="${esc(x.href)}">${esc(x.v)}</a>`;
    return esc(x.v);
  }).join("");
}

export function blocksToHtml(blocks: Block[]): string {
  return blocks.map((b) => {
    if (b.t === "h2" || b.t === "h3") return `<${b.t}>${inlineToHtml(b.inline)}</${b.t}>`;
    if (b.t === "p") return `<p>${inlineToHtml(b.inline)}</p>`;
    if (b.t === "image") return `<p><img src="${esc(b.src)}" alt="${esc(b.alt)}" loading="lazy" style="max-width:100%;height:auto" /></p>`;
    if (b.t === "quote") return `<blockquote>${inlineToHtml(b.inline)}</blockquote>`;
    if (b.t === "code") return `<pre><code>${esc(b.v)}</code></pre>`;
    return `<${b.t}>${b.items.map((it: Inline[]) => `<li>${inlineToHtml(it)}</li>`).join("")}</${b.t}>`;
  }).join("");
}

/** 字数(汉字按 1 个,英文单词按 1 个),用来估算阅读时间。 */
export function wordCount(blocks: Block[]): number {
  const text = blocks.map((b) => (b.t === "ul" || b.t === "ol" ? b.items.map(textOf).join(" ") : b.t === "code" ? "" : b.t === "image" ? b.alt : textOf(b.inline))).join(" ");
  return (text.match(/[一-鿿]/g) ?? []).length + (text.replace(/[一-鿿]/g, " ").match(/[A-Za-z0-9]+/g) ?? []).length;
}

/** 保留站内已有的 #sec-N；正文、导航和结构化数据使用同一份章节位置。 */
export function guideSections(blocks: readonly Block[]) {
  const sections: { id: string; text: string; index: number }[] = [];
  blocks.forEach((b, index) => {
    if (b.t === "h2") sections.push({ id: "sec-" + (sections.length + 1), text: b.inline.map(x => x.v).join("").trim(), index });
  });
  return sections;
}
