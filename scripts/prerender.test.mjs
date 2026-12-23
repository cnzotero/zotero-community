import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  assertExternalLinks, bestDownload, build, computeLedger, esc, ld, loadArticleSources, loadArticles, pluginPrint, robotsTxt, sitemapXml, ssrModule, updateLedger,
} from "./prerender.mjs";
import { CATEGORIES } from "../src/plugins/lib.ts";
import { STATIC_PAGES } from "../src/seo/pages.ts";
import { categoryAnchor, groupArticles, guideCategoryLabel, sameCategory } from "../src/guides/categories.ts";
import { STYLE_LINKS, STYLE_SOURCE_LIST } from "../src/content/styles.ts";

const TEMPLATE = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8" /><meta name="description" content="旧描述" /><meta property="og:title" content="旧" /><title>旧标题</title></head><body><div id="root"></div><script type="module" src="/x.js"></script></body></html>`;
const PLUGINS = [
  { id: "a/evil", name: 'Evil <script>alert(1)</script> & "q"', summary: "简介 </script><img src=x onerror=1>", category: "reading", author: "a", homepage: "https://github.com/a/evil", stars: 1200, updated: "2026-11-01", zotero: { declared: true, majors: [7, 8, 9, 10] }, latest: { version: "1.0", date: "2026-11-01", releaseUrl: "https://github.com/a/evil/releases/tag/v1" }, downloads: [{ t: 10, v: "1.0", u: "https://github.com/a/evil/releases/download/v1/e.xpi", min: "7", max: "10" }] },
  { id: "b/plain", name: "Plain", summary: "普通插件", category: "ai", author: "b", homepage: "https://github.com/b/plain", stars: 3, updated: "", zotero: { declared: false, majors: [] } },
  { id: "c/read", name: "Reader Two", summary: "第二个阅读插件", category: "reading", author: "c", homepage: "https://github.com/c/read", stars: 50, updated: "2026-10-01", zotero: { declared: true, majors: [7] } },
];
const GUIDES_DIR = new URL("../src/content/guides", import.meta.url).pathname;
const ARTICLES = loadArticles(GUIDES_DIR);
const noGit = () => null;

function tmp() {
  const dir = mkdtempSync(join(tmpdir(), "prerender-"));
  writeFileSync(join(dir, "index.html"), TEMPLATE);
  return dir;
}

async function run(plugins = PLUGINS, articles = []) {
  const dir = tmp();
  const entries = await build(dir, plugins, "2026-11-10", articles, { dateOf: noGit });
  return { dir, entries };
}

const read = (dir, path) => readFileSync(path === "/" ? join(dir, "index.html") : join(dir, path, "index.html"), "utf8");
const jsonLd = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const h1s = (html) => [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => m[1].replace(/<!-- -->/g, "").replace(/<[^>]+>/g, ""));

test("转义:特殊字符不会破坏 HTML,也不会逃出 JSON-LD 的 script", async () => {
  assert.equal(esc('<a href="x">&'), "&lt;a href=&quot;x&quot;&gt;&amp;");
  assert.ok(!ld({ a: "</script><script>alert(1)" }).slice(10, -9).includes("</script>"));
  const { dir } = await run();
  const html = read(dir, "/plugins/a/evil");
  assert.ok(!html.includes("<script>alert(1)"));
  assert.ok(!/<img src=x onerror/.test(html));
  assert.match(html, /Evil &lt;script&gt;/);
  assert.ok(jsonLd(html).some((j) => j["@type"] === "SoftwareApplication" && j.name.includes("Evil")));
});

test("每页都有唯一的标题、描述、规范链接,且旧标签被替换而不是重复", async () => {
  const { dir, entries } = await run();
  const titles = new Set();
  for (const e of entries) {
    const file = e.path === "/" ? join(dir, "index.html") : join(dir, e.path, "index.html");
    assert.ok(existsSync(file), e.path);
    const html = readFileSync(file, "utf8");
    assert.equal((html.match(/<title>/g) ?? []).length, 1, `${e.path} title 数量`);
    assert.equal((html.match(/name="description"/g) ?? []).length, 1);
    assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1);
    assert.ok(!html.includes("旧标题") && !html.includes("旧描述"));
    assert.match(html, new RegExp(`rel="canonical" href="https://zoterocn.org${e.path === "/" ? "/" : e.path}"`));
    titles.add(html.match(/<title>([^<]*)<\/title>/)[1]);
  }
  assert.equal(titles.size, entries.length, "标题必须各不相同");
});

