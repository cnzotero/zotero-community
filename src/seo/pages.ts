// 各页面的 SEO 元信息(标题、描述、规范路径)与插件详情页的生成规则。
// 预渲染脚本(构建时)和前端路由(浏览器里切换页面时)共用这一份,保证两边一致。
import type { Block } from "../guides/markdown.ts";
import { CATEGORIES, authorOf, cadenceText, compatSummary, downloadsText, formatStars, groupFacts, type Plugin } from "../plugins/lib.ts";

import { matchesTopic, topicList, topicOf } from "../plugins/topics.ts";
import { packOf } from "../plugins/packs.ts";
import { styleDetailPath, type OfficialStyle } from "../content/style-pages.ts";
import categoryCopy from "../content/category-copy.json" with { type: "json" };

export const SITE = "https://zoterocn.org";
export const SITE_NAME = "ZoteroCN 中文社区";
export const OG_IMAGE = `${SITE}/images/plugins/og-plugins.png`;

/** 页面类型:决定分享图等按类型区分的设置。 */
export type PageKind = "home" | "section" | "plugin" | "category" | "compat" | "topic" | "pack" | "guide" | "style" | "notfound";

/**
 * 各类页面的分享图(og:image)。目前只有一张通用图,全部回退到它;
 * 以后有了某类页面的专用图,在这里加一行即可,例如 plugin: `${SITE}/images/og/plugin.png`。
 */
export const OG_IMAGES: Partial<Record<PageKind, string>> = {};
export const ogImage = (kind: PageKind | undefined): string => (kind && OG_IMAGES[kind]) || OG_IMAGE;

/** 只使用正文中经 Markdown 解析器校验过的站内插图。 */
export function guideImage(blocks: readonly Block[]): string {
  const first = blocks.find((b) => b.t === "image");
  return first ? SITE + first.src : ogImage("guide");
}

export interface PageMeta {
  image?: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  kind?: PageKind;
  lang?: "zh-CN" | "en";
  /**
   * 是否允许搜索引擎收录,默认允许。设为 false 时页面带 noindex、不进 sitemap 与 llms.txt。
   * 筹备中的占位页先设为 false,有了实质内容后删掉这个字段即可。
   */
  indexable?: boolean;
}

export const isIndexable = (m: PageMeta): boolean => m.indexable !== false;
export const pageUrl = (path: string): string => `${SITE}${path === "/" ? "/" : path}`;

/** 中英文互链对(用于 head hreflang 与 sitemap xhtml:link)。 */
export const HREFLANG_PAIRS: { zh: string; en: string }[] = [
  { zh: "/", en: "/en" },
  { zh: "/plugins", en: "/en/plugins" },
  { zh: "/plugin", en: "/en/plugin" },
  { zh: "/compat/zotero-11", en: "/en/compat/zotero-11" },
  { zh: "/compat/zotero-10", en: "/en/compat/zotero-10" },
];

export function hreflangLinks(path: string): { lang: string; href: string }[] {
  const pair = HREFLANG_PAIRS.find((p) => p.zh === path || p.en === path);
  if (!pair) return [];
  return [
    { lang: "zh-CN", href: pageUrl(pair.zh) },
    { lang: "en", href: pageUrl(pair.en) },
    { lang: "x-default", href: pageUrl(pair.zh) },
  ];
}

