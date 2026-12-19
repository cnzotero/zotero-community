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
