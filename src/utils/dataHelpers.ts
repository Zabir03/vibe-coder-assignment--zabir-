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
  return getSearchData(platform).accounts.map(
    (item) => item.account.user_profile
  );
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
      p.username.toLowerCase().includes(q) ||
      p.fullname.toLowerCase().includes(q)
  );
}
