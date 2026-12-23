// Fixed anonymous counters, independent of the catalogue's /api/dl totals.
// Never forward search terms, document URLs, visitor IDs or cookies.
type Action = "page-view" | "product-start" | "product-translate" | "market-xpi" | "product-xpi" | "product-guide" | "enabled-login" | "market-guide" | "first-use";

export function entryPath(action: Action, path: string) {
  const page = path.replace(/\/+$/, "");
  const surface = !page ? "home" : page === "/plugins" ? "catalog"
    : page === "/topics/translate" ? "translate" : page === "/plugin" ? "market" : page === "/plugins/wdcpclover/ai4paper" ? "detail" : "other";
  return `/entry-count.txt?action=${action}&surface=${surface}`;
}

export function countEntry(action: Action) {
  try {
    void fetch(entryPath(action, window.location.pathname), {
      cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer",
      mode: "same-origin", keepalive: true,
    }).catch(() => {});
  } catch { /* a failed count must not interrupt navigation */ }
}
