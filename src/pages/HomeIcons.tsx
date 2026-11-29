import type { ReactNode } from "react";
import type { CategoryKey } from "../plugins/lib.ts";

interface IconProps {
  size?: number;
  className?: string;
}

function Frame({ size = 22, className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export const SearchLensIcon = (p: IconProps) => (
  <Frame {...p}>
    <circle cx="11" cy="11" r="6.5" fill="currentColor" fillOpacity="0.12" />
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.2 4.2" />
  </Frame>
);

export const ArrowRightIcon = ({ size = 15, className }: IconProps) => (
  <Frame size={size} className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Frame>
);

export const ShieldCheckIcon = (p: IconProps) => (
  <Frame {...p}>
    <path d="M12 3 4.5 6.2v5.3c0 4.8 3.2 8.7 7.5 9.8 4.3-1.1 7.5-5 7.5-9.8V6.2L12 3Z" fill="currentColor" fillOpacity="0.14" />
    <path d="M12 3 4.5 6.2v5.3c0 4.8 3.2 8.7 7.5 9.8 4.3-1.1 7.5-5 7.5-9.8V6.2L12 3Z" />
    <path d="m9 12.2 2.1 2.1 4.1-4.2" />
  </Frame>
);

export const CubeDockIcon = (p: IconProps) => (
  <Frame {...p}>
    <path d="M12 2.8 4.5 7v10L12 21.2 19.5 17V7L12 2.8Z" fill="currentColor" fillOpacity="0.14" />
    <path d="M12 2.8 4.5 7v10L12 21.2 19.5 17V7L12 2.8Z" />
    <path d="M4.5 7 12 11.2 19.5 7M12 11.2v10" />
  </Frame>
);

/** 核心生态六宫格图标 */
export type EcoIconKey = "plugins" | "guides" | "journals" | "styles" | "packs" | "forum";

export function EcoIcon({ kind, size = 22 }: { kind: EcoIconKey; size?: number }) {
  switch (kind) {
    case "plugins":
      return (
        <Frame size={size}>
          <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2" fill="currentColor" fillOpacity="0.16" />
          <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2" />
          <rect x="13" y="3.5" width="7.5" height="7.5" rx="2" />
          <rect x="3.5" y="13" width="7.5" height="7.5" rx="2" />
          <path d="M16.75 13.2v7.1M13.2 16.75h7.1" />
        </Frame>
      );
    case "guides":
      return (
        <Frame size={size}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 20.5V5.5ZM20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 2.5V5.5Z" />
        </Frame>
      );
    case "journals":
      return (
        <Frame size={size}>
          <path d="M4 19.5h16M6.5 16V9.5M12 16V5M17.5 16v-4.5" />
          <rect x="5" y="9" width="3" height="7" rx="1" fill="currentColor" fillOpacity="0.18" stroke="none" />
          <rect x="10.5" y="4.5" width="3" height="11.5" rx="1" fill="currentColor" fillOpacity="0.22" stroke="none" />
          <rect x="16" y="11" width="3" height="5" rx="1" fill="currentColor" fillOpacity="0.15" stroke="none" />
        </Frame>
      );
    case "styles":
      return (
        <Frame size={size}>
          <rect x="4" y="3.5" width="16" height="17" rx="2.5" fill="currentColor" fillOpacity="0.13" />
          <rect x="4" y="3.5" width="16" height="17" rx="2.5" />
          <path d="M8 8.5h8M8 12h8M8 15.5h5" />
        </Frame>
      );
    case "packs":
      return (
        <Frame size={size}>
          <path d="m12 3.5 8.5 4.5L12 12.5 3.5 8 12 3.5Z" fill="currentColor" fillOpacity="0.16" />
          <path d="m12 3.5 8.5 4.5L12 12.5 3.5 8 12 3.5Z" />
          <path d="m3.5 12.2 8.5 4.5 8.5-4.5M3.5 16.2 12 20.7l8.5-4.5" />
        </Frame>
      );
    case "forum":
      return (
        <Frame size={size}>
          <path d="M5 5.5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9.5L5 20v-3.5H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" fill="currentColor" fillOpacity="0.14" />
          <path d="M5 5.5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9.5L5 20v-3.5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" />
          <path d="M8.5 10.5h7M8.5 13.5h4.5" />
        </Frame>
      );
  }
}

/** 十大插件分类双色调图标 */
export function CategoryIcon({ category, size = 20 }: { category: CategoryKey; size?: number }) {
  switch (category) {
    case "ai":
      return (
        <Frame size={size}>
          <path d="m12 3 2.2 5.3L19.5 10.5l-5.3 2.2L12 18l-2.2-5.3L4.5 10.5l5.3-2.2L12 3Z" fill="currentColor" fillOpacity="0.16" />
          <path d="m12 3 2.2 5.3L19.5 10.5l-5.3 2.2L12 18l-2.2-5.3L4.5 10.5l5.3-2.2L12 3ZM19 16.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8.8-1.7Z" />
        </Frame>
      );
    case "reading":
      return (
        <Frame size={size}>
          <rect x="4.5" y="3.5" width="15" height="17" rx="2.2" fill="currentColor" fillOpacity="0.13" />
          <rect x="4.5" y="3.5" width="15" height="17" rx="2.2" />
          <path d="M8 8h8M8 11.8h8M8 15.6h4.5" />
        </Frame>
      );
    case "metadata":
      return (
        <Frame size={size}>
          <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h4.8l8.2 8.2a2 2 0 0 1 0 2.8l-3.5 3.5a2 2 0 0 1-2.8 0L5 11.3V7.5Z" fill="currentColor" fillOpacity="0.14" />
          <path d="M5 11.3V6.5A1.5 1.5 0 0 1 6.5 5h4.8l8.2 8.2a2 2 0 0 1 0 2.8l-3.5 3.5a2 2 0 0 1-2.8 0L5 11.3Z" />
          <circle cx="8.5" cy="8.5" r="1.1" fill="currentColor" />
        </Frame>
      );
    case "interface":
      return (
        <Frame size={size}>
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.2" fill="currentColor" fillOpacity="0.12" />
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.2" />
          <path d="M3.5 9h17M9 9v10.5" />
        </Frame>
      );
    case "attachment":
      return (
        <Frame size={size}>
          <path d="m15.5 7.5-6.6 6.6a2.1 2.1 0 0 0 3 3l7-7a4.2 4.2 0 1 0-6-6l-7.2 7.2a6.3 6.3 0 0 0 8.9 8.9l5.9-5.9" />
        </Frame>
      );
    case "integration":
      return (
        <Frame size={size}>
          <circle cx="6.5" cy="7" r="2.5" fill="currentColor" fillOpacity="0.18" />
          <circle cx="17.5" cy="7" r="2.5" fill="currentColor" fillOpacity="0.18" />
          <circle cx="12" cy="17.5" r="2.5" fill="currentColor" fillOpacity="0.18" />
          <circle cx="6.5" cy="7" r="2.5" />
          <circle cx="17.5" cy="7" r="2.5" />
          <circle cx="12" cy="17.5" r="2.5" />
          <path d="M9 7h6M7.8 9.2l3 6M16.2 9.2l-3 6" />
        </Frame>
      );
    case "notes":
      return (
        <Frame size={size}>
          <path d="M5 4.5h11l3.5 3.5v11.5a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19.5v-13A2 2 0 0 1 5 4.5Z" fill="currentColor" fillOpacity="0.13" />
          <path d="M5 4.5h11l3.5 3.5v11.5a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19.5V6A1.5 1.5 0 0 1 5 4.5Z" />
          <path d="M8 11h8M8 14.8h5.5" />
        </Frame>
      );
    case "utility":
      return (
        <Frame size={size}>
          <path d="M14.7 6.3a4.5 4.5 0 0 0-5.8 5.8L4.3 16.7a1.6 1.6 0 0 0 2.3 2.3l4.6-4.6a4.5 4.5 0 0 0 5.8-5.8l-2.6 2.6-2.3-2.3 2.6-2.6Z" fill="currentColor" fillOpacity="0.14" />
          <path d="M14.7 6.3a4.5 4.5 0 0 0-5.8 5.8L4.3 16.7a1.6 1.6 0 0 0 2.3 2.3l4.6-4.6a4.5 4.5 0 0 0 5.8-5.8l-2.6 2.6-2.3-2.3 2.6-2.6Z" />
        </Frame>
      );
    case "writing":
      return (
        <Frame size={size}>
          <path d="m15.8 4.2 4 4L8.5 19.5 4 20l.5-4.5L15.8 4.2Z" fill="currentColor" fillOpacity="0.15" />
          <path d="m15.8 4.2 4 4L8.5 19.5 4 20l.5-4.5L15.8 4.2ZM13.5 6.5l4 4" />
        </Frame>
      );
    case "visualization":
      return (
        <Frame size={size}>
          <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.2" />
          <circle cx="12" cy="12" r="3" />
          <circle cx="5" cy="6.5" r="2" />
          <circle cx="19" cy="6.5" r="2" />
          <circle cx="6" cy="18" r="2" />
          <circle cx="18.5" cy="17.5" r="2" />
          <path d="M6.7 7.8 9.6 10M17.3 7.8 14.4 10M7.6 16.6l2.4-2.4M16.8 16.2l-2.4-2.1" />
        </Frame>
      );
  }
}

/** 底部四个社区公开能力入口图标 */
export type ToolIconKey = "charts" | "submission" | "openData" | "rules";

export function ToolIcon({ kind, size = 20 }: { kind: ToolIconKey; size?: number }) {
  switch (kind) {
    case "charts":
      return (
        <Frame size={size}>
          <rect x="3.5" y="4" width="17" height="16" rx="2.5" fill="currentColor" fillOpacity="0.12" />
          <rect x="3.5" y="4" width="17" height="16" rx="2.5" />
          <path d="m7.5 14.5 3-3.2 2.7 2.2 3.5-4.5" />
        </Frame>
      );
    case "submission":
      return (
        <Frame size={size}>
          <path d="m20.5 3.5-9.2 17-2.6-6.7-6.7-2.6 18.5-7.7Z" fill="currentColor" fillOpacity="0.14" />
          <path d="m20.5 3.5-9.2 17-2.6-6.7-6.7-2.6 18.5-7.7ZM8.7 13.8 20.5 3.5" />
        </Frame>
      );
    case "openData":
      return (
        <Frame size={size}>
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="currentColor" fillOpacity="0.16" />
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" />
          <path d="M4.5 6.5v11c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-11M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
        </Frame>
      );
    case "rules":
      return (
        <Frame size={size}>
          <path d="M12 3.5v17M5 7h14M7.5 7 5 13h5L7.5 7Zm9 0L14 13h5l-2.5-6Z" />
          <path d="M5 13a2.5 2.5 0 0 0 5 0H5Zm9 0a2.5 2.5 0 0 0 5 0h-5Z" fill="currentColor" fillOpacity="0.16" />
          <path d="M8.5 20.5h7" />
        </Frame>
      );
  }
}
