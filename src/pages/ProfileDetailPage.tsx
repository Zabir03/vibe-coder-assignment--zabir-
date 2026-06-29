import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { PlatformPill } from "@/components/ui/PlatformPill";
import { StatCard } from "@/components/ui/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { AddToListButton } from "@/components/AddToListButton";
import type { FullUserProfile, Platform, ProfileDetailResponse } from "@/types";
import { PLATFORMS } from "@/utils/platform";
import { formatCompact, formatEngagementRate } from "@/utils/formatters";
import { loadProfileByUsername } from "@/utils/profileLoader";

type LoadState = "loading" | "loaded" | "error";

function isPlatform(value: string): value is Platform {
  return (PLATFORMS as readonly string[]).includes(value);
}

const BackLink = () => (
  <Link
    to="/"
    className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-ink)] hover:underline"
  >
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    Back to search
  </Link>
);

export function ProfileDetailPage() {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const rawPlatform = searchParams.get("platform") ?? "";
  const platform: Platform = isPlatform(rawPlatform) ? rawPlatform : "instagram";

  // Track the result together with the username it belongs to. While the
  // current username doesn't match the loaded result, we are "loading" —
  // this avoids a synchronous setState("loading") inside the effect.
  const [result, setResult] = useState<{
    username: string;
    profile: FullUserProfile | null;
  } | null>(null);

  useEffect(() => {
    if (!username) return;
    let active = true;

    loadProfileByUsername(username, platform)
      .then((res: ProfileDetailResponse | null) => {
        if (!active) return;
        setResult({ username, profile: res?.data?.user_profile ?? null });
      })
      .catch(() => {
        if (active) setResult({ username, profile: null });
      });

    return () => {
      active = false;
    };
  }, [username, platform]);

  const state: LoadState =
    !result || result.username !== username
      ? "loading"
      : result.profile
        ? "loaded"
        : "error";
  const profile = state === "loaded" ? result!.profile : null;

  if (!username) {
    return (
      <Layout>
        <EmptyState title="Invalid profile" body="No username was provided." />
        <div className="mt-4">
          <BackLink />
        </div>
      </Layout>
    );
  }

  if (state === "loading") {
    return (
      <Layout>
        <BackLink />
        <ProfileSkeleton />
      </Layout>
    );
  }

  if (state === "error" || !profile) {
    return (
      <Layout>
        <BackLink />
        <EmptyState
          title={`Couldn’t load @${username}`}
          body="This profile’s details aren’t available. It may not be in our dataset."
        />
      </Layout>
    );
  }

  return (
    <Layout>
      <BackLink />

      <article className="animate-rise overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-sm)]">
        <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-start sm:p-7">
          <Avatar src={profile.picture} name={profile.fullname} size={96} />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold">@{profile.username}</h1>
              <VerifiedBadge verified={profile.is_verified} size={20} />
              <PlatformPill platform={platform} />
            </div>
            <p className="mt-0.5 text-[var(--ink-soft)]">{profile.fullname}</p>

            {profile.description && (
              <p className="mt-3 max-w-prose text-sm leading-relaxed text-[var(--ink-soft)]">
                {profile.description}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <AddToListButton
                profile={profile}
                platform={platform}
                variant="full"
              />
              {profile.url && (
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[10px] border border-[var(--line)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--line-strong)]"
                >
                  View on platform
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3 border-t border-[var(--line)] bg-[var(--surface-2)] p-5 sm:grid-cols-3 sm:p-7">
          <StatCard label="Followers" value={formatCompact(profile.followers)} />
          <StatCard
            label="Engagement rate"
            value={formatEngagementRate(profile.engagement_rate)}
          />
          {profile.engagements !== undefined && (
            <StatCard
              label="Engagements"
              value={formatCompact(profile.engagements)}
            />
          )}
          {profile.posts_count !== undefined && (
            <StatCard label="Posts" value={formatCompact(profile.posts_count)} />
          )}
          {profile.avg_likes !== undefined && (
            <StatCard label="Avg likes" value={formatCompact(profile.avg_likes)} />
          )}
          {profile.avg_comments !== undefined && (
            <StatCard
              label="Avg comments"
              value={formatCompact(profile.avg_comments)}
            />
          )}
          {profile.avg_views !== undefined && profile.avg_views > 0 && (
            <StatCard label="Avg views" value={formatCompact(profile.avg_views)} />
          )}
        </dl>
      </article>
    </Layout>
  );
}

function ProfileSkeleton() {
  return (
    <div className="overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--surface)]">
      <div className="flex gap-5 p-7">
        <div className="skeleton h-24 w-24 rounded-full" />
        <div className="flex-1 space-y-3 pt-2">
          <div className="skeleton h-6 w-48 rounded" />
          <div className="skeleton h-4 w-32 rounded" />
          <div className="skeleton h-4 w-full max-w-md rounded" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 border-t border-[var(--line)] bg-[var(--surface-2)] p-7">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="skeleton h-16 rounded-[12px]" />
        ))}
      </div>
    </div>
  );
}