test("静态页面就是真正渲染的完整页面:页头导航、页脚、唯一且与页面一致的 h1,脚本标签保留", async () => {
  const { dir } = await run(PLUGINS, ARTICLES);
  const pages = [...STATIC_PAGES.map((m) => [m.path, m.h1]), ["/plugins/a/evil", PLUGINS[0].name], ["/categories/reading", "Zotero 阅读插件"], ["/compat/zotero-7", "Zotero 7 兼容的插件"], [`/guides/${ARTICLES[0].slug}`, ARTICLES[0].title]];
  for (const [path, h1] of pages) {
    const html = read(dir, path);
    assert.match(html, new RegExp(`<div id="root" data-ssr="${path.replace(/\//g, "\\/")}" data-now="2026-11-10"><header class="topbar">`), path);
    assert.match(html, /<nav aria-label="主导航"[\s\S]*href="\/guides"[\s\S]*href="\/plugins"/, `${path} 页头导航`);
    assert.match(html, /<nav aria-label="页脚导航"[\s\S]*href="\/rules"[\s\S]*href="\/about"/, `${path} 页脚链接`);
    assert.deepEqual(h1s(html), [h1.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")], `${path} 的 h1`);
    assert.match(html, /<script type="module" src="\/x\.js">/);
  }
  // 栏目页正文是完整内容,不是一句话
  assert.match(read(dir, "/rules"), /<h2>8\. 免责声明<\/h2>/);
  // 数据来源一节说明目录数据以 JSON 公开(不是页面,不进 sitemap)
  assert.match(read(dir, "/rules"), /目录数据也以 JSON 公开:<a href="\/data\/catalog\.json" target="_blank" rel="noopener noreferrer"[^>]*>\/data\/catalog\.json<\/a>,欢迎自由引用,请注明来源/);
  assert.match(read(dir, "/about"), /<h2>参与和反馈<\/h2>/);
  // 期刊查询不在构建时请求数据:只输出搜索框外壳与说明文字
  const journals = read(dir, "/journals");
  assert.match(journals, /aria-label="搜索期刊"/);
  assert.match(journals, /输入至少 2 个字符开始查询/);
});

test("内链:插件广场链接全部插件,首页链接全部分类,详情页有分类、相关插件与三级面包屑", async () => {
  const { dir } = await run();
  const list = read(dir, "/plugins");
  for (const p of PLUGINS) assert.ok(list.includes(`href="/plugins/${p.id}"`), p.id);
  const home = read(dir, "/");
  for (const c of CATEGORIES) assert.ok(home.includes(`href="/categories/${c.key}"`), c.key);
  const detail = read(dir, "/plugins/a/evil");
  assert.match(detail, /<nav aria-label="面包屑" class="crumbs"><a href="\/">首页<\/a>[\s\S]*?<a href="\/categories\/reading">[\s\S]*?<span aria-current="page">Evil &lt;script&gt;/);
  assert.match(detail, /<h2>相关插件<\/h2>[\s\S]*href="\/plugins\/c\/read"/); // 同分类的相关插件
  assert.ok(!detail.includes('href="/plugins/b/plain"')); // 别的分类不算相关
  const bc = jsonLd(detail).find((j) => j["@type"] === "BreadcrumbList");
  assert.deepEqual(bc.itemListElement.map((x) => x.item), ["https://zoterocn.org/", "https://zoterocn.org/categories/reading", "https://zoterocn.org/plugins/a/evil"]);
});

test("sitemap 与 robots", async () => {
  const { dir, entries } = await run();
  const sm = readFileSync(join(dir, "sitemap.xml"), "utf8");
  assert.equal((sm.match(/<loc>/g) ?? []).length, entries.length);
  assert.match(sm, /<loc>https:\/\/zoterocn\.org\/plugins\/a\/evil<\/loc><lastmod>2026-11-01<\/lastmod>/);
  assert.match(sm, /<loc>https:\/\/zoterocn\.org\/plugins\/b\/plain<\/loc><lastmod>2026-11-10<\/lastmod>/); // 没有更新日期就用今天
  assert.equal(sitemapXml([{ path: "/x&y" }]).includes("/x&amp;y"), true);
  assert.match(readFileSync(join(dir, "robots.txt"), "utf8"), /Disallow: \/api\/[\s\S]*Sitemap: https:\/\/zoterocn\.org\/sitemap\.xml/);
  assert.match(robotsTxt(), /User-agent: \*/);
});

test("不收录页面带 noindex、不进 sitemap 与 llms.txt;正式栏目页(含投稿建议与问答讨论)照常收录", async () => {
  const { dir, entries } = await run();
  const sm = readFileSync(join(dir, "sitemap.xml"), "utf8");
  const llms = readFileSync(join(dir, "llms.txt"), "utf8");
  for (const path of ["/delisted"]) {
    assert.match(read(dir, path), /<meta name="robots" content="noindex,follow" \/>/, path);
    assert.ok(!entries.some((e) => e.path === path));
    assert.ok(!sm.includes(`zoterocn.org${path}<`));
    assert.ok(!llms.includes(`zoterocn.org${path})`));
  }
  for (const path of ["/", "/plugins", "/rules", "/about", "/styles", "/guides", "/journals", "/submission", "/forum"]) {
    assert.match(read(dir, path), /<meta name="robots" content="index,follow/, path);
    assert.ok(entries.some((e) => e.path === path), path);
  }
});

test("同名不同作者的插件:标题加作者区分,页面标题不重复", async () => {
  const mk = (id) => ({ id, name: "Same Name", summary: "s", category: "ai", author: "x", homepage: "https://github.com/" + id, stars: 1, updated: "2026-11-01", zotero: { declared: false, majors: [] } });
  const { dir } = await run([mk("alice/same"), mk("bob/same"), { ...mk("carol/other"), name: "Other" }]);
  const t = (p) => readFileSync(join(dir, "plugins", p, "index.html"), "utf8").match(/<title>([^<]*)<\/title>/)[1];
  assert.match(t("alice/same"), /^Same Name\(alice\/same\)｜/);
  assert.match(t("bob/same"), /^Same Name\(bob\/same\)｜/);
  assert.ok(!t("carol/other").includes("(")); // 不重名的不加
  // 同一作者的两个同名插件也能区分
  const r2 = await run([mk("alice/one"), mk("alice/two")]);
  const t2 = (p) => readFileSync(join(r2.dir, "plugins", p, "index.html"), "utf8").match(/<title>([^<]*)<\/title>/)[1];
  assert.notEqual(t2("alice/one"), t2("alice/two"));
});

test("结构化数据:都能解析;插件不标成浏览器应用、不写价格;没有安装包的不写下载地址", async () => {
  const { dir, entries } = await run(PLUGINS, ARTICLES);
  for (const e of entries) for (const j of jsonLd(read(dir, e.path))) assert.equal(typeof j["@type"], "string", e.path);
  const app = jsonLd(read(dir, "/plugins/a/evil")).find((j) => j["@type"] === "SoftwareApplication");
  assert.notEqual(app.applicationCategory, "BrowserApplication");
  assert.ok(!("offers" in app));
  assert.ok(!read(dir, "/plugins/b/plain").includes("downloadUrl"));
});

test("教程文章:全文进入静态页面、带作者与日期的 TechArticle、显示发布与更新日期、进入 sitemap", async () => {
  const { dir, entries } = await run([], ARTICLES);
  for (const a of ARTICLES) {
    const path = `/guides/${a.slug}`;
    assert.ok(entries.some((e) => e.path === path));
    const html = read(dir, path);
    assert.match(html, /<h2 id="sec-1" class="toc-anchor">[^<]+<a class="guide-permalink"[^>]+href="#sec-1">#<\/a><\/h2>/);
    assert.match(html, new RegExp(`发布于 <time dateTime="${a.published}">`));
    assert.match(html, new RegExp(`更新于 <time dateTime="${a.updated}">`));
    const art = jsonLd(html).find((j) => j["@type"] === "TechArticle");
    assert.deepEqual(art.author, { "@type": "Organization", name: "ZoteroCN 中文社区", url: "https://zoterocn.org/" });
    assert.equal(art.datePublished, a.published);
    assert.equal(art.dateModified, a.updated);
    for (const m of html.matchAll(/<a\b[^>]*href="https?:\/\/[^"]*"[^>]*>/g)) assert.match(m[0], /rel="noopener noreferrer"/);
  }
  // /guides 列表页里带有文章链接,方便爬虫发现
  for (const a of ARTICLES) assert.match(read(dir, "/guides"), new RegExp(`href="/guides/${a.slug}"`));
});

test("教程分类:总览页按固定顺序分组并有锚点导航,文章页标出分类并列出同分类的其他教程", async () => {
  const { dir } = await run([], ARTICLES);
  const groups = groupArticles(ARTICLES);
  assert.ok(groups.length >= 5 && groups.every((g) => g.key !== "other"), "每篇教程都应有分类");
  const index = read(dir, "/guides");
  // 分组小节按固定分类顺序出现,导航里的锚点与小节 id 一一对应
  const ids = [...index.matchAll(/<section[^>]*id="(cat-[a-z]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids, groups.map((g) => categoryAnchor(g.key)));
  const nav = /<nav[^>]*aria-label="教程分类"[^>]*>([\s\S]*?)<\/nav>/.exec(index)[1];
  assert.deepEqual([...nav.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]), ids);
  for (const g of groups) {
    const sec = new RegExp(`id="${categoryAnchor(g.key)}"[\\s\\S]*?</section>`).exec(index)[0];
    assert.deepEqual([...sec.matchAll(/href="\/guides\/([a-z0-9-]+)"/g)].map((m) => m[1]), g.articles.map((a) => a.slug), `${g.key} 组内顺序`);
  }
  for (const a of ARTICLES) {
    const html = read(dir, `/guides/${a.slug}`);
    const art = jsonLd(html).find((j) => j["@type"] === "TechArticle");
    assert.equal(art.articleSection, guideCategoryLabel(a.category));
    const sections = art.hasPart.map(x => x.url.split("#")[1]);
    assert.deepEqual(sections, [...html.matchAll(/<h2 id="(sec-\d+)"/g)].map(m => m[1]));
    for (const id of sections) assert.ok(html.includes('href="#' + id + '"'));
    const others = sameCategory(ARTICLES, a).filter((x) => x.slug !== a.slug);
    if (others.length === 0) { assert.ok(!html.includes("同分类的其他教程")); continue; }
    const rel = /同分类的其他教程<\/h2>([\s\S]*?)<\/section>/.exec(html)[1];
    assert.deepEqual([...rel.matchAll(/href="\/guides\/([a-z0-9-]+)"/g)].map((m) => m[1]), others.map((x) => x.slug), a.slug);
  }
  // 首页「教程」区块:每个分类都有入口,每类一到两篇,另有「全部教程」
  const home = read(dir, "/");
  for (const g of groups) assert.match(home, new RegExp(`href="/guides#${categoryAnchor(g.key)}"`));
  assert.match(home, /href="\/guides"[^>]*>全部教程/);
});

test("真实教程目录能被预渲染读取", () => {
  assert.ok(ARTICLES.length >= 5);
  assert.deepEqual(ARTICLES.map((a) => a.order), ARTICLES.map((a) => a.order).sort((a, b) => a - b));
  for (const a of ARTICLES) assert.ok(a.published && a.updated && a.published <= a.updated, a.slug);
});

test("预渲染页面里所有外链都新标签打开;下载链接和「最新版本」指向同一个兼容包,不会拿旧包充数", async () => {
  const p = {
    id: "w/tr", name: "Tr", summary: "s", category: "reading", author: "w", homepage: "https://github.com/w/tr", stars: 5, updated: "2026-10-03",
    zotero: { declared: true, majors: [7, 8, 9, 10] },
    latest: { version: "2.4.8", date: "2026-10-03", releaseUrl: "https://github.com/w/tr/releases/tag/v2.4.8" },
    downloads: [
      { t: 7, v: "2.3.16", u: "https://github.com/w/tr/releases/download/v2.3.16/t.xpi", min: "6.9.9", max: "8.0.*" },
      { t: 10, v: "2.4.8", u: "https://github.com/w/tr/releases/download/v2.4.8/t.xpi", min: "7.9.9", max: "10.9.9" },
    ],
  };
  assert.equal(bestDownload(p).v, "2.4.8");
  assert.equal(bestDownload(p).major, 10);
  assert.equal(bestDownload({ ...p, downloads: [] }), null);
  const { dir, entries } = await run([p], ARTICLES);
  for (const e of entries) {
    for (const m of read(dir, e.path).matchAll(/<a\b[^>]*href="https?:\/\/[^"]*"[^>]*>/g)) {
      assert.match(m[0], /target="_blank"/, `${e.path}: ${m[0]}`);
      assert.match(m[0], /rel="noopener noreferrer(?:\s+[^"]*)?"/, `${e.path}: ${m[0]}`);
    }
  }
  const html = read(dir, "/plugins/w/tr");
  assert.match(html, /<dt>最新版本<\/dt><dd>v2\.4\.8<\/dd>/); // 事实表里的最新版本
  assert.match(html, /<dt>发布日期<\/dt><dd[^>]*>2026-10-03/);
  assert.match(html, /releases\/download\/v2\.4\.8\/t\.xpi/); // 下载链接是同一个版本
  assert.ok(!html.includes("v2.3.16"));
  assert.match(html, /"downloadUrl":"https:\/\/github\.com\/w\/tr\/releases\/download\/v2\.4\.8/);
});

test("构建期保险:漏掉新标签属性的外链会让构建失败", () => {
  assert.doesNotThrow(() => assertExternalLinks('<a href="https://a.com" target="_blank" rel="noopener noreferrer">x</a><a href="/plugins">内链</a>', "t"));
  assert.throws(() => assertExternalLinks('<a href="https://github.com/x">x</a>', "t"), /target=_blank/);
  assert.throws(() => assertExternalLinks('<a href="https://a.com" target="_blank">x</a>', "t"), /noopener/);
});

test("分类落地页:每个有插件的分类一页、进 sitemap;404 页面禁止收录且不进 sitemap", async () => {
  const { dir, entries } = await run();
  assert.ok(entries.some((e) => e.path === "/categories/reading"));
  assert.ok(entries.some((e) => e.path === "/categories/ai"));
  assert.ok(!entries.some((e) => e.path === "/categories/notes")); // 没有插件的分类不生成空页
  const html = read(dir, "/categories/reading");
  assert.match(html, /<h1 class="page-title">Zotero 阅读插件<\/h1>/);
  // 标题里的数量来自数据;只有 2 款不叫「大全」;结构化数据的名称与 h1 一致
  assert.match(html, /<title>Zotero 阅读插件\(2 款\):用途、适配版本与下载<\/title>/);
  const coll = jsonLd(html).find((j) => j["@type"] === "CollectionPage");
  assert.equal(coll.name, "Zotero 阅读插件");
  assert.equal(coll.mainEntity.numberOfItems, 2);
  assert.equal(jsonLd(html).find((j) => j["@type"] === "BreadcrumbList").itemListElement[2].name, "Zotero 阅读插件");
  assert.match(html, /href="\/plugins\/a\/evil"/);
  assert.match(html, /href="\/plugins\/c\/read"/);
  assert.ok(!html.includes("b/plain")); // 别的分类的插件不会混进来
  assert.match(html, /"@type":"CollectionPage"/);
  assert.match(html, /"@type":"ItemList"/);
  const nf = readFileSync(join(dir, "404.html"), "utf8");
  assert.match(nf, /noindex/);
  assert.match(nf, /页面不存在/);
  assert.ok(!readFileSync(join(dir, "sitemap.xml"), "utf8").includes("/404"));
});

test("版本兼容页:只为有插件声明的大版本生成,成员即声明支持的插件,进 sitemap、llms.txt,首页、插件广场与详情页都能链到", async () => {
  const { dir, entries } = await run();
  const sm = readFileSync(join(dir, "sitemap.xml"), "utf8");
  const llms = readFileSync(join(dir, "llms.txt"), "utf8");
  // a/evil 声明 7–10,c/read 只声明 7,b/plain 未声明:7 有两款,8–10 各一款,其它版本不生成
  const expect = { 7: ["a/evil", "c/read"], 8: ["a/evil"], 9: ["a/evil"], 10: ["a/evil"] };
  for (const [major, ids] of Object.entries(expect)) {
    const path = `/compat/zotero-${major}`;
    assert.ok(entries.some((e) => e.path === path), path);
    assert.ok(sm.includes(`<loc>https://zoterocn.org${path}</loc>`), path);
    assert.ok(llms.includes(`(https://zoterocn.org${path})`), path);
    const html = read(dir, path);
    assert.match(html, new RegExp(`<title>Zotero ${major} 兼容的插件\\(${ids.length} 款\\):适配范围与下载</title>`));
    assert.deepEqual(h1s(html), [`Zotero ${major} 兼容的插件`]);
    assert.match(html, /以各插件在公开发布说明中声明的适配范围为准,未声明的不计入。/);
    for (const id of ids) assert.ok(html.includes(`href="/plugins/${id}"`), `${path} 缺 ${id}`);
    assert.ok(!html.includes('href="/plugins/b/plain"'), "未声明的插件不计入");
    const list = jsonLd(html).find((j) => j["@type"] === "CollectionPage").mainEntity;
    assert.equal(list.numberOfItems, ids.length);
    assert.deepEqual(list.itemListElement.map((x) => x.url.replace("https://zoterocn.org/plugins/", "")), ids);
    const bc = jsonLd(html).find((j) => j["@type"] === "BreadcrumbList");
    assert.deepEqual(bc.itemListElement.map((x) => x.name), ["首页", `Zotero ${major} 兼容的插件`]);
    assert.match(html, /<nav aria-label="面包屑" class="crumbs"><a href="\/">首页<\/a>[\s\S]*?<span aria-current="page">Zotero \d+ 兼容的插件<\/span>/);
  }
  // 没有插件声明的版本不生成空页
  assert.ok(!entries.some((e) => e.path.startsWith("/compat/") && !(e.path.replace("/compat/zotero-", "") in expect)));
  assert.ok(!existsSync(join(dir, "compat/zotero-6/index.html")));
  // 内链:首页、插件广场链到每个版本页;详情页只链该插件声明过的版本
  for (const major of Object.keys(expect)) {
    assert.ok(read(dir, "/").includes(`href="/compat/zotero-${major}"`), `首页缺 ${major}`);
    assert.ok(read(dir, "/plugins").includes(`href="/compat/zotero-${major}"`), `插件广场缺 ${major}`);
    assert.ok(read(dir, "/plugins/a/evil").includes(`href="/compat/zotero-${major}"`));
  }
  const reader = read(dir, "/plugins/c/read");
  assert.ok(reader.includes('href="/compat/zotero-7"'));
  assert.ok(!/href="\/compat\/zotero-(8|9|10)"/.test(reader.replace(/<footer[\s\S]*$/, "")));
  assert.ok(!read(dir, "/plugins/b/plain").includes('href="/compat/'));
});

test("功能专题页:只为在架插件不少于 3 款的专题生成,成员按规则收录,进 sitemap、llms.txt,首页与插件广场链到", async () => {
  const mk = (id, name, summary, stars) => ({ ...PLUGINS[1], id, name, summary, stars, category: "utility" });
  const plugins = [
    mk("p/one", "One", "划词翻译", 30), mk("p/two", "Two", "Full PDF translation", 900), mk("p/three", "Three", "支持双语对照", 5),
    mk("q/ocr1", "Scan A", "OCR 识别扫描件", 1), mk("q/ocr2", "Scan B", "OCR", 1),
    mk("r/none", "Plain", "普通插件", 1),
  ];
  const { dir, entries } = await run(plugins);
  const sm = readFileSync(join(dir, "sitemap.xml"), "utf8");
  const llms = readFileSync(join(dir, "llms.txt"), "utf8");
  assert.ok(read(dir, "/plugins").includes('href="/guides/install-plugins"'));
  assert.ok(read(dir, "/plugin").includes('href="/plugins"'));
  const detail = read(dir, "/plugins/p/one");
  assert.ok(detail.includes('href="/guides/install-plugins"'));
  assert.ok(detail.includes('href="/guides/zotero-translate-plugins-bilingual-setup"'));
  assert.ok(detail.includes('href="/guides/zotero-translate-plugin-export-annotations"'));
  assert.ok(!read(dir, "/plugins/r/none").includes('href="/guides/zotero-translate-plugin-export-annotations"'));
  const path = "/topics/translate";
  assert.ok(entries.some((e) => e.path === path));
  assert.ok(sm.includes(`<loc>https://zoterocn.org${path}</loc>`));
  assert.ok(llms.includes(`(https://zoterocn.org${path})`) && llms.includes("## 按功能找插件"));
  const html = read(dir, path);
  assert.match(html, /<title>Zotero 翻译插件大全\(3 款\):用途、适配版本与下载<\/title>/);
  assert.deepEqual(h1s(html), ["Zotero 翻译插件"]);
  assert.match(html, /收录规则：插件名称或简介中出现「翻译」/);
  const list = jsonLd(html).find((j) => j["@type"] === "CollectionPage").mainEntity;
  assert.deepEqual(list.itemListElement.map((x) => x.url.replace("https://zoterocn.org/plugins/", "")), ["p/two", "p/one", "p/three"], "按星标排序");
  assert.ok(!html.includes('href="/plugins/r/none"') && !html.includes('href="/plugins/q/ocr1"'), "不符合规则的不混进来");
  const bc = jsonLd(html).find((j) => j["@type"] === "BreadcrumbList");
  assert.deepEqual(bc.itemListElement.map((x) => x.name), ["首页", "插件广场", "Zotero 翻译插件"]);
  // 只有 2 款的专题不生成空壳页
  assert.ok(!entries.some((e) => e.path === "/topics/ocr"));
  assert.ok(!existsSync(join(dir, "topics/ocr/index.html")));
  // 内链
  assert.ok(read(dir, "/").includes(`href="${path}"`), "首页缺专题入口");
  assert.ok(read(dir, "/plugins").includes(`href="${path}"`), "插件广场缺专题入口");
});

test("引用样式页:正文完整、每段注明来源、外链都新标签打开并带 noopener,结构化数据只引用页面上出现的来源", async () => {
  const { dir } = await run();
  const html = read(dir, "/styles");
  assert.deepEqual(h1s(html), ["Zotero 引用样式"]);
  for (const h of ["1. 引用样式是什么", "2. 在 Zotero 里添加样式", "3. 在 Word 和 LibreOffice 里选择样式", "4. 中文样式(GB/T 7714 等)", "5. 中文引用样式一览", "6. 样式不对怎么办,投稿前核对什么"]) assert.ok(html.includes(`<h2>${h}</h2>`), h);
  assert.ok(!html.includes("正在整理中"), "占位文案已移除");
  assert.match(html, /投稿前以目标期刊的最新要求为准/);
  assert.match(html, /核对日期:2026-11-10/); // 构建日期
  assert.equal((html.match(/<p class="source-line">来源:/g) ?? []).length, 6, "每段末尾都有来源");
  const main = /<main class="container">([\s\S]*)<\/main>/.exec(html)[1];
  const ext = [...main.matchAll(/<a\b[^>]*href="(https?:\/\/[^"]*)"[^>]*>/g)];
  assert.ok(ext.length >= STYLE_SOURCE_LIST.length);
  for (const m of ext) {
    assert.match(m[0], /target="_blank"/, m[0]);
    assert.match(m[0], /rel="noopener noreferrer"/, m[0]);
  }
  const hrefs = new Set(ext.map((m) => m[1]));
  for (const s of STYLE_SOURCE_LIST) assert.ok(hrefs.has(s.url), `来源未出现在页面上:${s.url}`);
  for (const u of Object.values(STYLE_LINKS)) assert.ok(hrefs.has(u), u);
  // 不托管、不直链任何样式文件
  assert.ok(![...hrefs].some((u) => /\.csl($|\?)/.test(u)));
  const art = jsonLd(html).find((j) => j["@type"] === "TechArticle");
  assert.equal(art.headline, "Zotero 引用样式");
  for (const c of art.citation) assert.ok(hrefs.has(c), `结构化数据引用了页面上没有的来源:${c}`);
  assert.deepEqual(jsonLd(html).find((j) => j["@type"] === "BreadcrumbList").itemListElement.map((x) => x.name), ["首页", "Zotero 引用样式"]);
});

test("llms.txt:站点介绍、主要栏目、全部分类与教程,链接都指向可收录页面,不逐个列插件", async () => {
  const { dir, entries } = await run(PLUGINS, ARTICLES);
  const llms = readFileSync(join(dir, "llms.txt"), "utf8");
  assert.match(llms, /^# ZoteroCN 中文社区\n\n> /);
  const links = [...llms.matchAll(/\]\((https:\/\/zoterocn\.org[^)]*)\)/g)].map((m) => m[1].replace("https://zoterocn.org", "") || "/");
  const listed = new Set(entries.map((e) => e.path));
  for (const l of links) assert.ok(listed.has(l), `llms.txt 链接到了不可收录的页面:${l}`);
  for (const a of ARTICLES) assert.ok(links.includes(`/guides/${a.slug}`));
  assert.ok(links.includes("/categories/reading") && links.includes("/categories/ai"));
  assert.ok(!links.some((l) => l.startsWith("/plugins/") && l !== "/plugins/charts"));
});

// ---------- 内容指纹台账 ----------

test("台账:指纹不变沿用旧日期,变了才写当天;新页面用首次日期;已删除的页面移除", () => {
  const old = { "/a": { hash: "h1", lastmod: "2026-01-01" }, "/b": { hash: "h2", lastmod: "2026-02-02" }, "/gone": { hash: "x", lastmod: "2025-01-01" } };
  const prints = new Map([["/a", { hash: "h1", initial: "2020-01-01" }], ["/b", { hash: "h2-new", initial: null }], ["/c", { hash: "h3", initial: "2026-03-03" }], ["/d", { hash: "h4", initial: null }]]);
  assert.deepEqual(updateLedger(old, prints, "2026-11-10"), {
    "/a": { hash: "h1", lastmod: "2026-01-01" },
    "/b": { hash: "h2-new", lastmod: "2026-11-10" },
    "/c": { hash: "h3", lastmod: "2026-03-03" },
    "/d": { hash: "h4", lastmod: "2026-11-10" },
  });
});

test("插件页指纹只看有意义的内容:星标、下载、发布节奏变化不改日期,版本变化才改", () => {
  const p = PLUGINS[0];
  assert.equal(pluginPrint({ ...p, stars: 99999, dl: { total: 5, at: "2026-11-10" }, cadence: { r12: 3, monthly: [], medianDays: 1, last: "x" }, issues: 7 }), pluginPrint(p));
  assert.notEqual(pluginPrint({ ...p, latest: { ...p.latest, version: "1.1" } }), pluginPrint(p));
  assert.notEqual(pluginPrint({ ...p, summary: "新简介" }), pluginPrint(p));
});

test("连续两次构建台账与 sitemap 零变化;只改一篇教程时只有那一页日期变", async () => {
  const { prepare } = await ssrModule();
  const sources = loadArticleSources(GUIDES_DIR);
  const day1 = await computeLedger({ plugins: PLUGINS, articleSources: sources, today: "2026-11-10", prepare, old: {}, dateOf: noGit });
  // 第二天数据只有星标变化:台账不变
  const busier = PLUGINS.map((p) => ({ ...p, stars: p.stars + 100, dl: { total: 9, at: "2026-11-11" } }));
  const day2 = await computeLedger({ plugins: busier, articleSources: sources, today: "2026-11-11", prepare, old: day1.ledger, dateOf: noGit });
  assert.deepEqual(day2.ledger, day1.ledger);
  // 改一篇教程:只有那一页日期变
  const edited = sources.map((s, i) => (i === 1 ? { ...s, raw: s.raw + "\n补充一段。\n" } : s));
  const day3 = await computeLedger({ plugins: busier, articleSources: edited, today: "2026-11-12", prepare, old: day2.ledger, dateOf: noGit });
  const changed = Object.keys(day3.ledger).filter((k) => day3.ledger[k].lastmod !== day2.ledger[k].lastmod);
  assert.deepEqual(changed, [`/guides/${sources[1].article.slug}`]);
  assert.equal(day3.ledger[changed[0]].lastmod, "2026-11-12");
  // 分类成员变化只影响该分类页(以及列出全部插件的栏目页)
  const moved = busier.map((p) => (p.id === "c/read" ? { ...p, category: "ai" } : p));
  const day4 = await computeLedger({ plugins: moved, articleSources: edited, today: "2026-11-13", prepare, old: day3.ledger, dateOf: noGit });
  const changed4 = Object.keys(day4.ledger).filter((k) => day4.ledger[k].lastmod !== day3.ledger[k].lastmod);
  assert.ok(changed4.includes("/categories/ai") && changed4.includes("/categories/reading") && changed4.includes("/plugins/c/read"));
  assert.ok(!changed4.some((k) => k.startsWith("/guides") || k === "/rules" || k === "/about" || k === "/plugins/a/evil"));
});

test("构建写出的台账再构建一次不变,sitemap 也不变", async () => {
  const dir = tmp();
  const ledgerFile = join(dir, "lastmod.json");
  await build(dir, PLUGINS, "2026-11-10", ARTICLES, { dateOf: noGit, ledgerFile });
  const l1 = readFileSync(ledgerFile, "utf8");
  const s1 = readFileSync(join(dir, "sitemap.xml"), "utf8");
  writeFileSync(join(dir, "index.html"), TEMPLATE);
  await build(dir, PLUGINS.map((p) => ({ ...p, stars: p.stars + 1 })), "2026-11-11", ARTICLES, { dateOf: noGit, ledgerFile });
  assert.equal(readFileSync(ledgerFile, "utf8"), l1);
  assert.equal(readFileSync(join(dir, "sitemap.xml"), "utf8"), s1);
});

test("预加载:每种页面预加载自己要用的代码块与数据块,没有对应文件的跳过,文件名只接受安全字符", async () => {
  const { preloadFiles, withPreloads } = await import("./prerender.mjs");
  const files = ["index-AAA.js", "GuidesPages-b1.js", "content-c2.js", "PluginsPage-d3.js", "_virtual_plugin-catalog-e4.js", "Home-f5.js", "x y-evil.js", "index-AAA.css"];
  assert.deepEqual(preloadFiles("/guides/install-zotero", files), ["GuidesPages-b1.js", "content-c2.js"]);
  assert.deepEqual(preloadFiles("/guides", files), ["GuidesPages-b1.js", "content-c2.js"]);
  assert.deepEqual(preloadFiles("/plugins/a/b", files), ["PluginsPage-d3.js", "_virtual_plugin-catalog-e4.js"]);
  assert.deepEqual(preloadFiles("/categories/ai", files), ["PluginsPage-d3.js", "_virtual_plugin-catalog-e4.js"]); // CategoryPage 没有对应文件,跳过
  assert.deepEqual(preloadFiles("/", files), ["Home-f5.js"]);
  assert.deepEqual(preloadFiles("/不存在的页面", files), []);
  const html = withPreloads("<head>\n</head><body></body>", "/guides/x", files);
  assert.match(html, /<link rel="modulepreload" crossorigin href="\/assets\/GuidesPages-b1\.js" \/>/);
  assert.match(html, /href="\/assets\/content-c2\.js"/);
  assert.equal(withPreloads("<head></head>", "/rules", ["index-AAA.js"]), "<head></head>");
});

test("SEO/GEO 全面增强:llms-full.txt、FAQPage/Dataset 结构化数据、article OG、sitemap/llms head 发现与爬虫放行", async () => {
  const { dir } = await run(PLUGINS, ARTICLES);
  const full = readFileSync(join(dir, "llms-full.txt"), "utf8");
  assert.match(full, /^# ZoteroCN 中文社区（zoterocn\.org）完整说明/);
  assert.match(full, /当前在架插件：3 款/);
  assert.match(full, /https:\/\/zoterocn\.org\/data\/catalog\.json/);
  assert.ok(!/ai4paper|阅读宇宙|\/Users\//i.test(full), "llms-full.txt 严禁出现敏感或关联品牌字样");

  // 首页:WebSite + Organization(sameAs) + FAQPage + head 发现链接
  const home = read(dir, "/");
  assert.match(home, /<link rel="sitemap" type="application\/xml" title="Sitemap" href="https:\/\/zoterocn\.org\/sitemap\.xml" \/>/);
  assert.match(home, /<link rel="alternate" type="text\/plain" title="LLMs" href="https:\/\/zoterocn\.org\/llms\.txt" \/>/);
  const homeLd = jsonLd(home);
  const ws = homeLd.find((j) => j["@type"] === "WebSite");
  assert.equal(ws?.name, "ZoteroCN 中文社区");
  assert.ok(Array.isArray(ws?.alternateName) && !ws.alternateName.includes("zoterocn.org"), "WebSite.alternateName 不得包含裸域名 zoterocn.org");
  assert.match(home, /property="og:site_name" content="ZoteroCN 中文社区"/);
  assert.ok(homeLd.some((j) => j["@type"] === "Organization" && j.name === "ZoteroCN 中文社区" && Array.isArray(j.sameAs) && j.sameAs.includes("https://github.com/cnzotero/zotero-community")));
  assert.ok(homeLd.some((j) => j["@type"] === "FAQPage" && j.mainEntity.length >= 4));

  // /plugin、/journals、/styles、/submission、/forum 均有 FAQPage;/open-data 有 Dataset;/plugins 有 CollectionPage
  for (const p of ["/plugin", "/journals", "/styles", "/submission", "/forum"]) {
    assert.ok(jsonLd(read(dir, p)).some((j) => j["@type"] === "FAQPage" && j.mainEntity.length >= 3), `${p} 缺 FAQPage`);
  }
  assert.match(read(dir, "/journals"), /高频代表期刊速览/);
  assert.ok(jsonLd(read(dir, "/open-data")).some((j) => j["@type"] === "Dataset" && j.distribution.length === 2));
  assert.ok(jsonLd(read(dir, "/plugins")).some((j) => j["@type"] === "CollectionPage" && j.mainEntity.numberOfItems === 3));

  // 插件详情页含 softwareRequirements
  const app = jsonLd(read(dir, "/plugins/a/evil")).find((j) => j["@type"] === "SoftwareApplication");
  assert.equal(app.softwareRequirements, "Zotero 7, Zotero 8, Zotero 9, Zotero 10");

  // 教程页:og:type=article + article:published_time + 自动提取的 FAQPage + 可见面包屑
  const gHtml = read(dir, `/guides/${ARTICLES[0].slug}`);
  assert.match(gHtml, /property="og:type" content="article"/);
  assert.match(gHtml, /property="article:published_time"/);
  assert.match(gHtml, /<nav aria-label="面包屑" class="crumbs">/);
  const faqGuide = ARTICLES.find((a) => a.slug === "install-zotero");
  assert.ok(jsonLd(read(dir, `/guides/${faqGuide.slug}`)).some((j) => j["@type"] === "FAQPage" && j.mainEntity.length >= 2));

  // robots.txt 放行主流搜索与 AI 爬虫
  const robots = readFileSync(join(dir, "robots.txt"), "utf8");
  for (const bot of ["Baiduspider", "Bytespider", "Bingbot", "Googlebot", "OAI-SearchBot", "PerplexityBot"]) {
    assert.ok(robots.includes(`User-agent: ${bot}`), `robots.txt 缺少 ${bot}`);
  }

  // 按科研阶段配插件页(/packs 及 4 个阶段)与插件详情页版本兼容矩阵
  assert.ok(read(dir, "/packs").includes("/packs/phd"));
  const phdHtml = read(dir, "/packs/phd");
  assert.ok(jsonLd(phdHtml).some((j) => j["@type"] === "CollectionPage"));
  assert.match(read(dir, "/plugins/a/evil"), /Zotero 版本兼容明细/);

  // 英文核心页(/en*)、双向 hreflang、sitemap xhtml:link 与官方中文引用样式独立页(/styles/:slug)
  const sm = readFileSync(join(dir, "sitemap.xml"), "utf8");
  assert.match(sm, /xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/);
  assert.match(sm, /hreflang="en" href="https:\/\/zoterocn\.org\/en\/plugins"/);
  assert.match(home, /<link rel="alternate" hreflang="en" href="https:\/\/zoterocn\.org\/en" \/>/);
  assert.match(home, /<link rel="alternate" hreflang="x-default" href="https:\/\/zoterocn\.org\/" \/>/);
  for (const enPath of ["/en", "/en/plugins", "/en/plugin", "/en/compat/zotero-11", "/en/compat/zotero-10"]) {
    const enHtml = read(dir, enPath);
    assert.match(enHtml, /<html lang="en"/, enPath);
    assert.match(enHtml, /property="og:locale" content="en_US"/, enPath);
    assert.match(enHtml, /<link rel="alternate" hreflang="zh-CN"/, enPath);
  }
  const styleSlug = "china-national-standard-gb-t-7714-2015-numeric";
  const styleHtml = read(dir, `/styles/${styleSlug}`);
  assert.match(styleHtml, /GB\/T 7714—2015 顺序编码/);
  assert.ok(jsonLd(styleHtml).some((j) => j["@type"] === "TechArticle"));
  assert.ok(jsonLd(styleHtml).some((j) => j["@type"] === "FAQPage"));
  assert.ok(read(dir, "/styles").includes(`href="/styles/${styleSlug}"`));
  // 第三方插件外链带 nofollow ugc;官方插件页关联独立插件市场仓库
  assert.match(read(dir, "/plugins/a/evil"), /rel="noopener noreferrer nofollow ugc"/);
  assert.match(read(dir, "/plugin"), /https:\/\/github\.com\/cnzotero\/zotero-plugin-market/);
  assert.ok(homeLd.some((j) => j["@type"] === "Organization" && j.sameAs.includes("https://github.com/cnzotero/zotero-plugin-market")));
});

test("安装与市场教程保留不同入口，正文插图与分享、文章元数据一致", async () => {
  const { dir } = await run(PLUGINS, ARTICLES);
  for (const [slug, image, other] of [
    ["install-plugins", "zotero-install-steps", "zotero-plugin-market-install"],
    ["zotero-plugin-market-install", "zotero-market-steps", "install-plugins"],
  ]) {
    const html = read(dir, "/guides/" + slug);
    const src = "/images/guides/" + image + ".webp";
    const url = "https://zoterocn.org" + src;
    assert.ok(html.includes('src="' + src + '"'));
    assert.ok(html.includes('href="/guides/' + other + '"'));
    assert.ok(html.includes('property="og:image" content="' + url + '"'));
    assert.ok(html.includes('name="twitter:image" content="' + url + '"'));
    assert.equal(jsonLd(html).find((x) => x["@type"] === "TechArticle").image, url);
    assert.ok(jsonLd(html).find((x) => x["@type"] === "FAQPage").mainEntity.length >= 3);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  }
  const market = read(dir, "/plugin");
  const app = jsonLd(market).find((x) => x["@type"] === "SoftwareApplication");
  assert.ok(market.includes('href="' + app.downloadUrl + '"'));
  assert.ok(market.includes('href="/guides/zotero-plugin-market-install"'));
  assert.ok(market.indexOf("<h2>安装四步</h2>") < market.indexOf("<h2>它能做什么</h2>"));
});
