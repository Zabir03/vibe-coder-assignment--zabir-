export type Platform = "instagram" | "youtube" | "tiktok";

/** Summary record as it appears in the search result JSON. */
export interface UserProfileSummary {
  user_id: string;
  username: string;
  url: string;
  picture: string;
  fullname: string;
  is_verified: boolean;
  followers: number;
  engagements?: number;
  engagement_rate?: number;
  handle?: string;
  avg_views?: number;
}

export interface SearchAccount {
  account: {
    user_profile: UserProfileSummary;
    audience_source: string;
  };
}

export interface SearchData {
  total: number;
  accounts: SearchAccount[];
}

/** Detailed record from the per-profile JSON files. */
export interface FullUserProfile extends UserProfileSummary {
  type?: string;
  description?: string;
  is_business?: boolean;
  posts_count?: number;
  avg_likes?: number;
  avg_comments?: number;
  avg_reels_plays?: number;
  gender?: string;
  age_group?: string;
}

export interface ProfileDetailResponse {
  cached?: boolean;
  data: {
    success: boolean;
    user_profile: FullUserProfile;
  };
}

/**
 * A profile saved to the user's shortlist. We persist the platform
 * alongside the summary so the list can deep-link back to the correct
 * profile view and group entries by network.
 */
export interface SelectedProfile extends UserProfileSummary {
  platform: Platform;
  addedAt: number;
}
