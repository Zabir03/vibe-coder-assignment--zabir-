import type { Platform, UserProfileSummary } from "@/types";
import { ProfileCard } from "./ProfileCard";
import { EmptyState } from "./ui/EmptyState";

interface ProfileListProps {
  profiles: UserProfileSummary[];
  platform: Platform;
  query: string;
  onProfileClick: (username: string) => void;
}

export function ProfileList({
  profiles,
  platform,
  query,
  onProfileClick,
}: ProfileListProps) {
  if (profiles.length === 0) {
    return (
      <EmptyState
        title={query ? "No matches found" : "No creators here yet"}
        body={
          query
            ? `Nothing matches “${query}” on this platform. Try a different name or switch platforms.`
            : "Switch platforms to browse other creators."
        }
      />
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-1 lg:grid-cols-2">
      {profiles.map((profile) => (
        <ProfileCard
          key={profile.user_id}
          profile={profile}
          platform={platform}
          onProfileClick={onProfileClick}
        />
      ))}
    </div>
  );
}
