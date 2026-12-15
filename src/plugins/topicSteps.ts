// 让读者从功能专题直接打开对应的实操小节。
export const topicSteps: Partial<Record<string, { to: string; label: string }[]>> = {
  "search": [
    { to: "/guides/zotero-download-install-faq#sec-1", label: "Zotero Connector 下载与安装" },
    { to: "/guides/literature-search-connector#sec-2", label: "论文检索怎么扩展关键词" },
    { to: "/guides/literature-search-connector#sec-4", label: "Zotero 浏览器插件怎么保存题录" },
  ],
  "chinese": [
    { to: "/guides/zotero-connector-troubleshoot#sec-4", label: "从知网导入 Zotero" },
    { to: "/guides/chinese-metadata-fields#sec-2", label: "Zotero 中文元数据怎么补全" },
    { to: "/guides/chinese-metadata-fields#sec-6", label: "核对中文文献格式" },
    { to: "/guides/chinese-pdf-plugin-check#sec-3", label: "扫描件怎么补中文题录" },
  ],
  "metadata": [
    { to: "/guides/chinese-metadata-fields#sec-6", label: "知网题录补全与卷期核对" },
    { to: "/guides/zotero-connector-troubleshoot#sec-5", label: "Zotero 文献识别与 PDF 题录" },
    { to: "/guides/chinese-pdf-plugin-check#sec-1", label: "中文论文批量识别练习" },
  ],
  "citation": [
    { to: "/guides/word-insert-citations#sec-2", label: "Word 参考文献自动生成" },
    { to: "/guides/gb-t-7714#sec-2", label: "Zotero 参考文献格式设置" },
    { to: "/guides/word-citation-page-numbers#sec-2", label: "同一篇文献的不同页码" },
    { to: "/guides/similarity-citation-check#sec-1", label: "论文查重后回查原文" },
  ],
  "writing": [
    { to: "/guides/proposal-research-question#sec-3", label: "毕业论文开题报告如何缩小选题" },
    { to: "/guides/literature-review-evidence-table#sec-5", label: "文献综述模板与证据表" },
    { to: "/guides/word-citation-page-numbers#sec-4", label: "参考文献标注与页码" },
    { to: "/guides/thesis-notes-outline#sec-5", label: "论文排版与引文更新" },
    { to: "/guides/similarity-citation-check#sec-4", label: "论文润色后的引文检查" },
  ],
  "notes": [
    { to: "/guides/proposal-research-question#sec-4", label: "论文选题怎样核对材料" },
    { to: "/guides/literature-review-evidence-table#sec-4", label: "论文怎么写出一段有依据的综述" },
    { to: "/guides/thesis-notes-outline#sec-2", label: "毕业论文大纲怎么写" },
    { to: "/guides/research-methods-notes#sec-4", label: "整理定量研究笔记" },
  ],
  "journal": [
    { to: "/guides/zotero-journal-ranking-column#sec-2", label: "中科院分区查询与列表显示" },
    { to: "/guides/zotero-journal-ranking-column#sec-3", label: "期刊分区不显示怎么办" },
  ],
  "organize": [
    { to: "/guides/organize-library#sec-2", label: "Zotero 文献管理与分类" },
    { to: "/guides/merge-duplicates#sec-2", label: "合并重复文献" },
    { to: "/guides/chinese-pdf-plugin-check#sec-6", label: "怎样核对网络首发稿" },
  ],
  "attachment": [
    { to: "/guides/zotero-download-papers-cnki#sec-5", label: "论文下载后如何检查附件" },
    { to: "/guides/manage-attachments#sec-2", label: "整理本地附件" },
    { to: "/guides/chinese-pdf-plugin-check#sec-2", label: "PDF 与网页题录怎样核对" },
  ],
  "ai-chat": [
    { to: "/guides/zotero-where-to-download-plugins#sec-2", label: "Zotero 插件下载地址怎么核对" },
    { to: "/guides/install-plugins#sec-3", label: "Zotero 插件怎么安装" },
  ],
};
