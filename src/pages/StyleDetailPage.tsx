import { useEffect } from "react";
import { OFFICIAL_STYLES, officialStyleBySlug, styleDetailPath, styleFaqs } from "../content/style-pages.ts";
import { STYLE_LINKS, STYLE_SOURCES } from "../content/styles.ts";
import { Link } from "../link.tsx";
import { applyMeta } from "../seo/head.ts";
import { styleDetailMeta } from "../seo/pages.ts";
import { currentPath } from "../ssr.ts";

function slugFromPath(pathname: string): string {
  const m = /^\/styles\/([a-z0-9-]+)\/?$/.exec(pathname);
  return m ? m[1] : "";
}

export function StyleDetailPage() {
  const slug = slugFromPath(currentPath());
  const style = officialStyleBySlug(slug);

  useEffect(() => {
    if (style) applyMeta(styleDetailMeta(style));
  }, [style]);

  if (!style) {
    return (
      <section className="section">
        <h1 className="page-title">未找到该引用样式</h1>
        <p className="lead">请返回引用样式总览页查看全部官方中文样式与安装说明。</p>
        <p><Link to="/styles" className="btn">返回引用样式总览</Link></p>
      </section>
    );
  }

  const faqs = styleFaqs(style);
  const others = OFFICIAL_STYLES.filter((s) => s.slug !== style.slug);
  const updatedDay = style.updated ? style.updated.slice(0, 10) : null;

  return (
    <article className="section prose">
      <nav aria-label="面包屑" className="crumbs">
        <Link to="/">首页</Link>
        <span aria-hidden> › </span>
        <Link to="/styles">引用样式</Link>
        <span aria-hidden> › </span>
        <span aria-current="page">{style.zhName}</span>
      </nav>

      <h1 className="page-title">{style.zhName}</h1>
      <p className="lead">
        Zotero 官方样式库收录的中文引用样式（{style.formatLabel}），适用于{style.use}。
        本站仅提供元数据、安装与排错说明，不托管 <code>.csl</code> 样式文件，请通过下方 Zotero 官方样式库直接安装。
      </p>

      <p>
        <a className="btn" href={style.page} target="_blank" rel="noopener noreferrer">在 Zotero 官方样式库中打开</a>{" "}
        <Link to="/styles" className="btn btn-ghost">全部引用样式</Link>
      </p>

      <h2>样式基本信息</h2>
      <div className="table-wrap">
        <table className="data-table">
          <tbody>
            <tr><th scope="row">样式中文名</th><td>{style.zhName}</td></tr>
            <tr><th scope="row">官方英文标题</th><td>{style.title}</td></tr>
            <tr><th scope="row">适用场景</th><td>{style.use}</td></tr>
            <tr><th scope="row">引文方式</th><td>{style.formatLabel}（<code>{style.citationFormat}</code>）</td></tr>
            <tr><th scope="row">默认语言</th><td><code>{style.defaultLocale ?? "zh-CN"}</code></td></tr>
            <tr><th scope="row">样式 ID</th><td><code className="style-id">{style.id}</code></td></tr>
            {updatedDay && <tr><th scope="row">最近更新</th><td>{updatedDay}</td></tr>}
            <tr>
              <th scope="row">开源许可</th>
              <td>
                <a href={style.license.url} target="_blank" rel="noopener noreferrer" className="inline-link">
                  {style.licenseShort}
                </a>
              </td>
            </tr>
            <tr>
              <th scope="row">官方安装入口</th>
              <td>
                <a href={style.page} target="_blank" rel="noopener noreferrer" className="inline-link">
                  Zotero 样式库检索页
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>在 Zotero 7–10 中安装步骤</h2>
      <ol className="steps">
        <li>打开 Zotero，进入「设置（Settings）→ 引用（Cite）」。</li>
        <li>在样式管理器点击「获取更多样式…（Get additional styles…）」，打开 <a href={STYLE_LINKS.repository} target="_blank" rel="noopener noreferrer" className="inline-link">Zotero 官方样式库</a>。</li>
        <li>在搜索框输入 <code>{style.title}</code>，或直接点击本页顶部的「在 Zotero 官方样式库中打开」按钮，点击对应样式名称即可安装。</li>
        <li>若需在 Word 或 WPS 中使用，打开论文文档 → 点击 Zotero 选项卡中的「Document Preferences」→ 选中本样式并点击确定。</li>
      </ol>

      <h2>中英文混排与常见排错提示</h2>
      <ul>
        <li><b>避免中文出现 et al. 或英文出现“等”：</b>请检查文献条目信息面板中的「语言（Language）」字段——中文条目填 <code>zh-CN</code>，英文条目填 <code>en-US</code>，修改后在 Word / WPS 中点 Refresh 刷新。</li>
        <li><b>修改样式前先改 ID：</b>根据 <a href={STYLE_SOURCES.styleEditing.url} target="_blank" rel="noopener noreferrer" className="inline-link">Zotero 官方样式编辑指南</a>，如需微调格式，务必同时修改文件头的标题与 <code>&lt;id&gt;</code>，避免后续官方更新覆盖本地修改。</li>
        <li><b>投稿前终检：</b>同一国标下不同高校学位论文或期刊的细则（如起止页码、DOI、全角/半角标点）常有差异，提交前请对照目标期刊或学院的最新模板逐条核对。</li>
      </ul>

      <h2>常见问题</h2>
      {faqs.map((item) => (
        <div key={item.q}>
          <h3>{item.q}</h3>
          <p>{item.a}</p>
        </div>
      ))}

      <h2>其他官方中文引用样式</h2>
      <ul>
        {others.map((o) => (
          <li key={o.slug}>
            <Link to={styleDetailPath(o.slug)} className="inline-link">{o.zhName}</Link>
            {" "}（{o.formatLabel} · {o.use}）
          </li>
        ))}
      </ul>

      <p className="data-note">
        需要配合插件一起管理文献与写作？查看 <Link to="/plugins" className="inline-link">Zotero 插件商店</Link>、
        <Link to="/plugin" className="inline-link">Zotero 中文社区插件市场</Link> 或 <Link to="/guides" className="inline-link">Zotero 中文使用教程</Link>。
      </p>
    </article>
  );
}
