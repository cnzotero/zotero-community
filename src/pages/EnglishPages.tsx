import { useEffect, useState } from "react";
import { DownloadIcon, GithubIcon } from "../icons.tsx";
import { Link } from "../link.tsx";
import { OFFICIAL } from "../official/official.ts";
import { cachedPluginData, loadPluginData } from "../plugins/data.ts";
import { CATEGORIES, compatList, formatStars, type Plugin } from "../plugins/lib.ts";
import { pageMeta } from "../seo/pages.ts";

function useListedPlugins(): Plugin[] {
  const [plugins, setPlugins] = useState<Plugin[]>(() => cachedPluginData()?.plugins ?? []);
  useEffect(() => {
    if (plugins.length > 0) return;
    let alive = true;
    void loadPluginData().then((d) => { if (alive) setPlugins(d.plugins); });
    return () => { alive = false; };
  }, [plugins.length]);
  return plugins;
}

const CAT_EN: Record<string, string> = {
  ai: "AI & Reading Assistant",
  reading: "PDF Reading & Translation",
  metadata: "Metadata & Journal Info",
  interface: "UI & Themes",
  attachment: "Attachments & Storage",
  integration: "Obsidian, Notion & LaTeX",
  notes: "Notes & Annotations",
  utility: "Workflow & Utilities",
  writing: "Citation & Writing",
  visualization: "Knowledge Graphs & Charts",
};

function EnNav({ current }: { current: "/en" | "/en/plugins" | "/en/plugin" | "/en/compat/zotero-11" | "/en/compat/zotero-10" }) {
  const items: { to: string; label: string }[] = [
    { to: "/en", label: "Overview" },
    { to: "/en/plugins", label: "Plugin Directory" },
    { to: "/en/plugin", label: "Plugin Market Add-on" },
    { to: "/en/compat/zotero-11", label: "Zotero 11 Compatibility" },
    { to: "/en/compat/zotero-10", label: "Zotero 10 Compatibility" },
  ];
  const zhMap: Record<typeof current, string> = {
    "/en": "/",
    "/en/plugins": "/plugins",
    "/en/plugin": "/plugin",
    "/en/compat/zotero-11": "/compat/zotero-11",
    "/en/compat/zotero-10": "/compat/zotero-10",
  };
  return (
    <nav aria-label="English navigation" className="crumbs">
      {items.map((it, idx) => (
        <span key={it.to}>
          {idx > 0 && <span aria-hidden> · </span>}
          {it.to === current ? <strong aria-current="page">{it.label}</strong> : <Link to={it.to} className="inline-link">{it.label}</Link>}
        </span>
      ))}
      <span aria-hidden> · </span>
      <Link to={zhMap[current]} className="inline-link">简体中文</Link>
    </nav>
  );
}

