// Read public release assets only. No plugin ping, account ID or visitor log.
import { writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export function countMarketPackages(releases) {
  const files = releases.filter(r => !r.draft && !r.prerelease)
    .flatMap(r => r.assets).filter(a => a.name === "zotero-community.xpi");
  if (!files.length || files.some(a => !Number.isSafeInteger(a.download_count) || a.download_count < 0))
    throw new Error("Missing or invalid market package data");
  return files.reduce((total, a) => total + a.download_count, 0);
}

async function downloads(repo) {
  const all = [];
  for (let page = 1; ; page++) {
    const response = await fetch(`https://api.github.com/repos/cnzotero/${repo}/releases?per_page=100&page=${page}`,
      { headers: { "User-Agent": "zoterocn-market-totals" }, signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(repo + " HTTP " + response.status);
    const releases = await response.json();
    all.push(...releases);
    if (releases.length < 100) return countMarketPackages(all);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [community, market] = await Promise.all(["zotero-community", "zotero-plugin-market"].map(downloads));
  const date = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
  await writeFile(new URL("../src/data/market-downloads.json", import.meta.url),
    JSON.stringify({ date, community, market }, null, 2) + "\n");
}