// 标题与描述由独立的文案调研产出,逐条核对过字数与事实;不夸大、不给任何插件特殊对待。
// h1 就是页面上显示的大标题,页面组件直接读这里,保证静态页面与浏览器里看到的一致。
export const STATIC_PAGES: PageMeta[] = ([
  { path: "/", title: "ZoteroCN 中文社区｜Zotero 插件下载、插件商店与中文教程", description: "在 ZoteroCN 中文社区按 Zotero 7–11 版本与用途筛选插件，直达作者发布页下载 .xpi 安装包，或使用桌面插件市场在文库中更新，配套中文安装教程、期刊分区与 GB/T 7714 引用样式。", h1: "让 Zotero 更顺手,让研究更有条理", kind: "home" },
  { path: "/plugins", title: "Zotero 插件商店与插件下载｜ZoteroCN 中文社区", description: "收录 390+ 款 Zotero 7–11 开源插件，支持按 Zotero 版本、翻译/中文文献/期刊分区等用途筛选排序，直连作者原仓 .xpi 下载，并提供桌面插件市场一键更新。", h1: "Zotero 插件商店与插件下载" },
  { path: "/plugins/charts", title: "Zotero 插件排行榜（Awesome Zotero Plugins）｜按星标、下载量与更新热度排序", description: "Zotero 插件排行榜（Awesome Zotero Plugins）：每日同步 340+ 款在架插件的 GitHub 星标榜、累计下载榜、本周飙升榜、更新最勤榜与 Zotero 7–11 版本适配分布。", h1: "Zotero 插件排行榜" },
  { path: "/journals", title: "期刊查询｜中科院分区、JCR 分区、影响因子与中文核心查询", description: "直接浏览高频 SCI / SSCI 与中文核心期刊，或输入期刊名称、缩写、ISSN 查询中科院分区、JCR 分区、影响因子、CCF、北大核心与 CSSCI 收录情况。", h1: "期刊查询" },
  { path: "/submission", title: "投稿建议｜SCI 与中文期刊选刊、投稿前检查清单与审稿意见回复指南", description: "科研论文投稿实操指南：涵盖选刊 4 步核对、投稿前 10 项终检清单（参考文献格式、图表、伦理与匿名化）、审稿意见回复框架与常见初审拒稿避坑。", h1: "投稿建议" },
  { path: "/guides", title: "Zotero 使用教程｜插件安装、文献综述、开题报告与 Word 引用", description: "查找 Zotero 插件下载与安装步骤，整理中文文献、同步与备份文库，用证据表写文献综述、缩小开题问题，在 Word 中标注引文页码和切换 GB/T 7714 样式。另有插件开发教程。", h1: "Zotero 使用教程" },
  { path: "/styles", title: "Zotero 引用样式｜添加、切换与中文样式查找", description: "依据 Zotero 官方文档，说明引用样式（CSL）从哪里来、如何从官方样式库或本地文件添加、如何在 Word 与 LibreOffice 中切换，以及到哪里查找 GB/T 7714 等中文样式。投稿前以目标期刊最新要求为准。", h1: "Zotero 引用样式" },
  { path: "/forum", title: "Zotero 问答讨论｜高频排错速查与社区交流入口", description: "Zotero 中文社区问答与排错中心：按安装升级、插件兼容、Word/WPS 引用、WebDAV 同步与中文样式分类速查高频问题，并直达 GitHub Discussions 参与公开交流。", h1: "Zotero 问答讨论" },
  { path: "/rules", title: "收录与数据规则｜ZoteroCN 中文社区", description: "了解插件收录与自动下架条件、兼容范围、公开数据和排序规则。目录内的插件一视同仁，没有推荐位和付费置顶，唯一例外是本社区自己的插件单独展示；未声明的兼容范围不作推定。", h1: "收录与数据规则" },
  { path: "/open-data", title: "开放数据｜插件目录与引用样式的 JSON 格式说明", description: "本站公开的机器可读文件：插件目录 /data/catalog.json 与中文引用样式一览 /data/styles.json。逐字段说明类型、含义与来源，附示例请求、更新方式和字段只增不改的兼容承诺。", h1: "开放数据" },
  { path: "/delisted", title: "已下架插件与原因｜ZoteroCN 中文社区", description: "已下架插件名单,列出每个插件的下架原因、最近一次发布日期与下架日期。自动下架与社区管理下架分别按相应条件恢复。", h1: "已下架插件与原因", indexable: false },
  { path: "/plugin", title: "Zotero 插件市场下载与安装｜ZoteroCN 中文社区", description: "ZoteroCN 中文社区桌面插件市场（zotero-community.xpi），适配 Zotero 7–11，在文库内按用途与版本搜索、核对来源并一键安装更新 390+ 款开源插件。", h1: "Zotero 插件市场下载与安装" },
  { path: "/packs", title: "按科研阶段配 Zotero 插件｜本科生、硕士、博士与科研教师精选组合", description: "按本科毕业论文、硕士开题综述、博士 SCI 投稿与科研教师四个阶段，依据统一公开适配与活跃规则自动生成精简 Zotero 插件组合方案。", h1: "按科研阶段配插件" },
  { path: "/about", title: "关于本站｜ZoteroCN 中文社区", description: "了解 ZoteroCN 中文社区的用途与参与方式。本站由社区自发运营，提供插件信息、中文教程及期刊查询，与 Zotero 官方无隶属关系。", h1: "关于 ZoteroCN 中文社区" },
  { path: "/en", title: "Zotero Chinese Community — Zotero 7–11 Plugin Directory & Market (zoterocn.org)", description: "Independent open-source Zotero 7–11 plugin directory (340+ active plugins), in-app Zotero Plugin Market add-on, version compatibility lists, and open JSON feeds.", h1: "Zotero Chinese Community", lang: "en" },
  { path: "/en/plugins", title: "Zotero Plugin Store & Directory (340+ Active Plugins for Zotero 7–11)", description: "Browse 340+ active Zotero 7–11 plugins synced daily from authors' GitHub releases. Transparent rules, zero sponsored pins, direct .xpi release links.", h1: "Zotero Plugin Directory", lang: "en" },
  { path: "/en/plugin", title: "Zotero Plugin Market Add-on — Browse, Install & Update Zotero 7–11 Plugins In-App", description: "Open-source MIT Zotero Plugin Market add-on (zotero-community.xpi) for Zotero 7–11. Search, verify source repositories, and install or update plugins inside Zotero with zero telemetry.", h1: "Zotero Plugin Market Add-on", lang: "en" },
  { path: "/en/compat/zotero-11", title: "Zotero 11 Compatible Plugins — Declared Manifest Compatibility & Downloads", description: "Complete list of active plugins explicitly declaring compatibility with Zotero 11 in their public release manifests, sorted by GitHub stars.", h1: "Zotero 11 Compatible Plugins", lang: "en" },
  { path: "/en/compat/zotero-10", title: "Zotero 10 Compatible Plugins — Declared Manifest Compatibility & Downloads", description: "Complete list of active plugins explicitly declaring compatibility with Zotero 10 in their public release manifests, sorted by GitHub stars.", h1: "Zotero 10 Compatible Plugins", lang: "en" },
] as PageMeta[]).map((m): PageMeta => ({ kind: "section", ...m }));

