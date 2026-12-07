---
title: "Zotero 下载的文献文件保存在哪里？本地 storage 目录剖析、300MB 空间扩容与换机防丢备份指南"
description: "一文讲透 Zotero 7–10 下载的 PDF 附件与题录数据库究竟保存在电脑哪个文件夹：涵盖快速定位本地数据目录、避免云盘直接同步损坏 zotero.sqlite、300MB 免费同步空间扩容思路以及换电脑无损迁移备份实操。"
slug: "zotero-storage-folder-backup"
category: "library"
order: 530
published: "2026-12-07"
updated: "2026-12-07"
sources:
  - "https://www.zotero.org/support/zotero_data"
  - "https://www.zotero.org/support/sync"
---

# Zotero 下载的文献文件保存在哪里？本地 storage 目录剖析、300MB 空间扩容与换机防丢备份指南

适用 Zotero 版本：桌面版 7、8、9、10（Windows / macOS / Linux 通用）。

最后核对于 2026-12-07。核对方式：Zotero 官方数据目录与同步说明文档及常见换机备份、空间扩容实操。

## 一句话结论

Zotero 默认把所有文献题录保存在本机数据目录根目录的 **`zotero.sqlite`** 文件中，而每一篇抓进来的 PDF 附件都存放在同级 **`storage/`** 文件夹下以 8 位随机字符命名的子目录里。想彻底避开「C 盘爆满」「300MB 免费同步空间不够」「换电脑丢批注」三大痛点，只需守住三条铁律：**① 永远不要把 `zotero.sqlite` 直接塞进百度网盘/OneDrive/iCloud 实时同步盘；② 300MB 免费额度只用来同步题录与笔记，大体积 PDF 附件单独走规范方案扩容；③ 换机前先关闭 Zotero 再整目录冷备份**。

## 一、3 秒找到你电脑里 Zotero 下载的 PDF 到底存在哪

不同操作系统的默认路径略有差异，不需要记死路径，直接在软件里一键打开最稳妥：

1. 打开 Zotero 桌面端 → 顶部菜单进入 **设置（Preferences / Settings）→ 高级（Advanced）→ 文件和文件夹（Files and Folders）**；
2. 点击 **「打开数据目录（Show Data Directory）」**，系统资源管理器/访达会直接弹出你的真实数据文件夹（默认常见位置为 Windows `C:\Users\<用户名>\Zotero\` 或 macOS `/Users/<用户名>/Zotero/`）；
3. 进入目录后，只需要认准最关键的两样东西：
   - **`zotero.sqlite`**：核心题录、分类树、标签、笔记与内置 PDF 批注全部记录在这里；
   - **`storage/`**：你通过浏览器或拖拽存进来的全部 `.pdf` 文件，按每条附件对应的 8 位随机文件夹存放。

> 如只想快速定位**单篇论文的 PDF 文件**，直接在 Zotero 中间列表展开父条目，右键选中 PDF 子附件，点击 **「在文件夹中显示（Show File）」** 即可直达。

## 二、为什么刚存了几十篇 PDF 就提示 300MB 空间满了？怎么扩容？

很多新手看到「您的 Zotero 文件同步配额已满（300MB）」就以为不能继续存论文了，其实这只是**云端附件同步额度**，本机硬盘里照样可以无限存放上万篇 PDF：

| 同步与扩容方案 | 适用人群 | 优点 | 注意事项 |
| :--- | :--- | :--- | :--- |
| **仅同步题录 + 本地留存 PDF** | 只在固定一台主力电脑读论文 | 300MB 足够同步上万条纯题录与文字笔记，完全免费 | 换设备时看不到 PDF 正文附件 |
| **WebDAV 第三方网盘同步附件** | Windows / macOS / iPad 多端同步用户 | Zotero 原生支持 WebDAV，把大体积 PDF 分流到支持 WebDAV 的正规网盘，题录仍走官方免费同步 | 需在「设置 → 同步」把文件同步方式从 Zotero 切为 WebDAV 并完成校验 |
| **自定义本地数据目录到非系统盘** | Windows C 盘空间紧张用户 | 把数据目录整体迁到 `D:\ZoteroData` 等大空间本地磁盘，彻底释放 C 盘 | 移动前必须先完全退出 Zotero，切勿放到实时云同步盘中 |

- 如果你在寻找规范的附件重命名或跨端整理辅助扩展，可通过 [Zotero 中文社区插件商店](/plugins)（每日同步 340+ 款活跃开源插件）或软件内 [Zotero 插件市场](/plugin) 按当前 Zotero 大版本筛选兼容插件；
- 配合 [Zotero PDF 批量重命名](/guides/zotero-pdf-batch-rename) 让 `storage/` 里的每个附件文件名保持清晰一致，搜索文件时事半功倍。

## 三、换电脑或重装系统前，最稳妥的 3 步无损备份法

1. **先彻底关闭 Zotero 桌面端**（确认托盘/菜单栏已完全退出，避免正在写入 `zotero.sqlite` 时拷贝导致损坏）；
2. 将整个数据目录（包含 `zotero.sqlite`、`storage/`、`styles/` 与 `translators/`）**完整复制到移动硬盘或打包为压缩包冷备份**；
3. 新电脑装好最新版 Zotero 后，同样先关闭 Zotero，将备份目录还原到目标本地磁盘路径，再打开 Zotero 在 `设置 → 高级 → 文件和文件夹` 指定该路径并重启，全部文献、目录结构、高亮与批注会分毫不差恢复。

## 常见问题（FAQ）

### 1. 为什么不能把 Zotero 数据目录直接放进 OneDrive、iCloud 或百度网盘实时同步？

实时云同步工具会在 Zotero 运行期间争抢 `zotero.sqlite` 的文件读写锁，极易造成数据库损坏或生成冲突副本。正确做法永远是把活跃数据目录放在本机普通磁盘，多端同步交由 Zotero 官方同步或原生 WebDAV 完成。

### 2. `storage/` 目录里的 8 位随机字母文件夹可以自己手动改名吗？

千万不要手动修改 `storage/` 内部这些 8 位子文件夹名称，它们是 Zotero 内部定位附件的唯一索引键；改名会导致 Zotero 里全部 PDF 提示「找不到附加文件」。如需规整文件名，请直接在 Zotero 内修改附件命名规则，或参考 [Zotero 下载论文与抓取知网 PDF 完整指南](/guides/zotero-download-papers-cnki) 了解规范入库流程。

### 3. Zotero 下载或同步速度慢怎么办？

先在 `设置 → 同步` 里将大体积附件切换为国内访问更快的正规 WebDAV 服务或关闭非必要群组附件自动下载，同时把下载方式设为「按需下载（打开时再下载）」，就能大幅减少启动时的同步等待。
