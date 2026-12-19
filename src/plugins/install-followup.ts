// Display the optional next step only for the author's GitHub release, never for a mirror.
export function isProductRelease(id: string, url: string) {
  return id === "wdcpclover/ai4paper" &&
    /^https:\/\/github\.com\/wdcpclover\/ai4paper\/releases\/download\/[\w.-]+\/[\w.+-]+\.xpi$/.test(url);
}

// A shared source label, never a per-person, per-device or per-download identifier.
export const ENABLED_URL = "https://ai4paper.pro/login?from=%2Fzotero%2F&utm_source=zoterocn-github&utm_medium=referral&utm_campaign=xpi_enabled";
