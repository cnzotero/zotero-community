import { useEffect, useState, type FormEvent } from "react";
import boardsData from "virtual:home-boards";
import summaryData from "virtual:home-summary";
import compatData from "virtual:compat-index";
import topicData from "virtual:topic-index";
import { Link } from "../link.tsx";
import { navigate } from "../router.ts";
import { categoryAnchor, groupArticles, homePicks } from "../guides/categories.ts";
import { ARTICLES, articlePath } from "../guides/content.ts";
import { serverCompatIndex, serverHomeBoards, serverHomeSummary, serverTopicIndex } from "../plugins/data.ts";
import { PluginCard } from "../plugins/PluginsPage.tsx";
import { CATEGORIES, HOME_BOARD_VISIBLE, SITE_DL_RANK_NOTE, type HomeBoardKey } from "../plugins/lib.ts";
import { STAGE_PACKS, packTopicLabel } from "../plugins/packs.ts";
import { COMPAT_SCOPE, categoryPath, compatPath, packPath, pageMeta, topicPath } from "../seo/pages.ts";
import { HOME_FAQS } from "../seo/faqs.ts";
import { takeEarlyInput, useImageOk, useNow } from "../ssr.ts";
import { OfficialBox } from "../official/OfficialBox.tsx";
import {
  ArrowRightIcon, CategoryIcon, CubeDockIcon, EcoIcon, SearchLensIcon, ShieldCheckIcon, ToolIcon,
  type EcoIconKey, type ToolIconKey,
} from "./HomeIcons.tsx";

/** 首页榜单:全部复用插件广场的同一套排序,不另设算法,说明文字与规则页第 4 条一致。 */
const BOARDS: { key: HomeBoardKey; label: string; note: string }[] = [
  { key: "stars", label: "星标最多", note: "按 GitHub 星标排序,与插件广场的目录使用同一套规则,目录内的插件没有置顶或推荐位。" },
  { key: "updated", label: "最近更新", note: "按最近一次发布的日期排序,刚发布新版本的插件排在最前;与插件广场「最近更新」同一套规则。" },
  { key: "cadence", label: "更新最勤", note: "按近一年有发布的天数排序,同一天发布多次只算一天;与插件广场「更新频率」同一套规则。" },
  { key: "downloads", label: "下载最多(本站下载)", note: SITE_DL_RANK_NOTE },
];

const STAGE_ART: Record<string, { step: string; img: string }> = {
  undergrad: { step: "STAGE 01", img: "/images/home/pack-undergrad.webp" },
  master: { step: "STAGE 02", img: "/images/home/pack-master.webp" },
  phd: { step: "STAGE 03", img: "/images/home/pack-phd.webp" },
  researcher: { step: "STAGE 04", img: "/images/home/pack-researcher.webp" },
};

const TOOLS: { to: string; icon: ToolIconKey; title: string; text: string }[] = [
  { to: "/plugins/charts", icon: "charts", title: "插件数据看板", text: "公开展示星标分布、下载趋势、更新节奏与各版本适配比例。" },
  { to: "/submission", icon: "submission", title: "选刊与投稿建议", text: "选刊四步核对、投稿前十项终检清单与审稿意见回复实操框架。" },
  { to: "/open-data", icon: "openData", title: "开放数据接口", text: "免费公开机器可读的插件目录与中文样式 JSON，承诺字段向后兼容。" },
  { to: "/rules", icon: "rules", title: "公开收录与下架规则", text: "透明公示插件准入条件、排序口径、超期自动下架与恢复机制。" },
];

