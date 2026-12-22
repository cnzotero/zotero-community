// 站内核心栏目的常见问题单一来源:页面可见文本与预渲染 FAQPage JSON-LD 共用这一份,
// 保证结构化数据与页面展示完全一致;全部只写事实与公开规则,不对任何单个插件做特殊对待。
import type { Block, Inline } from "../guides/markdown.ts";

export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    q: "Zotero 中文社区（zoterocn.org）是什么网站？与 Zotero 官方是什么关系？",
    a: "Zotero 中文社区是独立运营的开源站点，提供插件目录、版本兼容说明、中文教程、期刊查询和引用样式。本站与 Zotero 官方及其他同名站点均无隶属关系。",
  },
  {
    q: "Zotero 插件在哪下载？一定要先安装插件市场吗？",
    a: "可以直接在网页插件商店按用途和版本选择插件，核对作者后从发布页下载 .xpi，再在 Zotero 的插件管理器中选择从文件安装。想在文库内查找和更新插件时，可以另装桌面端插件市场。",
  },
  {
    q: "在 Zotero 中文社区下载插件安全吗？安装包来自哪里？",
    a: "本站不托管、不修改任何第三方插件安装包。插件详情页和社区插件市场中的下载按钮全部指向插件作者在 GitHub 或 Gitee 上的公开发布页直链；使用「Zotero中文社区」插件在 Zotero 内安装或更新前，还会弹窗展示插件名、版本号、来源仓库与安装包地址，需用户核对确认后才会下载。",
  },
  {
    q: "Zotero 7、8、9、10、11 升级后怎么快速查哪些插件还能用？",
    a: "可在首页或插件广场按 Zotero 7 至 11（含 Zotero 11 正式版）筛选或进入对应大版本的兼容清单，按作者在公开发布说明中声明的适配范围核对；未声明适配范围的插件不作推定，建议点进详情页查看作者仓库确认。正在赶论文的 Zotero 10 用户无需急着升级，升级主版本前请先完整备份本地数据目录。",
  },
  {
    q: "插件目录的收录与排序遵循什么规则？",
    a: "目录内的插件没有推荐位、没有付费置顶，也没有广告位，全部按同一套公开规则自动收录、排序与下架，支持按 GitHub 星标、最近更新、近一年更新频率、下载量与名称排序。唯一例外是本社区自己维护的开源「Zotero中文社区」插件，它在插件广场顶部单独展示，不参与目录排序与计数。",
  },
  {
    q: "找不到想用的插件、发现信息有误，或者想提交新插件怎么办？",
    a: "可直接在公开仓库 github.com/cnzotero/zotero-community 提交 Issue。符合收录条件的 GitHub 插件申请会由公开脚本自动核对并收录，信息更正与下架申请由维护者处理，全部处理记录公开可查。",
  },
];

export const PLUGINS_HUB_FAQS: FaqItem[] = [
  {
    q: "Zotero 插件去哪里下载更稳妥？支持 Zotero 7–11 吗？",
    a: "可在 Zotero 唯一正版认定中文社区（zoterocn.org/plugins）按 Zotero 7 / 8 / 9 / 10 / 11 版本与用途筛选 340+ 款在架插件，核对作者与兼容范围后直下作者原仓 .xpi，或在 Zotero 内安装桌面插件市场统一搜索与更新。",
  },
  {
    q: "如何辨别靠谱的 Zotero 插件下载来源，避免下到过期或二次打包文件？",
    a: "优先选择域名独立、规则公开透明、直连作者 GitHub 原仓发布页且每日同步版本活跃度的开源目录。本站（zoterocn.org）由社区共建维护、非任何站点的镜像站，目录内的插件一视同仁无付费置顶，下载前可直接核对作者、版本号与声明适配的 Zotero 版本范围。",
  },
  {
    q: "只想下载一个插件，需要安装桌面插件市场吗？",
    a: "不需要。单个插件可直接在本页筛选后点击下载对应 Zotero 版本的 .xpi 文件，再打开 Zotero「工具 → 插件」从文件安装；如果需要经常搜索和更新多个插件，可安装桌面插件市场。",
  },
];

