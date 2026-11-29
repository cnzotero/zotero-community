import { CITATION_FORMAT_LABELS, licenseLabel } from "./styles.ts";
import stylesIndex from "./styles-index.json" with { type: "json" };

export interface StyleEntry {
  id: string;
  title: string;
  titleShort?: string;
  source: string;
  use: string;
  standard?: string;
  citationFormat: string;
  fields?: string[];
  defaultLocale?: string;
  updated?: string;
  license: { url: string; text: string };
  page: string;
  file?: string;
  documentation?: string[];
  template?: string;
}

export interface OfficialStyle extends StyleEntry {
  slug: string;
  zhName: string;
  formatLabel: string;
  licenseShort: string;
}

const ZH_NAMES: Record<string, string> = {
  "china-national-standard-gb-t-7714-2025-numeric": "GB/T 7714—2025 顺序编码（中文国标）",
  "china-national-standard-gb-t-7714-2025-author-date": "GB/T 7714—2025 著者-出版年（中文国标）",
  "china-national-standard-gb-t-7714-2025-note": "GB/T 7714—2025 注释（中文国标）",
  "china-national-standard-gb-t-7714-2015-numeric": "GB/T 7714—2015 顺序编码（中文国标）",
  "china-national-standard-gb-t-7714-2015-author-date": "GB/T 7714—2015 著者-出版年（中文国标）",
  "china-national-standard-gb-t-7714-2015-note": "GB/T 7714—2015 注释（中文国标）",
  "chinese-gb7714-2005-numeric": "GB/T 7714—2005 顺序编码（中文国标）",
  "chinese-gb7714-2005-author-date": "GB/T 7714—2005 著者-出版年（中文国标）",
  "chinese-gb7714-1987-numeric": "GB/T 7714—1987 顺序编码（中文国标）",
  "acta-physica-sinica": "物理学报（Acta Physica Sinica）",
  "building-structure": "建筑结构（Building Structure）",
  "law-citation-manual": "法学引注手册（中国法学引注体例）",
  "national-natural-science-foundation-of-china": "国家自然科学基金（NSFC 申请书参考文献）",
};

export function styleSlugFromId(id: string): string {
  return id.split("/").pop() ?? "";
}

const ALL_ROWS = stylesIndex.styles as StyleEntry[];

export const OFFICIAL_STYLES: OfficialStyle[] = ALL_ROWS
  .filter((s) => s.source === "csl")
  .map((s) => {
    const slug = styleSlugFromId(s.id);
    const formatLabel = CITATION_FORMAT_LABELS[s.citationFormat] ?? s.citationFormat;
    return {
      ...s,
      slug,
      zhName: ZH_NAMES[slug] ?? s.title,
      formatLabel,
      licenseShort: licenseLabel(s.license.url),
    };
  });

export const OFFICIAL_STYLE_SLUGS: string[] = OFFICIAL_STYLES.map((s) => s.slug);

export function officialStyleBySlug(slug: string): OfficialStyle | null {
  return OFFICIAL_STYLES.find((s) => s.slug === slug) ?? null;
}

export function styleDetailPath(slug: string): string {
  return `/styles/${slug}`;
}

export function styleFaqs(s: OfficialStyle): { q: string; a: string }[] {
  return [
    {
      q: `如何在 Zotero 中安装「${s.zhName}」引用样式？`,
      a: `打开 Zotero 的「设置 → 引用（Cite）→ 获取更多样式…」，搜索「${s.title}」或通过本页提供的 Zotero 官方样式库入口点击标题即可一键安装，无需手动下载或搬运 .csl 文件。`,
    },
    {
      q: `使用「${s.zhName}」时，英文文献和中文文献出现“等 / et al.”混用或大小写不对怎么办？`,
      a: "在 Zotero 中检查对应文献条目的「语言（Language）」字段：中文文献填写 zh-CN，英文文献填写 en-US，避免写成“中文”或“English”。修改后在 Word 或 WPS 的 Zotero 选项卡中点击 Refresh 刷新即可。",
    },
    {
      q: `在 Word 或 WPS 中怎么切换为「${s.zhName}」？`,
      a: "打开文档后点击 Zotero 选项卡中的「Document Preferences（文档首选项）」，在样式列表中选中该样式并确认，文档中的正文引文与文末参考文献表会自动同步更新。投稿或提交学位论文前，请以目标期刊或学校的最新格式说明为准。",
    },
  ];
}