/** 栏目页的元信息;页面组件用它取标题。 */
export function pageMeta(path: string): PageMeta {
  const m = STATIC_PAGES.find((x) => x.path === path);
  if (!m) throw new Error(`没有这个栏目页: ${path}`);
  return m;
}

const CAT = Object.fromEntries(CATEGORIES.map((c) => [c.key, c.label])) as Record<string, string>;

/** 插件详情页的元信息。描述只用事实字段拼出,不夸大、不对任何插件特殊对待。 */
/** 出现不止一次的插件名(同名不同作者);这些插件的标题要加上作者区分,避免页面标题重复。 */
export function duplicateNames(list: Plugin[]): Set<string> {
  const seen = new Set<string>();
  const dup = new Set<string>();
  for (const p of list) (seen.has(p.name) ? dup : seen).add(p.name);
  return dup;
}

export function pluginMeta(p: Plugin, dup = false): PageMeta {
  const compat = compatSummary(p).text;
  const translation = topicOf("translate");
  // 名称明确指向翻译时才改用该用途。仅在简介里提到翻译的多功能插件保留原分类。
  const purpose = translation && matchesTopic({ name: p.name, summary: "" }, translation)
    ? translation.label : CAT[p.category] ?? "";
  // 动态字段缺失就整句省略,不填 0、不猜测;星标只是热度,不代表质量
  const facts = [`${formatStars(p.stars)} 星标`, p.cadence ? cadenceText(p) : null, downloadsText(p)].filter(Boolean).join(",");
  return {
    path: `/plugins/${p.id}`,
    title: `${p.name}${dup ? `(${p.id})` : ""}｜Zotero ${purpose}插件`,
    description: `${p.summary} 作者 ${authorOf(p.id)}。适配范围:${compat}。${facts ? facts + "。" : ""}查看发布记录与下载入口。`.slice(0, 200),
    h1: p.name,
    kind: "plugin",
  };
}

// ---------- 分类落地页 ----------

export const CATEGORY_KEYS = CATEGORIES.map((c) => c.key as string);
export const categoryPath = (key: string) => `/categories/${key}`;
export const categoryIntro = (key: string): string => (categoryCopy as Record<string, string>)[key] ?? "";

/** 「Zotero AI 插件」「Zotero 阅读插件」:用途词取分类名,英文结尾时与「插件」之间留空格。 */
export const categoryTopic = (label: string): string => `Zotero ${label}${/[A-Za-z0-9]$/.test(label) ? " " : ""}插件`;

/** 版本范围文案:「Zotero 7–10」或只有一个版本时「Zotero 10」。 */
const majorRange = (min: number, max: number): string => (min === max ? `Zotero ${min}` : `Zotero ${min}–${max}`);

/**
 * 分类页元信息。标题里的数量、描述里的适配范围与最近发布日期都从数据里算出;
 * 算不出的项整句省略,不推断。只有 1~2 款的分类标题不叫「大全」。
 * plugins 传全部插件(函数内按分类筛选)。
 */
