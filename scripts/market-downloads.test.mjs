import test from "node:test";
import assert from "node:assert/strict";
import { countMarketPackages } from "./refresh-market-downloads.mjs";
const release = n => ({assets:[{name:"zotero-community.xpi", download_count:n},{name:"update.json",download_count:9999}]});
test("market downloads count only public stable packages, never update checks", () => {
  assert.equal(countMarketPackages([release(4),release(2),{...release(3),draft:true},{...release(8),prerelease:true}]),6);
  for (const bad of [[],[release(-1)],[release(null)]]) assert.throws(()=>countMarketPackages(bad));
});
