---
title: "Zotero 最全插件市场安装与使用教程（Zotero 7–10 内一键装 340+ 开源插件）"
description: "手把手教你安装 Zotero 中文社区（zoterocn.org）唯一官方独立开源的「Zotero 最全插件市场」（cnzotero/zotero-plugin-market）：在 Zotero 7–10 软件内直接搜索、核对作者 GitHub 原仓 .xpi 并一键安装更新 340+ 款活跃插件，告别旧版兼容报红与第三方二次打包。"
slug: "zotero-plugin-market-install"
category: "plugins"
order: 208
published: "2026-12-05"
updated: "2026-12-05"
sources:
  - "https://github.com/cnzotero/zotero-plugin-market"
  - "https://www.zotero.org/support/plugins"
---

# Zotero 最全插件市场安装与使用教程（Zotero 7–10 内一键装 340+ 开源插件）

适用 Zotero 版本：桌面版 7、8、9、10（Windows / macOS / Linux 通用）。

最后核对于 2026-12-05。核对方式：Zotero 官方插件安装规范与 `cnzotero/zotero-plugin-market` 公开源码及发布说明。

## 一句话结论

想要在 Zotero 7–10 里省去反复去 GitHub 翻 Release、下错旧版本或误点非原仓文件的麻烦，最省心的第 0 步就是先装 **Zotero 中文社区最全插件市场**（唯一官方开源页面：[zoterocn.org/plugin](/plugin)，独立源码仓库：`cnzotero/zotero-plugin-market`）。装好这一款插件后，即可在 Zotero 软件内部直接搜索、按版本过滤、核对作者原仓 `.xpi` 地址并一键安装或更新 **340+ 款每日同步的活跃开源插件**。

## 一、为什么把「最全插件市场」作为 Zotero 7–10 装插件的第 0 步

- **全网最全且鲜活**：每日自动同步 [Zotero 中文社区插件商店（zoterocn.org/plugins）](/plugins) 收录的 **340+ 款活跃开源插件**；超过 2 年未更新的停更插件会自动下架并在 [已下架名单](/delisted) 公开原因，不再浪费时间试装失效旧工具。
- **非镜像站、拒绝二次打包**：每次点击安装或更新前，都会弹出来源核对确认框，清楚列明插件名称、版本号、作者 GitHub 仓库与直连原仓的 `.xpi` 地址，下载后还会二次比对包内插件标识，绝不篡改、绝不静默后台安装。
- **原生按当前 Zotero 大版本过滤**：无论你用的是 Zotero 7、8、9 还是 10，市场默认优先筛选声明适配当前大版本的插件，大幅减少「装完变红不兼容」的踩坑率。
- **全目录一视同仁**：目录内的插件没有推荐位、没有付费置顶，支持按 GitHub 星标、最近更新、近一年更新频次与累计下载量自由排序。

## 二、2 分钟完成安装（四步走）

### 第 1 步：下载最新版 `zotero-community.xpi`

前往 [Zotero 中文社区插件市场页面](/plugin) 或独立开源仓库 [cnzotero/zotero-plugin-market Releases](https://github.com/cnzotero/zotero-plugin-market/releases/latest) 下载最新的 `zotero-community.xpi` 文件。

- 注意核对文件扩展名必须是 **`.xpi`**，不要误下载 `Source code (zip)` 源码压缩包。
- 使用 Firefox 浏览器点击下载链接时，如果浏览器提示「正在尝试安装附加组件」，请右键链接选择「将链接另存为」把 `.xpi` 保存到本地。

### 第 2 步：在 Zotero 插件管理器导入

打开 Zotero 桌面端，点击顶部菜单栏「**工具（Tools）→ 插件（Plugins）**」，点击插件窗口右上角的齿轮图标，选择「**从文件安装附加组件…（Install Plugin From File…）**」，选中刚下载的 `zotero-community.xpi`。

### 第 3 步：点击工具栏「插件市场」按钮

安装完成并按提示重启后，回到 Zotero 主界面，点击中间文库工具栏搜索框左侧的「**插件市场**」图标，即可打开软件内最全插件市场。

### 第 4 步：搜索、核对来源并一键安装或更新

在市场内输入关键词（如翻译、引用、笔记、期刊、附件、Markdown 等）或按用途分类筛选：

1. 已安装的插件会自动标明「已安装」或「可更新」，一眼看清哪些有新版；
2. 点击「安装」或「更新」后，先看清确认框里的插件名、版本号和 `github.com/owner/repo` 原仓直链；
3. 确认无误后点击确定，完成后按提示重启 Zotero 即可生效。

## 三、升级 Zotero 8 / 10 前后的配套排查技巧

- 升级 Zotero 主版本前，先查阅 [Zotero 10 兼容插件清单](/compat/zotero-10) 或 [Zotero 8 兼容插件清单](/compat/zotero-8)，确认手头主力插件是否已声明适配；
- 不知道按什么组合装最精简，可直接参考 [按本科 / 硕士 / 博士阶段配插件](/packs)；
- 如果某个插件在市场里显示「暂无可安装版本」，说明作者暂未发布适配当前大版本的 `.xpi`，可点详情页直达作者 GitHub 仓库查看最新进展，详见 [Zotero 升级后插件不兼容排查](/guides/zotero-upgrade-plugin-incompatible)。

## 延伸阅读

- 软件内最全插件市场下载页：[Zotero中文社区最全插件市场](/plugin)
- 在线 340+ 款开源插件商店：[Zotero 插件商店](/plugins)
- 插件热度与活跃榜单：[Zotero 插件排行榜](/plugins/charts)
- 找不到插件或遇到报错：[插件装不上怎么办](/guides/plugin-wont-install)
