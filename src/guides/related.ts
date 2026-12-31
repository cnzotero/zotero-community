// 只在相关教程末尾提供下一步，保留原有正文、目录和章节编号。
export const relatedSteps: Partial<Record<string, { to: string; label: string }[]>> = {
  "install-zotero": [
    { to: "/guides/zotero-plugin-install-browser-desktop-word#sec-2", label: "安装浏览器扩展后保存第一篇文献" },
    { to: "/guides/zotero-where-to-download-plugins#sec-3", label: "下载桌面插件前核对来源" },
  ],
  "zotero-download-install-faq": [
    { to: "/plugins", label: "Zotero 插件下载目录" },
    { to: "/guides/zotero-plugin-market-install#sec-2", label: "插件市场的安装步骤" },
  ],
  "zotero-where-to-download-plugins": [
    { to: "/plugins", label: "按用途查找 Zotero 插件" },
    { to: "/plugin", label: "查看社区插件市场" },
    { to: "/guides/install-plugins#sec-3", label: "下载后从文件安装" },
    { to: "/guides/chinese-pdf-plugin-check#sec-5", label: "下载插件包前先核对来源" },
  ],
  "choose-plugins": [
    { to: "/guides/zotero-plugin-market-install#sec-5", label: "从插件市场下载与更新" },
    { to: "/guides/zotero-plugins-by-stage#sec-3", label: "按研究阶段挑选插件" },
    { to: "/categories/ai", label: "比较 AI 插件用途" },
    { to: "/guides/chinese-pdf-plugin-check#sec-4", label: "Zotero 插件合集怎样比较" },
  ],
  "zotero-plugin-market-install": [
    { to: "/plugin#market-first", label: "首次打开桌面插件市场" },
    { to: "/plugins", label: "按版本查找可下载的 Zotero 插件" },
  ],
  "install-plugins": [
    { to: "/guides/zotero-where-to-download-plugins#sec-3", label: "核对插件下载地址" },
    { to: "/plugins", label: "浏览中文社区插件目录" },
    { to: "/plugin#market-first", label: "在 Zotero 插件市场检查安装状态" },
  ],
  "zotero-connector-troubleshoot": [
    { to: "/guides/literature-search-connector#sec-4", label: "从论文详情页保存文献" },
    { to: "/guides/chinese-metadata-fields#sec-6", label: "保存后检查中文元数据" },
  ],
  "add-items": [
    { to: "/guides/literature-search-connector#sec-2", label: "文献检索的中英文关键词怎么选" },
    { to: "/guides/chinese-metadata-fields#sec-2", label: "中文文献的条目类型" },
    { to: "/guides/chinese-pdf-plugin-check#sec-1", label: "中文论文批量识别前先选三份样本" },
  ],
  "zotero-download-papers-cnki": [
    { to: "/guides/chinese-metadata-fields#sec-3", label: "核对中文作者姓名" },
    { to: "/guides/literature-search-connector#sec-5", label: "确认 PDF 和重复条目" },
    { to: "/guides/chinese-pdf-plugin-check#sec-2", label: "网页和 PDF 分别试一次" },
  ],
  "chinese-items": [
    { to: "/guides/chinese-metadata-fields#sec-6", label: "中文元数据补全与卷期核对" },
    { to: "/guides/gb-t-7714#sec-2", label: "参考文献格式和国标样式" },
    { to: "/guides/chinese-pdf-plugin-check#sec-3", label: "扫描件怎么核对两位作者" },
  ],
  "zotero-journal-ranking-column": [
    { to: "/journals", label: "查询中科院分区与影响因子" },
    { to: "/guides/chinese-metadata-fields#sec-6", label: "核对期刊名称与卷期" },
  ],
  "proposal-research-question": [
    { to: "/guides/literature-search-connector#sec-3", label: "用一篇论文扩展文献检索" },
    { to: "/guides/literature-review-evidence-table#sec-5", label: "整理文献综述证据表" },
    { to: "/guides/research-methods-notes#sec-1", label: "开题报告怎样读研究方法" },
    { to: "/guides/thesis-notes-outline#sec-2", label: "从问题写出论文大纲" },
  ],
  "literature-review-evidence-table": [
    { to: "/guides/literature-search-connector#sec-3", label: "怎样查找不同结论的论文" },
    { to: "/guides/word-citation-page-numbers#sec-2", label: "在 Word 中标注引用页码" },
    { to: "/guides/research-methods-notes#sec-3", label: "观察法与文献分析法怎样互证" },
    { to: "/guides/thesis-notes-outline#sec-3", label: "把相反证据写进论文引言" },
  ],
  "word-insert-citations": [
    { to: "/guides/gb-t-7714#sec-2", label: "配置 GB/T 7714 参考文献格式" },
    { to: "/guides/word-citation-page-numbers#sec-2", label: "同一篇文献多次引用的页码" },
    { to: "/guides/similarity-citation-check#sec-4", label: "论文润色后怎样复核引文" },
    { to: "/guides/thesis-notes-outline#sec-5", label: "稿件换软件前怎样试引文" },
  ],
  "gb-t-7714": [
    { to: "/guides/word-switch-style#sec-2", label: "在 Word 中更换引用样式" },
    { to: "/guides/chinese-metadata-fields#sec-3", label: "检查参考文献中的中文姓名" },
    { to: "/guides/similarity-citation-check#sec-3", label: "直接引用和转述如何标注" },
  ],
  "read-and-annotate": [
    { to: "/guides/take-notes#sec-2", label: "如何整理文献阅读笔记" },
    { to: "/guides/literature-review-evidence-table#sec-4", label: "把笔记转成综述段落" },
    { to: "/guides/similarity-citation-check#sec-2", label: "从摘录回到原文" },
    { to: "/guides/research-methods-notes#sec-4", label: "怎样读信度分析和效度分析" },
  ],
  "zotero-plugins-by-stage": [
    { to: "/plugins", label: "浏览插件下载目录" },
    { to: "/guides/word-citation-page-numbers#sec-5", label: "论文写作前检查引文" },
    { to: "/guides/chinese-pdf-plugin-check#sec-5", label: "Zotero 插件包怎样按需要选配" },
    { to: "/guides/thesis-notes-outline#sec-1", label: "毕业论文怎么写" },
  ],
  "word-citation-page-numbers": [
    { to: "/guides/similarity-citation-check#sec-2", label: "论文查重后按原文页码回查" },
    { to: "/guides/thesis-notes-outline#sec-5", label: "论文排版与页码检查" },
  ],
  "merge-duplicates": [
    { to: "/guides/chinese-pdf-plugin-check#sec-6", label: "网络首发稿与正式稿怎样区分" },
    { to: "/guides/similarity-citation-check#sec-1", label: "分清文献去重与论文查重" },
  ],
  "literature-search-connector": [
    { to: "/guides/chinese-pdf-plugin-check#sec-2", label: "核对网页题录和 PDF 识别结果" },
    { to: "/guides/research-methods-notes#sec-1", label: "从文献中摘出研究方法" },
  ],
  "organize-library": [
    { to: "/guides/thesis-notes-outline#sec-2", label: "按论文章节整理笔记" },
  ],
  "similarity-citation-check": [
    { to: "/guides/thesis-notes-outline#sec-3", label: "论文引言中的判断怎么写" },
    { to: "/guides/research-methods-notes#sec-5", label: "润色时核对统计结论" },
  ],
  "thesis-notes-outline": [
    { to: "/guides/research-methods-notes#sec-2", label: "案例分析法怎么确定研究范围" },
    { to: "/guides/similarity-citation-check#sec-4", label: "改完文稿再检查一次引文" },
  ],
  "research-methods-notes": [
    { to: "/guides/thesis-notes-outline#sec-4", label: "把分析结果写进摘要" },
    { to: "/guides/similarity-citation-check#sec-3", label: "区分直接引用和转述" },
  ],
  "chinese-pdf-plugin-check": [
    { to: "/guides/similarity-citation-check#sec-2", label: "从题录回查引文" },
    { to: "/guides/thesis-notes-outline#sec-2", label: "将题录整理成大纲" },
  ],
};
