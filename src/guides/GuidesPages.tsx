import { Fragment, useEffect, useMemo, useState } from "react";
import { GUIDES, type GuideEntry } from "../content.ts";
import { Link } from "../link.tsx";
import { filterArticles, filterGuides } from "../search.ts";
import { applyMeta } from "../seo/head.ts";
import { SITE_NAME, guideImage, pageMeta } from "../seo/pages.ts";
import { relatedSteps } from "./related.ts";
import { currentPath } from "../ssr.ts";
import { categoryAnchor, groupArticles, guideCategoryLabel, sameCategory } from "./categories.ts";
import { ARTICLES, articleBySlug, articlePath, articleSlugFromPath } from "./content.ts";
import { guideSections, wordCount, type Article, type Block, type Inline } from "./markdown.ts";

function InlineView({ inline }: { inline: Inline[] }) {
  return (
    <>
      {inline.map((x, i) => {
        if (x.t === "code") return <code key={i}>{x.v}</code>;
        if (x.t === "strong") return <strong key={i}>{x.v}</strong>;
        if (x.t === "link") {
          if (x.href.startsWith("#")) return <a key={i} href={`#${x.href.slice(1)}`} className="inline-link">{x.v}</a>;
          return x.external
            ? <a key={i} href={x.href} target="_blank" rel="noopener noreferrer" className="inline-link">{x.v}</a>
            : <Link key={i} to={x.href} className="inline-link">{x.v}</Link>;
        }
        return <Fragment key={i}>{x.v}</Fragment>;
      })}
    </>
  );
}



function Template({ text }: { text: string }) {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 3000);
    return () => window.clearTimeout(timer);
  }, [message]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("已复制");
    } catch {
      setMessage("请选中下方文字手动复制");
    }
  };
  return (
    <div className="guide-template">
      <div className="guide-copy"><span role="status">{message}</span><button type="button" className="chip" onClick={copy}>复制示例</button></div>
      <pre className="codeblock"><code>{text}</code></pre>
    </div>
  );
}

