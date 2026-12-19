import { test } from "node:test";
import assert from "node:assert/strict";
import { isProductRelease, ENABLED_URL } from "./install-followup.ts";
import data from "../data/plugins.json" with { type: "json" };

test("only the product's actual GitHub downloads qualify", () => {
  const id = "wdcpclover/ai4paper";
  const urls = data.plugins.find(p => p.id === id)!.downloads!;
  assert.ok(urls.length);
  for (const {u} of urls) {
    assert.ok(isProductRelease(id,u));
    assert.ok(!isProductRelease("other/repo",u));
    assert.ok(!isProductRelease(id,u.replace("github.com","github.com.example")));
    assert.ok(!isProductRelease(id,u+"?from=other"));
  }
});

test("opt-in is distinct from ordinary site or guide visits, with no unique data", () => {
  const url = new URL(ENABLED_URL);
  assert.equal(url.origin + url.pathname, "https://ai4paper.pro/login");
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    from: "/zotero/", utm_source: "zoterocn-github", utm_medium: "referral", utm_campaign: "xpi_enabled",
  });
});