function PluginPreviewTable({ plugins, limit = 30 }: { plugins: Plugin[]; limit?: number }) {
  const sorted = [...plugins].sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name, "en")).slice(0, limit);
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th scope="col">Plugin</th>
            <th scope="col">Category</th>
            <th scope="col">Zotero Compatibility</th>
            <th scope="col">Stars</th>
            <th scope="col">Latest</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((p) => (
            <tr key={p.id}>
              <td>
                <Link to={`/plugins/${p.id}`} className="inline-link"><strong>{p.name}</strong></Link>
                <div className="meta">{p.id}</div>
              </td>
              <td>{CAT_EN[p.category] ?? p.category}</td>
              <td className="nowrap">
                {p.zotero?.declared && p.zotero.majors.length > 0
                  ? `Zotero ${Math.min(...p.zotero.majors)}–${Math.max(...p.zotero.majors)}`
                  : "Undeclared"}
              </td>
              <td className="nowrap">{formatStars(p.stars)}</td>
              <td className="nowrap">{p.latest ? `v${p.latest.version}` : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function EnglishHomePage() {
  const plugins = useListedPlugins();
  const z11 = compatList(plugins, 11).length;
  const z10 = compatList(plugins, 10).length;
  const z8 = compatList(plugins, 8).length;
  const z7 = compatList(plugins, 7).length;

  return (
    <article className="section prose" lang="en">
      <EnNav current="/en" />
      <h1 className="page-title">{pageMeta("/en").h1}</h1>
      <p className="lead">
        Zotero Chinese Community (<code>zoterocn.org</code>) is an independent, MIT-licensed open-source hub for Zotero 7, 8, 9, 10, and 11 users.
        It maintains a transparent, daily-synced directory of {plugins.length || "340+"} active Zotero plugins, an in-app Zotero Plugin Market add-on,
        verified version compatibility lists, Chinese CSL citation style guides, and open JSON feeds.
      </p>

      <p>
        <Link to="/en/plugins" className="btn">Browse Plugin Directory</Link>{" "}
        <Link to="/en/plugin" className="btn btn-ghost">Install Plugin Market Add-on</Link>{" "}
        <Link to="/" className="btn btn-ghost">Switch to 简体中文</Link>
      </p>

      <h2>What You Can Find on zoterocn.org</h2>
      <ul>
        <li>
          <strong><Link to="/en/plugins" className="inline-link">Zotero Plugin Store &amp; Directory</Link>:</strong>{" "}
          {plugins.length || "340+"} active plugins synced daily from authors&apos; GitHub releases. Inactive plugins with no releases for over 2 years are automatically delisted with public reasons. Zero sponsored pins or paid rankings.
        </li>
        <li>
          <strong><Link to="/en/plugin" className="inline-link">Zotero Plugin Market (In-App Add-on)</Link>:</strong>{" "}
          Browse, search, verify, install, and update plugins directly inside Zotero 7–10. Installs only official <code>.xpi</code> packages directly from each author&apos;s own GitHub repository with strict add-on ID verification and zero telemetry.
        </li>
        <li>
          <strong><Link to="/en/compat/zotero-11" className="inline-link">Zotero 11 &amp; 10 Compatibility Lists</Link>:</strong>{" "}
          Real-time counts based strictly on each plugin&apos;s declared manifest range — currently {z11 > 0 ? `${z11} plugins declare Zotero 11 support, ` : ""}{z10} declare Zotero 10, {z8} declare Zotero 8, and {z7} declare Zotero 7.
        </li>
        <li>
          <strong><Link to="/open-data" className="inline-link">Open JSON Catalog</Link>:</strong>{" "}
          Machine-readable plugin metadata at <a href="/data/catalog.json" target="_blank" rel="noopener noreferrer" className="inline-link">/data/catalog.json</a> and citation style metadata at <a href="/data/styles.json" target="_blank" rel="noopener noreferrer" className="inline-link">/data/styles.json</a>.
        </li>
      </ul>

      <h2>Open Source Repositories</h2>
      <ul>
        <li>
          Plugin Market Add-on Repository:{" "}
          <a href={OFFICIAL.marketRepoUrl} target="_blank" rel="noopener noreferrer" className="inline-link">
            <GithubIcon size={14} /> github.com/cnzotero/zotero-plugin-market
          </a>
        </li>
        <li>
          Community Website &amp; Directory Repository:{" "}
          <a href="https://github.com/cnzotero/zotero-community" target="_blank" rel="noopener noreferrer" className="inline-link">
            <GithubIcon size={14} /> github.com/cnzotero/zotero-community
          </a>
        </li>
      </ul>
    </article>
  );
}

export function EnglishPluginsPage() {
  const plugins = useListedPlugins();
  const counts = CATEGORIES.map((c) => ({
    key: c.key,
    label: CAT_EN[c.key] ?? c.label,
    count: plugins.filter((p) => p.category === c.key).length,
  })).filter((c) => c.count > 0);

  return (
    <article className="section prose" lang="en">
      <EnNav current="/en/plugins" />
      <h1 className="page-title">{pageMeta("/en/plugins").h1}</h1>
      <p className="lead">
        Transparent directory of {plugins.length || "340+"} active Zotero plugins for Zotero 7–10, synced daily from GitHub releases.
        Every plugin is listed under identical public rules with no paid placements.
      </p>

      <p>
        <Link to="/en/plugin" className="btn"><DownloadIcon size={14} /> Install In-App Plugin Market</Link>{" "}
        <Link to="/plugins" className="btn btn-ghost">Interactive Filter (中文版)</Link>{" "}
        <Link to="/en/compat/zotero-11" className="btn btn-ghost">Zotero 11 Compatible</Link>{" "}
        <Link to="/en/compat/zotero-10" className="btn btn-ghost">Zotero 10 Compatible</Link>
      </p>

      <h2>Browse by Category</h2>
      <ul>
        {counts.map((c) => (
          <li key={c.key}>
            <Link to={`/categories/${c.key}`} className="inline-link">{c.label}</Link> — {c.count} plugins
          </li>
        ))}
      </ul>

      <h2>Most Starred Active Zotero Plugins</h2>
      {plugins.length > 0 ? <PluginPreviewTable plugins={plugins} limit={30} /> : <p className="empty">Loading plugin directory…</p>}

      <p className="data-note">
        Want to search and install these plugins directly inside Zotero without downloading <code>.xpi</code> files manually?
        Try the open-source <Link to="/en/plugin" className="inline-link">Zotero Plugin Market add-on</Link>.
      </p>
    </article>
  );
}

export function EnglishPluginMarketPage() {
  return (
    <article className="section prose" lang="en">
      <EnNav current="/en/plugin" />
      <p className="official-badge">Open-Source MIT Add-on · Zotero {OFFICIAL.minMajor}–{OFFICIAL.maxMajor}</p>
      <h1 className="page-title">{pageMeta("/en/plugin").h1}</h1>
      <p className="lead">
        Browse, search, filter by compatibility, install, and update 340+ active Zotero plugins directly inside Zotero {OFFICIAL.minMajor}–{OFFICIAL.maxMajor}.
        Current version v{OFFICIAL.version}, MIT-licensed, zero telemetry.
      </p>

      <p>
        <a className="btn" href={OFFICIAL.marketReleaseUrl} target="_blank" rel="noopener noreferrer">
          <DownloadIcon size={14} /> Download zotero-community.xpi (v{OFFICIAL.version})
        </a>{" "}
        <a className="btn btn-ghost" href={OFFICIAL.marketRepoUrl} target="_blank" rel="noopener noreferrer">
          <GithubIcon size={14} /> GitHub Repository
        </a>{" "}
        <Link to="/plugin" className="btn btn-ghost">中文安装指南</Link>
      </p>

      <h2>Install in Two Steps</h2>
      <ol className="steps">
        <li>
          Download the latest{" "}
          <a href={OFFICIAL.marketReleaseUrl} target="_blank" rel="noopener noreferrer" className="inline-link">
            <code>zotero-community.xpi</code>
          </a>{" "}
          (do not unzip it).
        </li>
        <li>
          Open Zotero → <strong>Tools → Plugins</strong> (or Add-ons) → click the gear icon → <strong>Install Add-on From File…</strong> → select <code>zotero-community.xpi</code>.
        </li>
      </ol>

      <h2>Why Use the In-App Plugin Market?</h2>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">Task</th>
              <th scope="col">Manual GitHub Download</th>
              <th scope="col">Zotero Plugin Market Add-on</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Finding Zotero 7–10 compatible builds</td>
              <td>Check each repository manifest manually</td>
              <td>Automatically filtered to your Zotero major version</td>
            </tr>
            <tr>
              <td>Checking installed &amp; updatable plugins</td>
              <td>Visit multiple GitHub Release pages</td>
              <td>Shows Installed / Updatable / Not Installed at a glance</td>
            </tr>
            <tr>
              <td>Package source verification</td>
              <td>Easy to click wrong fork or zip source archive</td>
              <td>Enforces strict <code>github.com/owner/repo/*.xpi</code> allowlist &amp; add-on ID match</td>
            </tr>
            <tr>
              <td>Privacy &amp; ranking fairness</td>
              <td>Varies by third-party lists</td>
              <td>Zero telemetry, MIT open source, zero sponsored placements</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Security &amp; Privacy Guarantees</h2>
      <ul>
        <li>Strict host allowlist: installs only <code>.xpi</code> files directly from each plugin author&apos;s own <code>github.com/owner/repo</code> release.</li>
        <li>Explicit confirmation dialog showing plugin name, version, source repository, and download URL before every install or update.</li>
        <li>Verifies the add-on ID inside the downloaded <code>.xpi</code> package against the public catalog before committing installation.</li>
        <li>Collects zero personal data, sends zero analytics, and never accesses your Zotero library.</li>
      </ul>
    </article>
  );
}

function EnglishCompatVersionPage({ major }: { major: 10 | 11 }) {
  const plugins = useListedPlugins();
  const list = compatList(plugins, major);
  const path = major === 11 ? "/en/compat/zotero-11" : "/en/compat/zotero-10";
  const zhPath = major === 11 ? "/compat/zotero-11" : "/compat/zotero-10";

  return (
    <article className="section prose" lang="en">
      <EnNav current={path} />
      <h1 className="page-title">{pageMeta(path).h1}</h1>
      <p className="lead">
        {list.length} active plugins explicitly declare compatibility with Zotero {major} in their public release manifests (<code>strict_min_version</code> / <code>strict_max_version</code>).
        Plugins without declared compatibility ranges are excluded rather than guessed.
      </p>

      <p>
        <Link to="/en/plugin" className="btn"><DownloadIcon size={14} /> Install via Plugin Market</Link>{" "}
        <Link to={zhPath} className="btn btn-ghost">查看中文完整列表</Link>
      </p>

      <h2>Verified Zotero {major} Compatible Plugins</h2>
      {list.length > 0 ? <PluginPreviewTable plugins={list} limit={50} /> : <p className="empty">Loading compatibility data…</p>}
    </article>
  );
}

export function EnglishCompatPage() {
  return <EnglishCompatVersionPage major={10} />;
}

export function EnglishCompat11Page() {
  return <EnglishCompatVersionPage major={11} />;
}
