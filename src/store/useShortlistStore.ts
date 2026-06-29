import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Platform, SelectedProfile, UserProfileSummary } from "@/types";

/**
 * A stable identity for a profile across platforms. The same person can
 * appear on multiple networks (e.g. "mrbeast"), so we key on platform + id
 * to treat those as distinct entries while still preventing true duplicates.
 */
export const profileKey = (platform: Platform, userId: string) =>
  `${platform}:${userId}`;

interface ShortlistState {
  items: SelectedProfile[];
  add: (profile: UserProfileSummary, platform: Platform) => void;
  remove: (platform: Platform, userId: string) => void;
  clear: () => void;
  has: (platform: Platform, userId: string) => boolean;
}

export const useShortlistStore = create<ShortlistState>()(
  persist(
    (set, get) => ({
      items: [],

      add: (profile, platform) =>
        set((state) => {
          // Prevent duplicate entries.
          const exists = state.items.some(
            (item) =>
              item.platform === platform && item.user_id === profile.user_id
          );
          if (exists) return state;
          return {
            items: [
              ...state.items,
              { ...profile, platform, addedAt: Date.now() },
            ],
          };
        }),

      remove: (platform, userId) =>
        set((state) => ({
          items: state.items.filter(
            (item) =>
              !(item.platform === platform && item.user_id === userId)
          ),
        })),

      clear: () => set({ items: [] }),

      has: (platform, userId) =>
        get().items.some(
          (item) => item.platform === platform && item.user_id === userId
        ),
    }),
    {
      name: "wobb-shortlist", // localStorage key — survives refresh
      version: 1,
    }
  )
);
