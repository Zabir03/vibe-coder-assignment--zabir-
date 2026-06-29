import type { Platform, ProfileDetailResponse } from "@/types";
import { extractProfiles } from "./dataHelpers";

/**
 * Lazily import per-profile JSON only when a profile is opened, rather than
 * bundling every report into the main chunk. Vite's glob import gives us a
 * map of path -> dynamic loader.
 */
const profileModules = import.meta.glob<ProfileDetailResponse>(
  "../assets/data/profiles/*.json"
);

export async function loadProfileByUsername(
  username: string,
  platform: Platform
): Promise<ProfileDetailResponse | null> {
  const path = `../assets/data/profiles/${username}.json`;
  const loader = profileModules[path];

  if (loader) {
    const result = await loader();
    const data =
      (result as { default?: ProfileDetailResponse }).default ?? result;
    return data as ProfileDetailResponse;
  }

  // No dedicated profile file — fall back to the search data for this platform
  const profiles = extractProfiles(platform);
  const profile = profiles.find(
    (p) => p.username.toLowerCase() === username.toLowerCase()
  );
  if (!profile) return null;

  return {
    data: {
      success: true,
      user_profile: profile,
    },
  };
}
