import instagramData from "@/assets/data/search/instagram.json";
import youtubeData from "@/assets/data/search/youtube.json";
import tiktokData from "@/assets/data/search/tiktok.json";
import type { Platform, SearchData, UserProfileSummary } from "@/types";

const platformData: Record<Platform, SearchData> = {
  instagram: instagramData as SearchData,
  youtube: youtubeData as SearchData,
  tiktok: tiktokData as SearchData,
};

export function getSearchData(platform: Platform): SearchData {
  return platformData[platform];
}

export function extractProfiles(platform: Platform): UserProfileSummary[] {
  return getSearchData(platform).accounts.map((item) => {
    // Some platform entries (e.g. YouTube) omit `username` and only supply
    // `handle` or `custom_name`. Normalise here so the rest of the app can
    // always treat `username` as a non-empty string.
    const raw = item.account.user_profile as UserProfileSummary & {
      custom_name?: string;
    };
    return {
      ...raw,
      username: raw.username || raw.handle || raw.custom_name || raw.user_id,
      fullname: raw.fullname || raw.custom_name || raw.handle || "",
    };
  });
}

/**
 * Filter by username or full name. Both comparisons are case-insensitive
 * (the original code matched usernames case-sensitively — a bug, since
 * usernames here are lowercase but queries often aren't).
 */
export function filterProfiles(
  profiles: UserProfileSummary[],
  query: string
): UserProfileSummary[] {
  const q = query.trim().toLowerCase();
  if (!q) return profiles;
  return profiles.filter(
    (p) =>
      (p.username ?? "").toLowerCase().includes(q) ||
      (p.fullname ?? "").toLowerCase().includes(q)
  );
}
