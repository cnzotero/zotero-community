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
  ],
  "choose-plugins": [
    { to: "/guides/zotero-plugin-market-install#sec-5", label: "从插件市场下载与更新" },
    { to: "/guides/zotero-plugins-by-stage#sec-3", label: "按研究阶段挑选插件" },
    { to: "/categories/ai", label: "比较 AI 插件用途" },
  ],
  "install-plugins": [
    { to: "/guides/zotero-where-to-download-plugins#sec-3", label: "核对插件下载地址" },
    { to: "/plugins", label: "浏览中文社区插件目录" },
  ],
  "zotero-connector-troubleshoot": [
    { to: "/guides/literature-search-connector#sec-4", label: "从论文详情页保存文献" },
    { to: "/guides/chinese-metadata-fields#sec-6", label: "保存后检查中文元数据" },
  ],
  "add-items": [
    { to: "/guides/literature-search-connector#sec-2", label: "文献检索的中英文关键词怎么选" },
    { to: "/guides/chinese-metadata-fields#sec-2", label: "中文文献的条目类型" },
  ],
  "zotero-download-papers-cnki": [
    { to: "/guides/chinese-metadata-fields#sec-3", label: "核对中文作者姓名" },
    { to: "/guides/literature-search-connector#sec-5", label: "确认 PDF 和重复条目" },
  ],
  "chinese-items": [
    { to: "/guides/chinese-metadata-fields#sec-6", label: "中文元数据补全与卷期核对" },
    { to: "/guides/gb-t-7714#sec-2", label: "参考文献格式和国标样式" },
  ],
  "zotero-journal-ranking-column": [
    { to: "/journals", label: "查询中科院分区与影响因子" },
    { to: "/guides/chinese-metadata-fields#sec-6", label: "核对期刊名称与卷期" },
  ],
  "proposal-research-question": [
    { to: "/guides/literature-search-connector#sec-3", label: "用一篇论文扩展文献检索" },
    { to: "/guides/literature-review-evidence-table#sec-5", label: "整理文献综述证据表" },
  ],
  "literature-review-evidence-table": [
    { to: "/guides/literature-search-connector#sec-3", label: "怎样查找不同结论的论文" },
    { to: "/guides/word-citation-page-numbers#sec-2", label: "在 Word 中标注引用页码" },
  ],
  "word-insert-citations": [
    { to: "/guides/gb-t-7714#sec-2", label: "配置 GB/T 7714 参考文献格式" },
    { to: "/guides/word-citation-page-numbers#sec-2", label: "同一篇文献多次引用的页码" },
  ],
  "gb-t-7714": [
    { to: "/guides/word-switch-style#sec-2", label: "在 Word 中更换引用样式" },
    { to: "/guides/chinese-metadata-fields#sec-3", label: "检查参考文献中的中文姓名" },
  ],
  "read-and-annotate": [
    { to: "/guides/take-notes#sec-2", label: "如何整理文献阅读笔记" },
    { to: "/guides/literature-review-evidence-table#sec-4", label: "把笔记转成综述段落" },
  ],
  "zotero-plugins-by-stage": [
    { to: "/plugins", label: "浏览插件下载目录" },
    { to: "/guides/word-citation-page-numbers#sec-5", label: "论文写作前检查引文" },
  ],
};
