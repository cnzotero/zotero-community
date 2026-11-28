---
title: "EndNote 文献库怎么无损迁移到 Zotero 7 / 8 / 10？保留 PDF、分组与 Word 引用实操"
description: "梳理从 EndNote 平滑迁移到 Zotero 7、8、10 的 4 步实操：使用 EndNote XML 完整带出 PDF 附件、保留重要分组、合并去重，以及正在撰写中的 Word 论文新旧分流防断链方案。"
slug: "endnote-to-zotero"
category: "library"
order: 512
published: "2026-11-29"
updated: "2026-11-29"
sources:
  - "https://www.zotero.org/support/kb/endnote_import"
  - "https://www.zotero.org/support/kb/importing_formatted_bibliographies"
---

# EndNote 文献库怎么无损迁移到 Zotero 7 / 8 / 10？保留 PDF、分组与 Word 引用实操

适用 Zotero 版本：桌面版 7、8、10。

最后核对于 2026-11-29。核对方式：Zotero 官方 EndNote 导入文档与 Word 引用迁移说明。

## 一句话结论

从 EndNote 迁移到 Zotero 而不丢失 PDF 附件，最关键的一步是 **在 EndNote 中选择导出 `XML` 格式（不要选 RIS）并将 `.xml` 文件保存在与 `.Data` 文件夹完全相同的同级目录下**，再在 Zotero 导入时勾选「将文件复制到 Zotero 存储文件夹」。至于已经用 EndNote 插入了大量引用的在写 Word 论文，最稳妥的做法是 **旧稿继续用 EndNote 收尾、新开论文全面切到 Zotero**，避免跨软件强转导致引用域代码断链。

## 一、迁移前先做好一件事：完整冷备份旧库

在动手导出之前，先彻底关闭 EndNote，将你的 `.enl` 文件和同名的 **`.Data` 文件夹** 一起完整复制一份到独立目录留底。EndNote 的全部 PDF 附件都保存在 `.Data/PDF` 中，只拷 `.enl` 而不拷 `.Data` 会丢失所有全文文件。

## 二、EndNote 无损导入 Zotero 的 4 步实操

1. **在 EndNote 中按 XML 格式导出（最关键）**：
   - 打开 EndNote，确认左侧选中「All References」（或者只选中某个准备迁移的分组）；
   - 点击菜单栏 **「File → Export...」**；
   - 将保存类型设为 **`XML (*.xml)`**，输出样式选 `Show All Fields` 或 `RefMan (RIS) Export` 均可，注意取消勾选 `Export Selected References`（除非你只导选中的那几篇）；
   - **必须将这个 `.xml` 文件直接保存在与你的 `.enl` 和 `.Data` 文件夹相同的同级目录下**——这样 Zotero 才能顺着相对路径准确找到 `.Data/PDF` 里的每一篇 PDF。
2. **在 Zotero 中导入 XML 并把 PDF 复制进本地存储目录**：
   - 打开 Zotero 7 / 8 / 10，点击顶部 **「文件 → 导入...」**；
   - 选择「文件（BibTeX、RIS、Zotero RDF 等）」，选中刚才生成的 `.xml` 文件；
   - 在导入选项窗口中，建议勾选 **「将导入的分类和条目放入新分类」**，并务必选择 **「将文件复制到 Zotero 存储文件夹」**（而不是链接到原位置），这样以后即使卸载 EndNote 或移动旧文件夹，Zotero 里的 PDF 依然可以正常打开。
3. **保留原有分组结构并抽检 PDF 与去重**：
   - EndNote 全库导出 XML 一次导入 Zotero 时，原有 Groups 分组不会自动还原为 Zotero 子分类；如果你的重要分组不多（例如 3～5 个核心课题组），可以分别在 EndNote 里点开每个分组，勾选 `Export Selected References` 单独导出 XML 再依次导入 Zotero，自动各自落入独立分类；
   - 多批导入产生重复文献后，打开 Zotero 左侧 **「重复条目」**，使用 **「合并条目」**（不要直接右键删除，合并才会完整保留各分类归属与附件），详细操作见 [合并重复条目](/guides/merge-duplicates)；
   - 随机双击抽查 5～10 篇带 PDF 图标的条目，确认 PDF 能顺畅打开且作者、年份、期刊信息齐全。
4. **妥善处理正在撰写中的 Word 论文引用**：
   - EndNote 与 Zotero 在 Word 中写入的引用域代码互不兼容，无法在已有文档里直接一键无损互相识别；
   - **最推荐的新旧分流法**：已经写了大半、即将投稿或答辩的旧文档，继续用 EndNote 改完定稿；从下一篇开题报告、综述或新论文开始，全部使用 Zotero 的 Word/WPS 插件插入引用；
   - 如果实在必须把一篇旧稿彻底迁到 Zotero，先在 Word 中将原稿另存为副本，对照副本里的引用位置用 Zotero 重新逐条插入，完成后再统一刷新参考文献列表。

## 三、迁移后最容易踩的 3 个坑

1. **选了 RIS 而不是 XML 导致 PDF 全部挂掉**：纯 RIS 导出常常丢掉本地附件路径或只保留不完整的相对链接，换成 XML 并放在 `.Data` 同级目录就能避开绝大多数丢附件问题。
2. **迁移当天就急着卸载 EndNote 和清空 `.Data`**：建议保留原 EndNote 备份至少 1～2 周，等 Zotero 里的核心文献、PDF 批注、同步与 Word 插入都稳定跑顺之后，再归档清理旧库。
3. **把旧库几 GB 的 PDF 一次性塞进 Zotero 官方 300MB 免费空间**：题录数据同步不限量，但附件同步默认只有 300MB 免费额度。大体积 PDF 库迁移完后，如果有多设备阅读需求，建议参考 [WebDAV 附件同步配置指南](/guides/zotero-webdav-sync) 单独配置附件同步。

## 常见问题

**为什么导入 XML 后还是有少数条目没有带过来 PDF？** 通常有两种情况：一是 `.xml` 文件没有保存在 `.Data` 文件夹的同级目录下；二是原 EndNote 中这几篇文献本身就是“外链 PDF”且原路径已失效。可以回到 EndNote 确认这几篇是否能正常打开 PDF，再单独补导。

**在 EndNote 里给 PDF 做的高亮和批注迁移后还在吗？** 如果高亮是直接写入 PDF 文件内部的标准注释（例如用系统 PDF 阅读器或 EndNote 内置阅读器保存进原文件的标注），把 PDF 复制进 Zotero 后通常可以看到；如果只存在 EndNote 私有笔记栏目中，则建议在 XML 导出时确认包含 Notes 内容，导入后会变成 Zotero 条目下的子笔记。

**迁移到 Zotero 后怎么批量整理杂乱的 PDF 文件名？** Zotero 7 / 8 / 10 原生内置了自定义附件重命名模板（在「设置 → 常规 → 自定义文件名格式」中配置），无需额外装旧插件就能一键按作者、年份和标题统一规范命名。

## 相关教程

- [合并重复条目，不弄丢分类和引用](/guides/merge-duplicates)
- [管理 PDF 附件与本地文件](/guides/manage-attachments)
- [Zotero 同步空间满 300MB 怎么办：WebDAV 附件同步配置](/guides/zotero-webdav-sync)
- [换电脑或重装系统后怎么完整迁移 Zotero 文献库](/guides/zotero-migration-new-computer)
- [在 Word 和 WPS 中配置 Zotero 引用插件](/guides/zotero-word-wps-plugin)
