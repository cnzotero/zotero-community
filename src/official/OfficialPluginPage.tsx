import { Link } from "../link.tsx";
import { DownloadIcon, GithubIcon } from "../icons.tsx";
import { pageMeta } from "../seo/pages.ts";
import { OFFICIAL_PLUGIN_FAQS } from "../seo/faqs.ts";
import downloads from "../data/market-downloads.json" with { type: "json" };
import { countEntry } from "../plugins/entry-count.ts";
import { OFFICIAL } from "./official.ts";

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="inline-link">{children}</a>;
}

/** 社区官方插件的介绍页:是什么、怎么安装、对比、安全与隐私、版本记录、常见问题。 */
export function OfficialPluginPage() {
  return (
    <article className="section prose official-page">
      <p className="official-badge">{OFFICIAL.badge}</p>
      <h1 className="page-title">{pageMeta(OFFICIAL.pagePath).h1}</h1>
      <p className="lead">在 Zotero 桌面端搜索、安装和更新插件。由 Zotero中文社区（zoterocn）独立维护，市场版本 v{OFFICIAL.version}，{OFFICIAL.compatText}。</p>
      <p>
        <a className="btn" href={OFFICIAL.downloadUrl} target="_blank" rel="noopener noreferrer" onClick={() => countEntry("market-xpi")}><DownloadIcon size={14} /> 下载 zotero-community.xpi</a>{" "}
        <a className="btn btn-ghost" href={OFFICIAL.releaseUrl} target="_blank" rel="noopener noreferrer"><GithubIcon size={14} /> 查看 v{OFFICIAL.version} 发布说明</a>{" "}
        <Link to={OFFICIAL.docUrl} className="inline-link">插件市场安装图解</Link>{" "}
        <Link to="/en/plugin" className="inline-link">English</Link>
      </p>
      <p className="meta">
        <strong>安装包累计下载 {(downloads.community + downloads.market).toLocaleString("zh-CN")} 次</strong>
        <span>截至 {downloads.date}</span>
      </p>
      <p>统计两个 GitHub 发布仓库的正式版安装包，含重复下载和更新。插件不收集用户身份，无法据此统计独立安装人数。</p>
      <div className="intent-split" style={{ margin: "16px 0", padding: "14px 16px", borderRadius: 10, border: "1px solid var(--line, #e2e8f0)", background: "var(--surface-2, #f8fafc)" }}>
        <p style={{ margin: "0 0 8px", fontWeight: 600 }}>下载整个市场，还是单个插件？</p>
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          <li><strong>想在 Zotero 内搜索、安装并统一更新多款插件</strong>：下载上方 <code>zotero-community.xpi</code> 桌面插件市场。</li>
          <li><strong>只想找某一个扩展直接下载 <code>.xpi</code></strong>：无需先装市场，直接前往 <Link to="/plugins" className="inline-link">插件广场（340+ 款按 Zotero 7–11 版本与用途筛选）</Link>，再按 <Link to="/guides/install-plugins" className="inline-link">Zotero 插件安装教程</Link> 操作。</li>
          <li><strong>已经选好插件</strong>？可对照<Link className="inline-link" to="/plugins#author-downloads">作者下载说明</Link>直接安装。划词翻译见<a className="inline-link" href="https://github.com/windingwind/zotero-pdf-translate" target="_blank" rel="noopener noreferrer">Translate for Zotero 作者仓库</a>，查看期刊分区见<a className="inline-link" href="https://ai4paper.pro/zotero/?utm_source=zoterocn&utm_medium=referral&utm_campaign=plugin_market#plugin-download" target="_blank" rel="noopener noreferrer" onClick={() => countEntry("product-start")}>爱为学术（AI4Paper）作者下载页</a>。</li>
        </ul>
      </div>

      <h2>安装四步</h2>
      <ol className="steps" id="market-install">
        <li>保存上方的 <code>zotero-community.xpi</code> 文件。也可在发布页的 Assets 下找到它。</li>
        <li>在 Zotero 桌面端选择「工具 → 插件」，把文件拖入插件窗口，或点齿轮选择「从文件安装附加组件」。</li>
        <li>确认名称为「{OFFICIAL.name}」，核对版本和来源，再按提示安装。检查插件是否已启用。</li>
        <li>回到文库窗口，点搜索框左侧的「插件市场」。首次使用可查看<Link to="/guides/community-plugin-market" className="inline-link">筛选与更新说明</Link>。</li>
      </ol>

      <h2 id="market-first">第一次打开插件市场</h2>
      <p>先搜一个用途，例如「翻译」。保留当前版本筛选，打开一个结果，核对作者、支持的版本和安装状态。选中「已安装」的插件时，先看有没有更新，无需重复安装。</p>
      <p>想整理知网文献？还没导入时，先按版本挑选<Link to="/topics/chinese" className="inline-link">中文文献插件</Link>。条目已经入库但作者或卷期不对，可以直接按<Link to="/guides/chinese-metadata-fields" className="inline-link">Zotero 中文元数据核对步骤</Link>修正。</p>
      <p>文库里还没有「插件市场」？在「工具 → 插件」确认市场已启用，再回到文库窗口。
        <span onClick={() => countEntry("market-guide")}><Link className="inline-link" to="/guides/community-plugin-market">对照市场操作图解</Link></span>
      </p>

      <h2>它能做什么</h2>
      <ul>
        <li>在 Zotero 里直接浏览本站插件广场收录的在架插件,按名称、简介或作者搜索,按用途分类筛选。</li>
        <li>默认只显示声明适配你当前 Zotero 大版本的插件;排序方式与本站相同:星标最多、最近更新、更新最勤、下载最多(插件里的「下载最多」按 GitHub 累计下载排序)。</li>
        <li>自动识别本机已装插件状态:已安装、可更新或未安装,告别逐个打开 GitHub 检查有没有新版。</li>
        <li>安装或更新前弹出明示确认框,写明插件名、版本号、作者仓库和 <code>.xpi</code> 原仓直链,你确认后才下载安装。</li>
        <li>目录内的插件一视同仁:目录内的插件没有推荐位、没有付费置顶,也不按作者区别对待。</li>
      </ul>

      <h2 id="market-or-download">插件市场 vs 手动找 .xpi 安装</h2>
      <p>例如只想翻译 PDF，可先看<Link to="/topics/translate" className="inline-link">翻译插件列表</Link>，对照划词和全文翻译功能。如果还需要管理多个插件，安装市场后，在文库搜索框左侧打开「插件市场」，按当前 Zotero 版本筛选。</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">对比项</th>
              <th scope="col">手动去 GitHub 下载 .xpi</th>
              <th scope="col">Zotero中文社区插件市场</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>筛选当前版本可用插件</td>
              <td>逐个点开仓库 Release 或查看说明，容易下错 Zotero 6 旧版</td>
              <td>默认自动按你本机 Zotero 7–11 版本过滤，只列声明适配的版本</td>
            </tr>
            <tr>
              <td>发现已有插件的新版本</td>
              <td>需要自己定期回访十几个插件仓库</td>
              <td>打开市场一眼看出哪些插件「可更新」，逐条核对后一键更新</td>
            </tr>
            <tr>
              <td>安装包来源安全核对</td>
              <td>新手容易误下源码压缩包或非原仓二次打包文件</td>
              <td>强制校验作者原仓 <code>github.com/owner/repo/*.xpi</code> 并核对插件标识</td>
            </tr>
            <tr>
              <td>隐私与开源透明度</td>
              <td>各第三方合集与转载站质量参差不齐</td>
              <td>MIT 全开源、零用户信息收集、不读取文献库、不二次打包</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>使用流程</h2>
      <img className="flow-img" src="/images/plugin/install-flow.webp" alt="使用流程示意:浏览目录、筛选适配的插件、核对来源后确认、安装完成" width={1600} height={700} loading="lazy" decoding="async" />
      <ol className="flow-caption">
        <li>浏览目录</li>
        <li>筛选适配的插件</li>
        <li>核对来源后确认</li>
        <li>安装完成</li>
      </ol>

      <h2>适配版本</h2>
      <p>适配 Zotero {OFFICIAL.minMajor} 至 {OFFICIAL.maxMajor} 的桌面版(Windows / macOS / Linux)。Zotero 发布新的大版本后,我们验证通过再发布新版本把适配范围放宽;插件会通过 Zotero 自带的更新检查收到新版本。</p>
      <p>想先在网页上按大版本查看兼容清单？直接查看 <Link to="/compat/zotero-11" className="inline-link">Zotero 11 兼容插件清单</Link>、<Link to="/compat/zotero-10" className="inline-link">Zotero 10 兼容插件清单</Link>、<Link to="/compat/zotero-8" className="inline-link">Zotero 8 兼容插件清单</Link> 或 <Link to="/packs" className="inline-link">按本科/硕士/博士阶段配插件</Link>。</p>

      <h2>安全校验</h2>
      <ul>
        <li><b>只认作者原仓安装包:</b>所有可安装条目均限制为作者本人 <code>github.com/owner/repo</code> 下的 <code>.xpi</code> 发布包,拒绝不明跳转与非原仓文件。</li>
        <li><b>安装前双重核对:</b>弹出确认框写明名称、版本、仓库与完整下载地址;下载完成后再次比对包内插件标识,不符立即中止。</li>
      </ul>

      <h2>隐私</h2>
      <ul>
        <li>打开插件市场时仅读取本站公开的 <Link to="/open-data" className="inline-link">开放目录数据</Link>;Zotero 检查本插件更新时读取本仓库在 GitHub 上的更新信息。</li>
        <li>只有在你确认安装后,才从确认框里显示的作者原仓下载安装包。</li>
        <li>不收集、不上传任何个人信息,也不读取你的文献库。</li>
      </ul>

      <h2>版本更新记录</h2>
      <ul>
        <li><b>v1.1.0 / v1.1.1</b>：完整适配 Zotero 7–11，同步接入下载榜数据与 Zotero 11 兼容筛选。</li>
        <li><b>v1.0.0</b>:正式版发布，支持 Zotero 7–10，完整接入每日同步公开目录、原仓 <code>.xpi</code> 严格校验、离线 30 天目录备份与插件标识安装前复核。</li>
        <li><b>v0.1.0</b>:首个社区公开测试版，支持 Zotero 客户端内按分类、关键词和适配版本搜索与一键安装插件。</li>
      </ul>

      <h2>常见问题</h2>
      {OFFICIAL_PLUGIN_FAQS.map((item, idx) => (
        <div key={item.q}>
          <h3>{item.q}</h3>
          <p>
            {item.a}
            {idx === OFFICIAL_PLUGIN_FAQS.length - 1 ? <>（<Link to="/rules" className="inline-link">查看收录规则</Link>）</> : null}
          </p>
        </div>
      ))}

      <h2>开源与反馈</h2>
      <p>
        插件以 MIT 许可证开源，独立插件仓库见 <Ext href={OFFICIAL.marketRepoUrl}>cnzotero/zotero-plugin-market</Ext>，
        社区主仓源码见 <Ext href={OFFICIAL.sourceUrl}>cnzotero/zotero-community</Ext>。问题与建议欢迎提交 Issue 或前往 <Link to="/forum" className="inline-link">问答讨论</Link>。
      </p>
    </article>
  );
}
