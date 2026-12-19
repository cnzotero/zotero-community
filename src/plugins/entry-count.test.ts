import test from "node:test";
import assert from "node:assert/strict";
import { entryPath } from "./entry-count.ts";

test("anonymous counts separate the market from the product and omit URLs", () => {
  for (const [path, name] of [["/", "home"], ["/plugins/", "catalog"], ["/plugin", "market"],
    ["/plugins/wdcpclover/ai4paper", "detail"], ["/private?q=abc", "other"]]) {
    assert.equal(entryPath("product-xpi", path), "/entry-count.txt?action=product-xpi&surface=" + name);
  }
  assert.equal(entryPath("market-xpi", "/plugin"), "/entry-count.txt?action=market-xpi&surface=market");
});

test("first-use help and desktop market downloads stay out of product download totals", () => {
  assert.equal(entryPath("market-xpi", "/"), "/entry-count.txt?action=market-xpi&surface=home");
  assert.equal(entryPath("market-xpi", "/plugins"), "/entry-count.txt?action=market-xpi&surface=catalog");
  assert.equal(entryPath("market-guide", "/plugin"), "/entry-count.txt?action=market-guide&surface=market");
  assert.equal(entryPath("first-use", "/plugins/wdcpclover/ai4paper"), "/entry-count.txt?action=first-use&surface=detail");
});