export const OFFICIAL_PLUGIN_FAQS: FaqItem[] = [
  {
    q: "Zotero 插件市场和网页插件商店有什么区别？",
    a: "网页商店可以在浏览器里查找插件并下载单个安装包。桌面市场需要先安装 zotero-community.xpi，之后可在 Zotero 文库内查找、安装和更新符合条件的插件。",
  },
  {
    q: "插件市场会自动安装或更新其他插件吗？",
    a: "不会。每次安装或更新都要你在确认框里核对插件名、版本、来源仓库与安装包地址并确认后才会执行。",
  },
  {
    q: "为什么有的插件没有安装按钮？",
    a: "可能是它没有适配你当前 Zotero 版本的安装包，或者安装包不在它自己的 GitHub 仓库里。可以点「查看详情」到本站的插件页，再去作者主页核对。",
  },
  {
    q: "入口在哪里？「工具」菜单里能找到吗？",
    a: "入口在文库工具栏、搜索框左侧。需要在「工具」菜单里也显示入口的，可在 Zotero 设置的「高级 → 设置编辑器」里搜索 extensions.zotero-community.showToolsMenuItem，改为 true 后重启 Zotero。",
  },
  {
    q: "插件广场为什么把它单独放在顶部？",
    a: "它是本社区自己维护的工具，所以单独展示、明确标注；它不在插件目录里，不参与排序与排名，也不影响其他插件的收录与排序，详见收录规则第 4 章。",
  },
];

export const JOURNALS_FAQS: FaqItem[] = [
  {
    q: "期刊查询支持查哪些分区和指标？",
    a: "支持按期刊全称、常见缩写或 ISSN 查询影响因子（IF）、五年影响因子、JCI、JCR 分区与学科排名、中科院分区（升级版与基础版及 Top 标识）、SCIE / SSCI / EI 收录，以及 CCF、AJG、FT50、UTD24、北大核心、CSSCI、CSCD 等常见榜单。",
  },
  {
    q: "为什么有些期刊的部分指标显示「暂无」？",
    a: "所有指标均来自同一份标注版本号的数据。某本期刊未被对应榜单收录或该年份缺少该项指标时直接显示「暂无」，不推算、不估计、不用相近期刊数据顶替。投稿前仍请以期刊官网与目标单位最新目录为准。",
  },
  {
    q: "怎么在 Zotero 文献列表里直接看到期刊分区和影响因子？",
    a: "可在 Zotero 中安装「期刊分区与影响因子」专题下的第三方插件，重启 Zotero 后在文献列表表头栏右键勾选对应的分区或影响因子列即可。如果个别条目显示空白，通常是因为预印本或缺少标准期刊名与 ISSN，补全题录后刷新即可。",
  },
];

export const STYLES_FAQS: FaqItem[] = [
  {
    q: "Zotero 怎么安装 GB/T 7714 等中文引用样式？",
    a: "在 Zotero 设置的 Cite 面板中可点击「Get additional styles…」从 Zotero 官方样式库直接安装常用样式；需要更多中文期刊或学位论文样式时，可从中文 CSL 样式仓库获取 .csl 文件后，在样式管理器中点击「+」从本地文件导入。",
  },
  {
    q: "为什么安装中文 CSL 样式时提示不是有效的 CSL 1.0.2 文件？",
    a: "部分中文双语样式使用了 CSL-M 扩展语法用于区分中英文文献的「等」与「et al.」，Zotero 提示该信息属于正常现象，忽略提示完成安装即可。",
  },
  {
    q: "中英文混排参考文献里中文文献还是显示 et al. 怎么办？",
    a: "需要在 Zotero 中为每条文献正确填写「语言（Language）」字段：中文文献填 zh-CN，英文文献填 en-US，避免写成「中文」或「English」。修改完成后回到 Word 或 LibreOffice 的 Zotero 选项卡点击 Refresh 即可更新。",
  },
];