export function categoryMeta(key: string, plugins: Plugin[]): PageMeta | null {
  const c = CATEGORIES.find((x) => x.key === key);
  if (!c) return null;
  const topic = categoryTopic(c.label);
  const f = groupFacts(plugins.filter((p) => p.category === key));
  const facts = [
    `收录 ${f.count} 款 ${topic}`,
    f.min !== null && f.max !== null ? `其中 ${f.declared} 款声明了适配版本,覆盖 ${majorRange(f.min, f.max)}` : null,
    f.latest ? `最近一次发布于 ${f.latest}` : null,
  ].filter(Boolean).join(",");
  return {
    path: categoryPath(key),
    title: `${topic}${f.count > 2 ? "大全" : ""}(${f.count} 款):用途、适配版本与下载`,
    description: `${facts}。逐一列出用途简介、适配版本与下载入口,按 GitHub 星标排序,未声明的适配范围不作推定。`,
    h1: topic,
    kind: "category",
  };
}

/** 分类页内容指纹用的稳定事实:不含每天都可能变的「最近一次发布」日期。 */
export function categoryStableFacts(key: string, plugins: Plugin[]): { count: number; declared: number; min: number | null; max: number | null } {
  const { count, declared, min, max } = groupFacts(plugins.filter((p) => p.category === key));
  return { count, declared, min, max };
}

export const categoryLabel = (key: string): string => CAT[key] ?? "";

// ---------- Zotero 版本兼容页 ----------

export const compatPath = (major: number): string => `/compat/zotero-${major}`;

/** 版本兼容页的统计口径,页面开头原样展示。 */
export const COMPAT_SCOPE = "以各插件在公开发布说明中声明的适配范围为准,未声明的不计入。";

export function compatMeta(major: number, count: number): PageMeta {
  return {
    path: compatPath(major),
    title: `Zotero ${major} 兼容的插件(${count} 款):适配范围与下载`,
    description: `${count} 款插件在公开发布说明中声明适配 Zotero ${major}。逐一列出用途简介、适配范围与下载入口,按 GitHub 星标排序;未声明适配范围的插件不计入。`,
    h1: `Zotero ${major} 兼容的插件`,
    kind: "compat",
  };
}

// ---------- 功能专题页 ----------

export const topicPath = (key: string): string => `/topics/${key}`;
export const topicIntro = (key: string): string => topicOf(key)?.intro ?? "";

/**
 * 功能专题页元信息(翻译、引用、笔记……)。数量与适配范围都从数据里算出,算不出的项整句省略。
 * plugins 传全部在架插件(函数内按专题规则筛选)。
 */
export function topicMeta(key: string, plugins: Plugin[]): PageMeta | null {
  const t = topicOf(key);
  if (!t) return null;
  const name = categoryTopic(t.label);
  const f = groupFacts(topicList(plugins, key));
  const facts = [
    `收录 ${f.count} 款 ${name}`,
    f.min !== null && f.max !== null ? `其中 ${f.declared} 款声明了适配版本,覆盖 ${majorRange(f.min, f.max)}` : null,
    f.latest ? `最近一次发布于 ${f.latest}` : null,
  ].filter(Boolean).join(",");
  return {
    path: topicPath(key),
    title: `${name}${f.count > 2 ? "大全" : ""}(${f.count} 款):用途、适配版本与下载`,
    description: `${facts}。按插件名称或简介里的用途词收录,逐一列出用途简介、适配版本与下载入口,按 GitHub 星标排序。`,
    h1: name,
    kind: "topic",
  };
}

// ---------- 按科研阶段配插件页 ----------

export const packPath = (key: string): string => `/packs/${key}`;

export function packMeta(key: string): PageMeta | null {
  const p = packOf(key);
  if (!p) return null;
  return {
    path: packPath(key),
    title: `${p.label} Zotero 插件搭配方案｜${SITE_NAME}`,
    description: p.description,
    h1: `${p.label} Zotero 插件搭配`,
    kind: "pack",
  };
}

// ---------- 官方中文引用样式详情页 ----------

export function styleDetailMeta(s: OfficialStyle): PageMeta {
  return {
    path: styleDetailPath(s.slug),
    title: `${s.zhName} Zotero 引用样式安装与 Word/WPS 配置｜${SITE_NAME}`,
    description: `Zotero 官方样式库收录的「${s.zhName}」（${s.formatLabel}，适用${s.use}）：样式 ID、Zotero 7–11 一键安装步骤、Word/WPS 切换与中英文混排排错指南。`.slice(0, 180),
    h1: s.zhName,
    kind: "style",
  };
}