function HeroScene({ listed }: { listed: number }) {
  const [ok, ref, fail] = useImageOk();
  return (
    <div className="home-hero-visual" aria-hidden="true">
      <div className="home-hero-aura" />
      {ok && (
        <picture className="home-hero-art">
          <source media="(prefers-color-scheme: dark)" srcSet="/images/home/hero-dark.webp" />
          <img
            ref={ref}
            src="/images/home/hero-light.webp"
            alt=""
            width={960}
            height={716}
            fetchPriority="high"
            decoding="async"
            onError={fail}
          />
        </picture>
      )}
      <div className="hero-float-card hero-float-top">
        <span className="hero-float-icon"><CubeDockIcon size={18} /></span>
        <div>
          <b>{listed} 款在架插件</b>
          <span>每日自动核验原仓发布</span>
        </div>
      </div>
      <div className="hero-float-card hero-float-bottom">
        <span className="hero-float-icon hero-float-icon-emerald"><ShieldCheckIcon size={18} /></span>
        <div>
          <b>GitHub 原仓直链</b>
          <span>下载前核对作者和版本</span>
        </div>
      </div>
    </div>
  );
}

function PackIllustration({ src }: { src: string }) {
  const [ok, ref, fail] = useImageOk();
  if (!ok) return null;
  return (
    <div className="pack-art-wrap" aria-hidden="true">
      <img ref={ref} src={src} alt="" width={160} height={160} loading="lazy" decoding="async" onError={fail} />
    </div>
  );
}

