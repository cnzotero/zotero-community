import { useState } from "react";
import { countEntry } from "./entry-count.ts";
import { ENABLED_URL, isProductRelease } from "./install-followup.ts";
import { downloadLinkHandlers } from "./site-downloads.ts";

type Release = { v: string; u: string };

// The download stays an ordinary GitHub link. No redirect, new storage or account lookup.
export function useInstallFollowup(id: string, release?: Release | null) {
  const [opened, setOpened] = useState("");
  const handlers = release ? downloadLinkHandlers(id, release.v) : null;
  if (!handlers || !release || !isProductRelease(id, release.u)) return { handlers, panel: null };
  return {
    handlers: {
      onClick(e: { button: number }) {
        handlers.onClick(e);
        if (e.button === 0) setOpened(release.u);
      },
      onAuxClick(e: { button: number }) {
        handlers.onAuxClick(e);
        if (e.button === 1) setOpened(release.u);
      },
    },
    panel: opened === release.u && (
      <aside className="install-followup" aria-label="下载后的安装步骤" data-nosnippet>
        <button type="button" className="icon-btn" aria-label="关闭安装提示" onClick={() => setOpened("")}>×</button>
        <strong>如何确认已安装？</strong>
        <p>保存 .xpi 文件，不要解压。打开 Zotero 的「工具 → 插件」，从文件安装，确认 AI4Paper 已启用。</p>
        <p>已装好？选一条有期刊名的论文记录，在插件设置中勾选期刊分区列，回到文库看结果。{" "}
          <a className="inline-link" href="https://ai4paper.pro/docs/features/journal-ranking.html" target="_blank"
            rel="noopener noreferrer" onClick={() => countEntry("first-use")}>查看分区列设置图</a>
        </p>
        <p>可选。登录爱为学术后，将按账号统计社区来源、插件使用及后续付费。跳过不影响安装。</p>
        <a className="inline-link" href={ENABLED_URL} target="_blank" rel="noopener noreferrer"
          onClick={() => countEntry("enabled-login")}>我已启用，前往登录</a>
      </aside>
    ),
  };
}
