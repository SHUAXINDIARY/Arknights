import type { JSX } from "react";

const paths = {
  archive: "M4 5h16v14H4z M4 10h16m-10 4h4",
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  team: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m14-6a4 4 0 0 1 4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3-4a4 4 0 0 1 0 8",
  flag: "M5 21V4c5-4 9 4 14 0v11c-5 4-9-4-14 0",
  layers: "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  back: "M20 12H5m6-6-6 6 6 6",
  chevron: "m6 9 6 6 6-6",
  search: "M21 21l-4.4-4.4m2.4-5.6a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  image: "M4 4h16v16H4z M4 16l5-5 4 4 3-3 4 4M15 8h.01",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  check: "m5 12 4 4L19 6",
  globe: "M3 12h18m-9-9a15 15 0 0 0 0 18m0-18a15 15 0 0 1 0 18m9-9a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  expand: "M14 4h6v6m-6 0 6-6M10 20H4v-6m6 0-6 6",
  x: "m6 6 12 12M18 6 6 18",
  pencil: "m4 16 12-12 4 4L8 20H4v-4Zm10-10 4 4",
} as const;

export type ArchiveIconName = keyof typeof paths;

/** 线型图标仅辅助识别，控件名称由可见文本或 aria-label 提供。 */
export default function ArchiveIcon({ name, size = 20 }: { name: ArchiveIconName; size?: number }): JSX.Element {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}
