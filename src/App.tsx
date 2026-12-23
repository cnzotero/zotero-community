import { Suspense, useEffect, useState, type ComponentType } from "react";
import { Link } from "./link.tsx";
import { GithubIcon } from "./icons.tsx";
import { lazyRoute } from "./lazy.ts";
import { setPrefetchLoader } from "./prefetch.ts";
import { loadDelisted, loadHistory, loadPluginData } from "./plugins/data.ts";
import { countEntry } from "./plugins/entry-count.ts";
import { ROUTES, routePath, useRoute, type Route } from "./router.ts";
import { formatCount, useVisitBeacon, useVisitStats } from "./visits.ts";
import { applyMeta } from "./seo/head.ts";
import { pageMeta } from "./seo/pages.ts";

// 路由组件按需加载:每个页面只下载自己用到的代码。
const Home = lazyRoute(() => import("./pages/Home.tsx").then((m) => m.Home));
const PluginsList = lazyRoute(() => import("./plugins/PluginsPage.tsx").then((m) => m.PluginsList));
const PluginDetail = lazyRoute(() => import("./plugins/PluginsPage.tsx").then((m) => m.PluginDetail));
const CategoryPage = lazyRoute(() => import("./plugins/CategoryPage.tsx").then((m) => m.CategoryPage));
const CompatPage = lazyRoute(() => import("./plugins/CompatPage.tsx").then((m) => m.CompatPage));
const TopicPage = lazyRoute(() => import("./plugins/TopicPage.tsx").then((m) => m.TopicPage));
const PacksIndex = lazyRoute(() => import("./plugins/PacksPage.tsx").then((m) => m.PacksIndex));
const PackDetail = lazyRoute(() => import("./plugins/PacksPage.tsx").then((m) => m.PackDetail));
const ChartsPage = lazyRoute(() => import("./plugins/ChartsPage.tsx").then((m) => m.ChartsPage));
const JournalsPage = lazyRoute(() => import("./journals/JournalsPage.tsx").then((m) => m.JournalsPage));
const Guides = lazyRoute(() => import("./guides/GuidesPages.tsx").then((m) => m.Guides));
const GuideArticle = lazyRoute(() => import("./guides/GuidesPages.tsx").then((m) => m.GuideArticle));
const Rules = lazyRoute(() => import("./pages/StaticPages.tsx").then((m) => m.Rules));
const About = lazyRoute(() => import("./pages/StaticPages.tsx").then((m) => m.About));
const OpenDataPage = lazyRoute(() => import("./pages/OpenDataPage.tsx").then((m) => m.OpenDataPage));
const StylesPage = lazyRoute(() => import("./pages/StylesPage.tsx").then((m) => m.StylesPage));
const StyleDetailPage = lazyRoute(() => import("./pages/StyleDetailPage.tsx").then((m) => m.StyleDetailPage));
const Submission = lazyRoute(() => import("./pages/StaticPages.tsx").then((m) => m.Submission));
const Forum = lazyRoute(() => import("./pages/StaticPages.tsx").then((m) => m.Forum));
const DelistedPage = lazyRoute(() => import("./pages/DelistedPage.tsx").then((m) => m.DelistedPage));
const OfficialPluginPage = lazyRoute(() => import("./official/OfficialPluginPage.tsx").then((m) => m.OfficialPluginPage));
const EnglishHomePage = lazyRoute(() => import("./pages/EnglishPages.tsx").then((m) => m.EnglishHomePage));
const EnglishPluginsPage = lazyRoute(() => import("./pages/EnglishPages.tsx").then((m) => m.EnglishPluginsPage));
const EnglishPluginMarketPage = lazyRoute(() => import("./pages/EnglishPages.tsx").then((m) => m.EnglishPluginMarketPage));
const EnglishCompatPage = lazyRoute(() => import("./pages/EnglishPages.tsx").then((m) => m.EnglishCompatPage));
const EnglishCompat11Page = lazyRoute(() => import("./pages/EnglishPages.tsx").then((m) => m.EnglishCompat11Page));

const SKINS = [
  { key: "indigo", label: "靛蓝", color: "#3451b2" },
  { key: "red", label: "洁净红", color: "#c9252f" },
] as const;

function SkinSwitch() {
  // 先按默认配色渲染(与静态页面一致),挂载后再读取已保存的选择
  const [skin, setSkin] = useState<string>("indigo");
  useEffect(() => {
    if (document.documentElement.dataset.skin === "red") setSkin("red");
  }, []);
  const pick = (k: string) => {
    setSkin(k);
    if (k === "indigo") delete document.documentElement.dataset.skin;
    else document.documentElement.dataset.skin = k;
    try { localStorage.setItem("skin", k); } catch { /* 隐私模式下忽略 */ }
  };
  return (
    <span className="skin-switch" role="group" aria-label="配色">
      <span>配色</span>
      {SKINS.map((s) => (
        <button key={s.key} className={skin === s.key ? "skin-dot on" : "skin-dot"} style={{ background: s.color }} title={s.label} aria-label={`切换为${s.label}`} aria-pressed={skin === s.key} onClick={() => pick(s.key)} />
      ))}
    </span>
  );
}

/** 页眉右上角的访问量。数字来自服务器的汇总,取不到就不显示(静态页面里也没有,接管后才出现)。 */
function VisitCount() {
  const stats = useVisitStats();
  if (!stats) return null;
  return (
    <span className="header-visits" title={`今日访问 ${formatCount(stats.today)} 次`}>
      累计访问 {formatCount(stats.total)} 次
    </span>
  );
}

