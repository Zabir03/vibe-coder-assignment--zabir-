import type { Platform } from "@/types";

export const PLATFORMS: readonly Platform[] = [
  "instagram",
  "youtube",
  "tiktok",
] as const;

interface PlatformMeta {
  label: string;
  /** CSS color token name for the platform's brand hue. */
  colorVar: string;
}

const META: Record<Platform, PlatformMeta> = {
  instagram: { label: "Instagram", colorVar: "var(--ig)" },
  youtube: { label: "YouTube", colorVar: "var(--yt)" },
  tiktok: { label: "TikTok", colorVar: "var(--tt)" },
};

export const getPlatformLabel = (platform: Platform): string =>
  META[platform].label;

export const getPlatformColor = (platform: Platform): string =>
  META[platform].colorVar;
