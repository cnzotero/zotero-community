import assert from "node:assert/strict";
import test from "node:test";
import { GUIDES, PLUGINS } from "./content.ts";
import { parseArticle } from "./guides/markdown.ts";
import { filterArticles, filterGuides, filterPlugins, searchAll } from "./search.ts";

test("空查询返回全部,分类过滤只留该类", () => {
  assert.equal(filterPlugins(PLUGINS, {}).length, PLUGINS.length);
  const meta = filterPlugins(PLUGINS, { category: "metadata" });
  assert.ok(meta.length > 0 && meta.every((p) => p.category === "metadata"));
});

test("多个关键词需同时命中,大小写与全角不敏感", () => {
  assert.deepEqual(
    filterPlugins(PLUGINS, { query: "ＢＥＴＴＥＲ  notes" }).map((p) => p.id),
    ["better-notes"],
  );
  assert.equal(filterPlugins(PLUGINS, { query: "不存在的词语xyz" }).length, 0);
});

test("教程按主题过滤并可搜索", () => {
  const w = filterGuides(GUIDES, { query: "word" });
  assert.ok(w.some((g) => g.id === "word-cite"));
  assert.ok(filterGuides(GUIDES, { topic: "整理文库" }).every((g) => g.topic === "整理文库"));
});

test("searchAll 同时搜教程与插件", () => {
  const r = searchAll(PLUGINS, GUIDES, "翻译");
  assert.ok(r.plugins.some((p) => p.id === "pdf-translate"));
});

test("内容数据:id 唯一,外链为 https", () => {
  for (const list of [PLUGINS, GUIDES]) {
    assert.equal(new Set(list.map((x) => x.id)).size, list.length);
  }
  for (const x of [...PLUGINS.map((p) => p.homepage), ...GUIDES.map((g) => g.href)]) {
    assert.ok(x.startsWith("https://"), x);
  }
});

test("站内教程搜索包括正文、清单与图片说明，忽略网址，清空后恢复原顺序", () => {
  const a = parseArticle('---\ntitle: "综述"\ndescription: "整理证据"\nslug: "review"\n---\n\n- 用 **Word** 标注页码\n\n![核对对象](/images/guides/hidden-path.webp)\n\n[相关教程](/guides/secret-slug)');
  const b = parseArticle('---\ntitle: "开题"\nslug: "proposal"\n---\n\n研究问题');
  const list = [b, a];
  assert.deepEqual(filterArticles(list, "综述 ＷＯＲＤ 页码 核对对象"), [a]);
  assert.deepEqual(filterArticles(list, "研究问题"), [b]);
  assert.deepEqual(filterArticles(list, "secret-slug"), []);
  assert.deepEqual(filterArticles(list, "hidden-path"), []);
  assert.equal(filterArticles(list, "  "), list);
});

test("连写和分词搜索都优先返回标题命中的教程", () => {
  const a = parseArticle('---\ntitle: "Zotero 插件安装教程"\nslug: "install"\n---\n\n检查是否启用');
  const b = parseArticle('---\ntitle: "入门"\nslug: "other"\n---\n\nZotero插件安装');
  const c = parseArticle('---\ntitle: "入门二"\ndescription: "Zotero 插件安装步骤"\nslug: "summary"\n---\n\n其他');
  for (const q of ["Zotero插件安装", "zotero 插件 安装"]) {
    assert.deepEqual(filterArticles([b,c,a], q), [a,c,b]);
  }
});
