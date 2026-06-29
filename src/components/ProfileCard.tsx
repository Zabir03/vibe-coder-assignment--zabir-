import { memo } from "react";
import { useNavigate } from "react-router-dom";
import type { Platform, UserProfileSummary } from "@/types";
import { Avatar } from "./ui/Avatar";
import { VerifiedBadge } from "./ui/VerifiedBadge";
import { AddToListButton } from "./AddToListButton";
import { formatCompact, formatEngagementRate } from "@/utils/formatters";

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
  onProfileClick?: (username: string) => void;
}

function ProfileCardImpl({
  profile,
  platform,
  onProfileClick,
}: ProfileCardProps) {
  const navigate = useNavigate();

  const open = () => {
    onProfileClick?.(profile.username);
    navigate(`/profile/${profile.username}?platform=${platform}`);
  };

  return (
    <article
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View ${profile.fullname}'s profile`}
      className="group flex items-center gap-4 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-3 sm:p-4 cursor-pointer shadow-[var(--shadow-sm)] transition-all hover:border-[var(--line-strong)] hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5"
    >
      <Avatar src={profile.picture} name={profile.fullname} size={56} />

      <div className="min-w-0 flex-1 text-left">
        <div className="flex items-center gap-1.5">
          <span className="truncate font-semibold text-[var(--ink)]">
            @{profile.username}
          </span>
          <VerifiedBadge verified={profile.is_verified} />
        </div>
        <p className="truncate text-sm text-[var(--ink-soft)]">
          {profile.fullname}
        </p>

        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-0.5 text-xs text-[var(--ink-faint)]">
          <span>
            <strong className="font-semibold text-[var(--ink-soft)]">
              {formatCompact(profile.followers)}
            </strong>{" "}
            followers
          </span>
          {profile.engagement_rate !== undefined && (
            <span>
              <strong className="font-semibold text-[var(--ink-soft)]">
                {formatEngagementRate(profile.engagement_rate)}
              </strong>{" "}
              engagement
            </span>
          )}
        </div>
      </div>

      <div className="shrink-0">
        <AddToListButton profile={profile} platform={platform} />
      </div>
    </article>
  );
}

/** Memoized so unrelated state changes don't re-render the whole list. */
export const ProfileCard = memo(ProfileCardImpl);