export const SUBMISSION_FAQS: FaqItem[] = [
  {
    q: "选刊时中科院分区和 JCR 分区不一致，应该以哪个为准？",
    a: "两者划分口径不同（中科院按大类学科金字塔比例划分 1–4 区，JCR 按细分学科等分 Q1–Q4），同一本期刊在两套体系里档位不同非常常见。毕业、评奖或职称评审务必以所在高校或科研单位当年发布的正式认定目录为准。",
  },
  {
    q: "投稿前最容易被编辑直接初审拒稿（Desk Reject）的原因是什么？",
    a: "最常见的原因包括：研究主题不在期刊 Aims & Scope 范围内、摘要与 Cover Letter 未说清创新点、篇幅或参考文献格式明显不符投稿须知、图表清晰度不足，以及缺少必要的伦理审批或利益冲突声明。",
  },
  {
    q: "审稿人要求补做实验但客观条件无法完成，回复信应该怎么写？",
    a: "切忌回避或情绪化反驳。先感谢审稿人的建设性建议，坦诚说明数据、样本或设备等客观限制，给出已有数据范围内的补充分析或敏感性检验，并在正文的 Limitation（研究局限）中明确写出，同时在回复信里标明修改页码与行号。",
  },
  {
    q: "投稿前怎么快速检查参考文献格式是否符合目标期刊要求？",
    a: "优先从 Zotero 官方样式库或中文 CSL 样式仓库安装该期刊或目标国标（如 GB/T 7714—2015）的最新样式，在 Word 或 LibreOffice 中点击 Refresh 更新全篇后，逐条抽核期刊名缩写、页码范围、DOI 与中英文作者姓名格式。",
  },
];

export const FORUM_FAQS: FaqItem[] = [
  {
    q: "遇到 Zotero 报错或插件无法安装，去哪里提问能最快得到帮助？",
    a: "可在 Zotero 中文社区的 GitHub Discussions（github.com/cnzotero/zotero-community/discussions）按分类发帖交流；提问时附上操作系统、Zotero 完整版本号（如 8.0 / 10.0）、插件名称与版本、复现步骤及完整报错截图（注意遮挡个人路径与账号）。",
  },
  {
    q: "升级 Zotero 10 或 Zotero 11 后旧插件变灰不可用，文献和笔记会丢吗？",
    a: "不会。文献条目、PDF 原文件和高亮笔记保存在本地数据目录中，插件禁用不会删除文献。可先去本站「按 Zotero 版本」筛选或兼容页确认该插件是否已发布新版适配，再决定更新、暂缓或替换为同类活跃插件。",
  },
  {
    q: "在 Word 或 WPS 里找不到 Zotero 选项卡怎么快速恢复？",
    a: "先彻底关闭 Word / WPS，再打开 Zotero「设置 → 引用 → 文字处理软件」点击重新安装加载项；若仍未显示，检查 Word 的「禁用项目」与「Word 加载项」是否勾上 Zotero.dotm，或按站内 Word/WPS 排错教程手动复制模板文件。",
  },
  {
    q: "Zotero 提示 300MB 存储空间已满，会影响本地添加文献吗？",
    a: "不影响本地使用，也不会限制题录、笔记与标签的云端数据同步。300MB 仅限制官方云端 PDF 附件存储；需要多设备同步大量 PDF 时，可将个人文库的附件同步改为 WebDAV，并定期保留本地完整数据目录备份。",
  },
  {
    q: "想申请收录新插件，或者发现某个插件的兼容版本写错了怎么办？",
    a: "直接在公开仓库 github.com/cnzotero/zotero-community 提交 Issue。符合收录条件的 GitHub 插件申请会由公开脚本自动核对并收录，信息更正与下架申请会公开回复处理结果。",
  },
];

const inlineText = (inline: Inline[]): string => inline.map((x) => x.v).join("").trim();

/**
 * 从教程正文里的「## 常见问题」小节提取问答对(**问题？** 回答),用于生成与正文完全一致的 FAQPage JSON-LD。
 * 没有「常见问题」小节或格式不匹配时返回空数组,不凭空构造。
 */
export function extractGuideFaqs(blocks: Block[]): FaqItem[] {
  const start = blocks.findIndex((b) => b.t === "h2" && inlineText(b.inline).includes("常见问题"));
  if (start === -1) return [];
  const items: FaqItem[] = [];
  for (let i = start + 1; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.t === "h2") break;
    if (b.t === "p" && b.inline.length >= 2 && b.inline[0].t === "strong") {
      const q = b.inline[0].v.trim();
      const a = inlineText(b.inline.slice(1)).replace(/^[:：\s]+/, "").trim();
      if (q.length >= 4 && a.length >= 10) items.push({ q, a });
    } else if (b.t === "h3") {
      const q = inlineText(b.inline);
      const next = blocks[i + 1];
      if (next && next.t === "p") {
        const a = inlineText(next.inline);
        if (q.length >= 4 && a.length >= 10) items.push({ q, a });
      }
    }
  }
  return items;
}