function Header({ route }: { route: Route }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link to="/" className="brand">
          <picture className="brand-logo" aria-hidden>
            <source media="(prefers-color-scheme: dark)" srcSet="/brand/logo-mark-dark.png" />
            <img src="/brand/logo-mark-light.png" alt="" width="32" height="32" decoding="async" />
          </picture>
          <span>ZoteroCN 中文社区</span>
        </Link>
        <nav aria-label="主导航" className="nav">
          {ROUTES.filter((r) => !r.footer).map((r) => (
            <Link key={r.route} to={r.path} className={r.route === route || (route === "plugin" && r.route === "plugins") || (route === "guide" && r.route === "guides") ? "nav-link active" : "nav-link"}>
              {r.label}
            </Link>
          ))}
        </nav>
        <div className="header-right">
          <VisitCount />
          <a className="icon-btn header-gh" href="https://github.com/cnzotero/zotero-community" target="_blank" rel="noopener noreferrer" title="GitHub 仓库" aria-label="GitHub 仓库(新标签打开)">
            <GithubIcon size={17} />
          </a>
        </div>
      </div>
    </header>
  );
}


function NotFound() {
  useEffect(() => {
    document.title = "页面不存在｜Zotero 中文社区";
    document.querySelector('meta[name="description"]')?.setAttribute("content", "你访问的页面不存在,可以回到首页、插件广场或教程继续浏览。");
  }, []);
  return (
    <section className="section">
      <h1 className="page-title">页面不存在</h1>
      <p className="lead">你访问的地址没有对应的页面,可能是链接写错了,或者内容已经移动。</p>
      <p><Link to="/" className="btn">回到首页</Link> <Link to="/plugins" className="btn btn-ghost">插件广场</Link> <Link to="/guides" className="btn btn-ghost">教程</Link></p>
    </section>
  );
}

const VIEWS: Record<Route, ComponentType & { preload?: () => Promise<void> }> = {
  home: Home,
  guides: Guides,
  plugins: PluginsList,
  plugin: PluginDetail,
  styles: StylesPage,
  styleDetail: StyleDetailPage,
  forum: Forum,
  journals: JournalsPage,
  charts: ChartsPage,
  guide: GuideArticle,
  category: CategoryPage,
  compat: CompatPage,
  topic: TopicPage,
  packs: PacksIndex,
  pack: PackDetail,
  notfound: NotFound,
  submission: Submission,
  rules: Rules,
  openData: OpenDataPage,
  about: About,
  delisted: DelistedPage,
  official: OfficialPluginPage,
  enHome: EnglishHomePage,
  enPlugins: EnglishPluginsPage,
  enPlugin: EnglishPluginMarketPage,
  enCompat: EnglishCompatPage,
  enCompat11: EnglishCompat11Page,
};

const NEEDS_PLUGIN_DATA = new Set<Route>(["plugins", "plugin", "category", "compat", "topic", "pack", "charts", "enHome", "enPlugins", "enCompat", "enCompat11"]);

/** 预先加载某个页面需要的代码与数据(浏览器接管静态页面前调用,避免出现「加载中」)。 */
export function preloadRoute(route: Route): Promise<unknown> {
  return Promise.all([
    VIEWS[route].preload?.(),
    NEEDS_PLUGIN_DATA.has(route) ? loadPluginData() : null,
    route === "charts" ? loadHistory() : null,
    route === "delisted" || route === "rules" ? loadDelisted() : null,
  ]);
}

// 链接悬停、手指按下与空闲预取都走这一个入口(见 src/prefetch.ts)
setPrefetchLoader((r) => preloadRoute(r as Route));

/** 预渲染用:一次加载全部页面组件。 */
export const preloadAllRoutes = (): Promise<unknown> => Promise.all(Object.values(VIEWS).map((v) => v.preload?.()));

export function App() {
  const route = useRoute();
  useVisitBeacon();
  useEffect(() => {
    countEntry("page-view");
  }, [route]);
  useEffect(() => {
    if (route === "plugin" || route === "guide" || route === "styleDetail" || route === "category" || route === "compat" || route === "topic" || route === "pack" || route === "notfound") return; // 详情类页面自己设置标题
    applyMeta(pageMeta(routePath(route) ?? "/"));
  }, [route]);
  const View = VIEWS[route];
  return (
    <>
      <Header route={route} />
      <main className="container">
        <Suspense fallback={<p className="empty" role="status">正在加载…</p>}>
          <View />
        </Suspense>
      </main>
      <footer className="footer">
        <div className="container">
          <nav aria-label="页脚导航" className="footer-nav">
            {ROUTES.filter((r) => r.footer).map((r) => <Link key={r.route} to={r.path}>{r.label}</Link>)}
            <Link to="/plugin">插件市场</Link>
            <Link to="/en">English</Link>
            <a href="https://github.com/cnzotero/zotero-plugin-market" target="_blank" rel="noopener noreferrer">Plugin Market</a>
            <a href="https://github.com/cnzotero/zotero-community" target="_blank" rel="noopener noreferrer">GitHub</a>
          </nav>
          ZoteroCN 中文社区 · 社区自发运营 · 本站与 Zotero 官方无隶属关系
          <SkinSwitch />
        </div>
      </footer>
    </>
  );
}
