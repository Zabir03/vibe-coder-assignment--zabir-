import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { Platform } from "@/types";
import { Layout } from "@/components/Layout";
import { PlatformFilter } from "@/components/PlatformFilter";
import { SearchInput } from "@/components/SearchInput";
import { ProfileList } from "@/components/ProfileList";
import { extractProfiles, filterProfiles } from "@/utils/dataHelpers";
import { PLATFORMS } from "@/utils/platform";

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawPlatform = searchParams.get("platform");
  const platform: Platform = (PLATFORMS as readonly string[]).includes(rawPlatform ?? "")
    ? (rawPlatform as Platform)
    : "instagram";

  const [query, setQuery] = useState("");

  // Memoize so we only re-derive when inputs actually change, instead of
  // recomputing on every render (the original recomputed unconditionally).
  const allProfiles = useMemo(() => extractProfiles(platform), [platform]);
  const filtered = useMemo(
    () => filterProfiles(allProfiles, query),
    [allProfiles, query]
  );

  const handlePlatformChange = useCallback((p: Platform) => {
    setSearchParams({ platform: p });
    setQuery("");
  }, [setSearchParams]);

  const handleProfileClick = useCallback(() => {
    // Navigation handled in the card; hook kept for future analytics.
  }, []);

  return (
    <Layout>
      <section className="mb-8 animate-rise">
        <p className="text-sm font-semibold uppercase tracking-wider text-[var(--accent-ink)]">
          Creator discovery
        </p>
        <h1 className="mt-1 text-3xl font-bold leading-tight sm:text-4xl">
          Find and shortlist the right creators
        </h1>
        <p className="mt-2 max-w-xl text-[var(--ink-soft)]">
          Browse top voices across Instagram, YouTube and TikTok. Save the ones
          you like to a shortlist that stays put between visits.
        </p>
      </section>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <PlatformFilter selected={platform} onChange={handlePlatformChange} />
        <div className="w-full sm:max-w-xs">
          <SearchInput value={query} onChange={setQuery} />
        </div>
      </div>

      <p className="mb-3 text-sm text-[var(--ink-faint)]" aria-live="polite">
        Showing <strong className="text-[var(--ink-soft)]">{filtered.length}</strong>{" "}
        of {allProfiles.length}
      </p>

      <ProfileList
        profiles={filtered}
        platform={platform}
        query={query}
        onProfileClick={handleProfileClick}
      />
    </Layout>
  );
}
