import type { PhotoType } from "./common.types";

export type PlatformCategory = "web" | "mobile" | "services";

export type PlatformFilter = "all" | PlatformCategory;

export type PlatformCardTone = "ink" | "brand" | "navy";

/** One row in a dashboard preview: a label, a value and an optional status dot. */
export interface MockRow {
  label: string;
  value: string;
  status?: "ok" | "warn" | "alert";
}

export interface MockStat {
  label: string;
  value: string;
}

/** Drawn preview of a web dashboard. */
export interface DashboardMockData {
  kind: "dashboard";
  workspace: string;
  nav: string[];
  heading: string;
  stats: MockStat[];
  rows: MockRow[];
}

/** Drawn preview of a mobile app screen. */
export interface PhoneMockData {
  kind: "phone";
  greeting: string;
  heading: string;
  highlight: { label: string; value: string; note: string };
  rows: MockRow[];
}

export interface PhotoMediaData {
  kind: "photo";
  photo: PhotoType;
}

export type PlatformMedia = DashboardMockData | PhoneMockData | PhotoMediaData;

export interface PlatformItem {
  slug: string;
  title: string;
  audience: string;
  tags: string[];
  category: PlatformCategory;
  tone: PlatformCardTone;
  media: PlatformMedia;
}

export interface PlatformFilterOption {
  value: PlatformFilter;
  label: string;
}