function BlockView({ b, headingId, highlight }: { b: Block; headingId?: string; highlight?: boolean }) {
  if (b.t === "h2") return (
    <h2 id={headingId} className="toc-anchor">
      <InlineView inline={b.inline} />
      {headingId && <a className="guide-permalink" aria-label={`定位到${b.inline.map(x => x.v).join("")}`} href={`#${headingId}`}>#</a>}
    </h2>
  );
  if (b.t === "h3") return <h3><InlineView inline={b.inline} /></h3>;
  if (b.t === "p") return <p className={highlight ? "callout-lead" : undefined}><InlineView inline={b.inline} /></p>;
  if (b.t === "image") return <p><img src={b.src} alt={b.alt} loading="lazy" style={{ maxWidth: "100%", height: "auto" }} /></p>;
  if (b.t === "quote") return <blockquote><InlineView inline={b.inline} /></blockquote>;
  if (b.t === "code" && b.lang === "text") return <Template key={b.v} text={b.v} />;
  if (b.t === "code") return <pre className="codeblock"><code>{b.v}</code></pre>;
  const items = b.items.map((it, i) => <li key={i}><InlineView inline={it} /></li>);
  return b.t === "ol" ? <ol>{items}</ol> : <ul>{items}</ul>;
}

const minutes = (a: Article) => Math.max(1, Math.round(wordCount(a.blocks) / 400));

/** 教程总览:顶部是分类锚点导航,下面按分类分组(分类顺序固定,没有文章的分类不显示,组内按 order)。 */
export function GuideIndex({ articles = ARTICLES, searching = false }: { articles?: Article[]; searching?: boolean }) {
  const groups = searching ? [{ key: "matches", label: "搜索结果", articles }] : groupArticles(articles);
  return (
    <>
      {!searching && <nav className="chips guide-cats" aria-label="教程分类">
        {groups.map((g) => (
          <a key={g.key} href={`#${categoryAnchor(g.key)}`} className="chip">{g.label}<span className="guide-cat-n">{g.articles.length}</span></a>
        ))}
      </nav>}
      {groups.map((g) => (
        <section key={g.key} id={categoryAnchor(g.key)} className="series guide-group" aria-labelledby={`${categoryAnchor(g.key)}-title`}>
          <h2 id={`${categoryAnchor(g.key)}-title`}>{g.label}</h2>
          <ol className="series-list">
            {g.articles.map((a, k) => (
              <li key={a.slug}>
                <Link to={articlePath(a.slug)} className="series-item">
                  <span className="series-no">{k + 1}</span>
                  <span className="series-text">
                    <b>{a.title}</b>
                    <span className="meta">{a.description}</span>
                  </span>
                  <span className="meta series-time">约 {minutes(a)} 分钟</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </>
  );
}

export function GuideArticle() {
  const slug = articleSlugFromPath(currentPath());
  const a = slug ? articleBySlug(slug) : undefined;
  useScrollToHash(slug);
  useEffect(() => {
    if (!a) return;
    applyMeta({ path: articlePath(a.slug), title: `${a.title}｜${SITE_NAME}`, description: a.description, h1: a.title, image: guideImage(a.blocks), kind: "guide" });
  }, [a]);
  if (!a) {
    return (
      <section className="section">
        <Link to="/guides" className="more">← 返回教程</Link>
        <div className="empty">没有找到这篇教程。<Link to="/guides" className="more">回到教程</Link></div>
      </section>
    );
  }
  // 上一篇、下一篇与「同分类的其他教程」都只在同一分类里找
  const group = sameCategory(ARTICLES, a);
  const i = group.findIndex((x) => x.slug === a.slug);
  const prev = group[i - 1];
  const next = group[i + 1];
  const others = group.filter((x) => x.slug !== a.slug);
  const label = guideCategoryLabel(a.category);
  const steps = relatedSteps[a.slug];
  const toc = guideSections(a.blocks);
  const headingIds = new Map(toc.map(({ index, id }) => [index, id]));
  const highlightIdx = new Set<number>();
  for (const { index, text } of toc) {
    if ((text === "一句话结论" || text === "你要解决什么") && a.blocks[index + 1]?.t === "p") {
      highlightIdx.add(index + 1);
    }
  }
  return (
    <div className={toc.length >= 2 ? "article-layout" : "article-layout article-layout-single"}>
      <article className="section prose article article-paper">
        <nav aria-label="面包屑" className="crumbs">
          <Link to="/">首页</Link>
          <span aria-hidden> › </span>
          <Link to="/guides">教程</Link>
          <span aria-hidden> › </span>
          <span aria-current="page">{a.title}</span>
        </nav>
        <h1 className="page-title">{a.title}</h1>
        <div className="article-meta-bar">
          <Link to={`/guides#${categoryAnchor(a.category ?? "other")}`} className="meta-pill">{label}</Link>
          <span>第 {i + 1} 篇 / 共 {group.length} 篇</span>
          <span>约 {minutes(a)} 分钟读完</span>
          {a.published && <span>发布于 <time dateTime={a.published}>{a.published}</time></span>}
          {a.updated && <span>更新于 <time dateTime={a.updated}>{a.updated}</time></span>}
        </div>
        {toc.length >= 2 && (
          <details className="guide-mobile-contents">
            <summary>本页目录 · {toc.length} 节</summary>
            {toc.map(item => <a key={item.id} href={`#${item.id}`}>{item.text}</a>)}
          </details>
        )}
        {a.blocks.map((b, k) => (
          <Fragment key={k}>
            <BlockView b={b} headingId={headingIds.get(k)} highlight={highlightIdx.has(k)} />
            {a.slug === "chinese-metadata-fields" && headingIds.get(k) === "sec-1" && (
              <nav className="related-guides" aria-label="Zotero 中文元数据补全">
                <strong>Zotero 中文元数据怎么补全？</strong>
                <ul>
                  <li>知网页面保存失败，<Link className="inline-link" to="/guides/zotero-connector-troubleshoot#sec-4">换用题录导入</Link>。</li>
                  <li>扫描件只显示文件名，<Link className="inline-link" to="/guides/chinese-pdf-plugin-check#sec-3">查找原文记录并关联 PDF</Link>。</li>
                  <li>已有条目，先核对<a className="inline-link" href="#sec-3">作者姓名</a>，再补齐<a className="inline-link" href="#sec-6">刊名、卷期和页码</a>。</li>
                </ul>
                <Link className="inline-link" to="/topics/chinese">查看中文文献处理插件及适用场景</Link>
              </nav>
            )}
          </Fragment>
        ))}
        {steps && (
          <nav className="related-guides" id="related-steps" aria-label="下一步操作">
            <strong>接下来可以做什么</strong>
            <ul>{steps.map(({ to, label }) => <li key={to}><Link to={to} className="inline-link">{label}</Link></li>)}</ul>
          </nav>
        )}
        <section className="sources" aria-labelledby="src-title">
          <h2 id="src-title">参考来源</h2>
          <ul>{a.sources.map((s) => <li key={s}><a href={s} target="_blank" rel="noopener noreferrer" className="inline-link">{s}</a></li>)}</ul>
          <p className="data-note">教程由社区整理，以官方文档为准；标注「待核实」「未实测」的步骤尚未在目标版本上验证，请自行确认后再使用。发现错误欢迎在公开仓库提 Issue。</p>
        </section>
        {others.length > 0 && (
          <section className="related-guides" aria-labelledby="related-title">
            <h2 id="related-title">同分类的其他教程</h2>
            <ul>{others.map((o) => <li key={o.slug}><Link to={articlePath(o.slug)} className="inline-link">{o.title}</Link></li>)}</ul>
          </section>
        )}
        <nav className="article-nav" aria-label="上一篇下一篇">
          {prev ? <Link to={articlePath(prev.slug)} className="btn btn-ghost btn-sm">← {prev.title}</Link> : <span />}
          {next ? <Link to={articlePath(next.slug)} className="btn btn-ghost btn-sm">{next.title} →</Link> : <span />}
        </nav>
      </article>
      {toc.length >= 2 && (
        <aside className="article-toc" aria-label="本页目录">
          <p className="toc-title">本页目录</p>
          <ol>
            {toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.text}</a></li>)}
          </ol>
        </aside>
      )}
    </div>
  );
}

function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <input
      className="search"
      type="search"
      value={value}
      placeholder={placeholder}
      aria-label={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function GuideCard({ g }: { g: GuideEntry }) {
  return (
    <a className="card" href={g.href} target="_blank" rel="noopener noreferrer">
      <div className="card-tags">
        <span className="tag">{g.topic}</span>
        <span className="tag tag-soft">{g.level}</span>
      </div>
      <h3>{g.title}</h3>
      <p>{g.summary}</p>
    </a>
  );
}

function Empty({ text }: { text: string }) {
  return <p className="empty">{text}</p>;
}

/** 从别的页面带着分类锚点(/guides#cat-xxx)跳进来时,页面渲染后滚到对应分类。 */
function useScrollToHash(page?: string | null) {
  useEffect(() => {
    const id = location.hash.slice(1);
    if (!/^(?:sec-\d+|cat-[a-z]+)$/.test(id)) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [page]);
}

/** 教程栏目页:按分类整理的站内教程 + 更多使用教程(外链到官方文档)。 */
export function Guides() {
  useScrollToHash();
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState<GuideEntry["topic"] | "all">("all");
  const topics = useMemo(() => Array.from(new Set(GUIDES.map((g) => g.topic))), []);
  const articles = useMemo(() => filterArticles(ARTICLES, q), [q]);
  const list = filterGuides(GUIDES, { query: q, topic });
  return (
    <section className="section">
      <h1 className="page-title">{pageMeta("/guides").h1}</h1>
      <p className="lead">从安装插件到写开题报告，按任务选一条路线，或在 {ARTICLES.length} 篇中文教程中搜索具体问题。</p>
      <SearchBox value={q} onChange={setQ} placeholder="搜索教程标题和正文，如插件安装、页码" />
      {q.trim() ? (
        <div className="guide-results">
          <span role="status">找到 {articles.length} 篇站内教程</span>
          <button type="button" className="chip" onClick={() => setQ("")}>清除搜索</button>
        </div>
      ) : (
        <nav className="guide-routes" aria-label="按任务阅读">
          <div>
            <h2>安装和管理插件</h2>
            <Link to="/plugins">按用途下载插件</Link>
            <Link to="/guides/install-plugins">安装 .xpi 文件</Link>
            <Link to="/guides/zotero-plugin-market-install">在桌面市场更新插件</Link>
            <Link to="/guides/zotero-plugin-team-checklist">复制课题组插件清单</Link>
            <Link to="/guides/chinese-pdf-plugin-check#sec-4">比较 Zotero 插件合集</Link>
          </div>
          <div>
            <h2>从开题到写作</h2>
            <Link to="/guides/literature-search-connector#sec-2">文献检索与中英文检索式</Link>
            <Link to="/guides/proposal-research-question">缩小开题问题</Link>
            <Link to="/guides/literature-review-evidence-table">整理综述证据表</Link>
            <Link to="/guides/gb-t-7714#sec-2">核对参考文献格式与国标样式</Link>
            <Link to="/guides/word-insert-citations">在 Word 插入引文</Link>
            <Link to="/guides/word-citation-page-numbers">分别标注引文页码</Link>
            <Link to="/guides/similarity-citation-check#sec-1">论文查重后回查引文</Link>
            <Link to="/guides/thesis-notes-outline#sec-2">从笔记写毕业论文大纲</Link>
            <Link to="/guides/research-methods-notes#sec-1">开题报告里的研究方法</Link>
          </div>
          <div>
            <h2>查常用步骤</h2>
            <Link to="/guides/zotero-where-to-download-plugins#sec-3">Zotero 插件下载与来源核对</Link>
            <Link to="/guides/install-plugins#sec-3">从文件安装 Zotero 插件</Link>
            <Link to="/guides/zotero-plugin-market-install#sec-5">从插件市场安装与更新</Link>
            <Link to="/guides/zotero-translate-plugins-bilingual-setup#sec-3">对比翻译插件的输出</Link>
            <Link to="/guides/zotero-pdf-bilingual-translate#sec-2">英文论文全文翻译与双语 PDF 保存</Link>
            <Link to="/guides/chinese-metadata-fields#sec-6">核对中文刊名与卷期</Link>
            <Link to="/guides/zotero-journal-ranking-column#sec-3">排查期刊分区不显示</Link>
          </div>
          <div>
            <h2>直接使用写作样例</h2>
            <Link to="/guides/proposal-research-question#sec-5">开题讨论一页纸</Link>
            <Link to="/guides/literature-review-evidence-table#sec-3">三篇文献的对照示例</Link>
            <Link to="/guides/literature-review-evidence-table#sec-5">复制综述证据空表</Link>
            <Link to="/guides/word-citation-page-numbers#sec-2">同篇论文的两处引文页码</Link>
            <Link to="/guides/zotero-plugin-team-checklist#sec-2">复制课题组插件配置单</Link>
          </div>
        </nav>
      )}
      {articles.length > 0 && <GuideIndex articles={articles} searching={!!q.trim()} />}
      <h2 className="more-guides">Zotero 官方文档</h2>
      <div className="chips" role="group" aria-label="主题">
        <button className={topic === "all" ? "chip on" : "chip"} onClick={() => setTopic("all")}>全部</button>
        {topics.map((t) => (
          <button key={t} className={topic === t ? "chip on" : "chip"} onClick={() => setTopic(t)}>{t}</button>
        ))}
      </div>
      {list.length === 0 ? <Empty text="没有符合条件的教程。" /> : <div className="grid">{list.map((g) => <GuideCard key={g.id} g={g} />)}</div>}
    </section>
  );
}