export function Home() {
  const [q, setQ] = useState("");
  const now = useNow();
  const [board, setBoard] = useState<HomeBoardKey>("stars");
  const [expanded, setExpanded] = useState(false);

  const top = (serverHomeBoards() ?? boardsData)[board];
  const summary = serverHomeSummary() ?? summaryData;
  const compat = serverCompatIndex() ?? compatData;
  const topics = serverTopicIndex() ?? topicData;
  const boardNote = BOARDS.find((b) => b.key === board)?.note ?? "";

  const h1Text = pageMeta("/").h1;
  const commaIdx = h1Text.indexOf(",");
  const allGroups = groupArticles(ARTICLES);
  const groupCounts = Object.fromEntries(allGroups.map((g) => [g.key, g.articles.length]));

  useEffect(() => {
    const early = takeEarlyInput("home-q");
    if (early) setQ(early);
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    navigate(q.trim() ? `/plugins?q=${encodeURIComponent(q.trim())}` : "/plugins");
  };

  const ecoCards: { to: string; icon: EcoIconKey; tone: string; badge: string; title: string; desc: string }[] = [
    {
      to: "/plugins",
      icon: "plugins",
      tone: "indigo",
      badge: `${summary.listed} 款在架`,
      title: "插件商店",
      desc: "覆盖翻译、AI、阅读、笔记等十大分类，按版本与活跃度筛选，直链作者原仓下载。",
    },
    {
      to: "/guides",
      icon: "guides",
      tone: "blue",
      badge: `${ARTICLES.length} 篇指南`,
      title: "中文百科教程",
      desc: "从官方安装、Word/WPS 引用、WebDAV 跨端同步到插件开发手册，篇篇附官方来源。",
    },
    {
      to: "/journals",
      icon: "journals",
      tone: "emerald",
      badge: "中科院 · JCR",
      title: "期刊分区查询",
      desc: "输入刊名、缩写或 ISSN，即时查询 SCI/SSCI 中科院分区、JCR 四分位、CCF 与中文核心。",
    },
    {
      to: "/styles",
      icon: "styles",
      tone: "amber",
      badge: "GB/T 7714",
      title: "中文 CSL 样式",
      desc: "详解国标与高校学位论文样式查找、导入及 Word 中英文混排冒出 et al. 等排错方法。",
    },
    {
      to: "/packs",
      icon: "packs",
      tone: "violet",
      badge: "4 套方案",
      title: "按科研阶段配插件",
      desc: "面向本科毕设、硕士开题综述、博士顶刊投稿与课题组协作，按统一公开规则生成组合。",
    },
    {
      to: "/forum",
      icon: "forum",
      tone: "rose",
      badge: "高频排错",
      title: "常见问题与讨论",
      desc: "按升级后插件失灵、Word 选项卡消失、浏览器抓取失败与同步报错速查解决方案。",
    },
  ];

  return (
    <>
      <section className="hero hero-stage home-hero-split">
        <div className="home-hero-grid">
          <div className="home-hero-copy">
            <p className="hero-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>Zotero 中文社区 · zoterocn.org</span>
            </p>
            <h1>
              {commaIdx > 0 ? (
                <>
                  <span className="hero-h1-lead">{h1Text.slice(0, commaIdx + 1)}</span>
                  <span className="hero-h1-accent">{h1Text.slice(commaIdx + 1)}</span>
                </>
              ) : (
                h1Text
              )}
            </h1>
            <p className="hero-lead">
              本站由中文用户独立维护，<Link to="/about" className="inline-link">非 Zotero 官方站点</Link>。到<Link to="/plugins" className="inline-link">Zotero 插件下载与商店</Link>按版本选安装包，或使用<Link to="/plugin" className="inline-link">桌面插件市场</Link>在文库中更新插件。第一次下载？先看<Link to="/guides/install-plugins" className="inline-link">插件安装教程</Link>，再选择<Link to="/topics/translate" className="inline-link">论文翻译插件</Link>或核对<Link to="/guides/chinese-metadata-fields" className="inline-link">中文文献的元数据</Link>。
            </p>
            <form onSubmit={submit} role="search" className="hero-search home-search-bar">
              <span className="home-search-icon" aria-hidden="true"><SearchLensIcon size={19} /></span>
              <input
                className="search home-search-input"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="搜索插件名称、作者或用途，如：翻译、AI、期刊分区、Obsidian…"
                aria-label="搜索插件"
                data-early="home-q"
              />
              <button type="submit" className="btn home-search-submit">搜索</button>
            </form>
            <div className="hero-quick-links" aria-label="热门检索">
              <span className="hero-quick-label">热门直达：</span>
              {topics.length > 0 ? (
                topics.slice(0, 5).map((t) => (
                  <Link key={t.key} to={topicPath(t.key)} className="hero-quick-pill">{t.label}</Link>
                ))
              ) : (
                <>
                  <Link to="/styles" className="hero-quick-pill">GB/T 7714 样式</Link>
                  <Link to="/journals" className="hero-quick-pill">中科院分区</Link>
                  <Link to="/packs" className="hero-quick-pill">分阶段配包</Link>
                </>
              )}
            </div>
            <p className="hero-cta home-hero-cta">
              <Link to="/plugins" className="btn btn-hero-primary">
                <span>浏览插件商店</span>
                <ArrowRightIcon size={15} />
              </Link>
              <Link to="/guides" className="btn btn-ghost btn-hero-secondary">阅读中文教程</Link>
              <Link to="/journals" className="btn btn-ghost btn-hero-secondary">查询期刊分区</Link>
            </p>
          </div>

          <HeroScene listed={summary.listed} />
        </div>

        <ul className="trust-pills home-trust-bar" aria-label="站点特性">
          <li>适配 Zotero 7–10 逐版本核验</li>
          <li>{ARTICLES.length} 篇系统中文实操教程</li>
          <li>目录内的插件没有推荐位</li>
          <li>代码与目录数据 100% 开源</li>
        </ul>
      </section>

      <section className="section eco-section" aria-labelledby="home-eco-title">
        <div className="section-head section-head-Rich">
          <div>
            <p className="section-kicker">CORE ECOSYSTEM</p>
            <h2 id="home-eco-title">一站式科研与文献管理导航</h2>
          </div>
          <span className="section-subnote"><Link to="/rules" className="inline-link">收录规则</Link> · <Link to="/open-data" className="inline-link">公开目录数据</Link></span>
        </div>
        <div className="eco-grid">
          {ecoCards.map((item) => (
            <Link key={item.to} to={item.to} className={`card eco-card eco-tone-${item.tone}`}>
              <div className="eco-card-top">
                <span className="eco-icon-box"><EcoIcon kind={item.icon} size={22} /></span>
                <span className="eco-badge">{item.badge}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <span className="eco-enter">立即前往 <ArrowRightIcon size={13} /></span>
            </Link>
          ))}
        </div>
      </section>

      <OfficialBox compact />

      <section className="section home-boards">
        <div className="section-head section-head-Rich">
          <div>
            <p className="section-kicker">LIVE DIRECTORY</p>
            <h2>热门插件榜单</h2>
          </div>
          <Link to="/plugins" className="more more-pill">查看全部 {summary.listed} 款插件 <ArrowRightIcon size={13} /></Link>
        </div>
        <div className="board-toolbar">
          <div className="board-tabs" role="tablist" aria-label="插件榜单">
            {BOARDS.map((b) => (
              <button
                key={b.key}
                type="button"
                role="tab"
                aria-selected={board === b.key}
                className={`board-tab${board === b.key ? " is-active" : ""}`}
                onClick={() => setBoard(b.key)}
              >
                {b.label}
              </button>
            ))}
          </div>
          <p className="meta home-note">{boardNote}</p>
        </div>
        <div className={expanded ? "grid plugin-grid home-grid is-expanded" : "grid plugin-grid home-grid"}>
          {(expanded ? top : top.slice(0, HOME_BOARD_VISIBLE)).map((p) => (
            <PluginCard key={p.id} p={p} now={now} zv={null} compact siteFirst={board === "downloads"} />
          ))}
        </div>
        {top.length > HOME_BOARD_VISIBLE && (
          <p className="board-more">
            <button type="button" className="btn btn-ghost board-more-pill" aria-expanded={expanded} onClick={() => setExpanded((v) => !v)}>
              {expanded ? "收起榜单" : `展开更多插件（还有 ${top.length - HOME_BOARD_VISIBLE} 款）`}
            </button>
          </p>
        )}
      </section>

      <section className="section discovery-section" aria-labelledby="home-discovery-title">
        <div className="section-head section-head-Rich">
          <div>
            <p className="section-kicker">PLUGIN TAXONOMY</p>
            <h2 id="home-discovery-title">按用途、场景与版本精准找插件</h2>
          </div>
          <Link to="/plugins" className="more">多条件组合筛选 →</Link>
        </div>

        <nav className="cat-tile-grid" aria-label="插件分类">
          {CATEGORIES.map((c) => (
            <Link key={c.key} to={categoryPath(c.key)} className="card cat-tile">
              <span className="cat-tile-icon"><CategoryIcon category={c.key} size={20} /></span>
              <span className="cat-tile-body">
                <b>{c.label}</b>
                <small>{summary.categories[c.key] ?? 0} 款插件</small>
              </span>
            </Link>
          ))}
        </nav>

        {(topics.length > 0 || compat.length > 0) && (
          <div className="discovery-bento">
            {topics.length > 0 && (
              <div className="card discovery-panel">
                <div className="discovery-panel-head">
                  <h3>按高频功能专题浏览</h3>
                  <p className="meta">插件名称或简介写明对应用途即自动归入专题，一个插件可归属多个专题。</p>
                </div>
                <nav className="chips discovery-chips" aria-label="按功能找插件">
                  {topics.map((t) => (
                    <Link key={t.key} to={topicPath(t.key)} className="chip">
                      {t.label}
                      <span className="chip-count">{t.count}</span>
                    </Link>
                  ))}
                </nav>
              </div>
            )}

            {compat.length > 0 && (
              <div className="card discovery-panel discovery-panel-compat">
                <div className="discovery-panel-head">
                  <h3>按 Zotero 大版本核对兼容</h3>
                  <p className="meta">{COMPAT_SCOPE}</p>
                </div>
                <nav className="compat-tile-grid" aria-label="按 Zotero 版本">
                  {compat.map((c) => (
                    <Link key={c.major} to={compatPath(c.major)} className="compat-tile">
                      <span className="compat-tile-ver">Zotero {c.major}</span>
                      <span className="compat-tile-count">{c.count} 款适配</span>
                    </Link>
                  ))}
                </nav>
              </div>
            )}
          </div>
        )}
      </section>

      <section className="section packs-showcase-section" aria-labelledby="home-packs-title">
        <div className="section-head section-head-Rich">
          <div>
            <p className="section-kicker">CURATED WORKFLOWS</p>
            <h2 id="home-packs-title">按科研阶段配插件</h2>
          </div>
          <Link to="/packs" className="more">查看全部搭配方案 →</Link>
        </div>
        <div className="pack-cards-grid home-pack-grid">
          {STAGE_PACKS.map((pack) => {
            const art = STAGE_ART[pack.key];
            return (
              <Link key={pack.key} to={packPath(pack.key)} className="card pack-card pack-showcase-card">
                <div className="pack-showcase-top">
                  <div className="pack-showcase-badges">
                    {art && <span className="pack-step-code">{art.step}</span>}
                    <span className="pack-audience">{pack.audience}</span>
                  </div>
                  {art && <PackIllustration src={art.img} />}
                </div>
                <h3>{pack.label}</h3>
                <p>{pack.subtitle}</p>
                <div className="pack-mini-tags">
                  {pack.slots.slice(0, 3).map((s) => (
                    <span key={s.topicKey} className="pack-mini-tag">{packTopicLabel(s.topicKey)}</span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section guides-showcase-section" aria-labelledby="home-guides-title">
        <div className="section-head section-head-Rich">
          <div>
            <p className="section-kicker">KNOWLEDGE BASE</p>
            <h2 id="home-guides-title">系统中文教程</h2>
          </div>
          <Link to="/guides" className="more">全部教程</Link>
        </div>
        <div className="grid guide-home">
          {homePicks(ARTICLES).map((g) => (
            <div key={g.key} className="card guide-home-group">
              <div className="guide-group-head">
                <h3><Link to={`/guides#${categoryAnchor(g.key)}`}>{g.label}</Link></h3>
                <span className="guide-group-count">{groupCounts[g.key] ?? g.articles.length} 篇</span>
              </div>
              <ul className="guide-home-list">
                {g.articles.map((a) => (
                  <li key={a.slug}>
                    <Link to={articlePath(a.slug)} className="guide-home-link">
                      <span>{a.title}</span>
                      <ArrowRightIcon size={13} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section tools-showcase-section" aria-labelledby="home-tools-title">
        <div className="section-head section-head-Rich">
          <div>
            <p className="section-kicker">OPEN INFRASTRUCTURE</p>
            <h2 id="home-tools-title">社区工具与透明治理</h2>
          </div>
        </div>
        <div className="tools-grid-4">
          {TOOLS.map((t) => (
            <Link key={t.to} to={t.to} className="card tool-card tool-card-elevated">
              <span className="tool-card-icon"><ToolIcon kind={t.icon} size={20} /></span>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section faq-section" aria-labelledby="home-faq-title">
        <div className="section-head section-head-Rich">
          <div>
            <p className="section-kicker">FAQ</p>
            <h2 id="home-faq-title">常见问题</h2>
          </div>
          <Link to="/rules" className="more">查看完整规则 →</Link>
        </div>
        <div className="faq-list home-faq-grid">
          {HOME_FAQS.map((item, idx) => (
            <details key={item.q} className="faq-item" open={idx < 2}>
              <summary className="faq-q">{item.q}</summary>
              <p className="faq-a">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
      <p className="data-note">插件信息整理自各项目公开资料,收录不代表对安全性或质量的背书。所有插件按同一套规则展示。</p>
    </>
  );
}
