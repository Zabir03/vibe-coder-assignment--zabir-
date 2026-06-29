import { useShortlistStore } from "@/store/useShortlistStore";
import type { Platform, UserProfileSummary } from "@/types";

interface AddToListButtonProps {
  profile: UserProfileSummary;
  platform: Platform;
  /** "compact" for cards, "full" for the detail page CTA. */
  variant?: "compact" | "full";
}

/**
 * Toggles a profile in the persistent shortlist. Shows live state
 * (Add / Added) and prevents duplicates via the store's add() guard.
 */
export function AddToListButton({
  profile,
  platform,
  variant = "compact",
}: AddToListButtonProps) {
  // Subscribe only to this profile's membership so the button re-renders
  // when *its* state changes, not on every list mutation.
  const selected = useShortlistStore((s) =>
    s.items.some(
      (i) => i.platform === platform && i.user_id === profile.user_id
    )
  );
  const add = useShortlistStore((s) => s.add);
  const remove = useShortlistStore((s) => s.remove);

  const onClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selected) remove(platform, profile.user_id);
    else add(profile, platform);
  };

  const base =
    "inline-flex items-center justify-center gap-1.5 rounded-[10px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";
  const sizing =
    variant === "full" ? "px-5 py-2.5 text-sm" : "px-3 py-1.5 text-xs";
  const tone = selected
    ? "bg-[var(--good-soft)] text-[var(--good)] border border-[var(--good)]/30 hover:border-[var(--good)]/60"
    : "bg-[var(--accent)] text-white hover:brightness-110 border border-transparent";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      aria-label={
        selected
          ? `Remove ${profile.username} from shortlist`
          : `Add ${profile.username} to shortlist`
      }
      className={`${base} ${sizing} ${tone}`}
    >
      {selected ? (
        <>
          <CheckIcon /> Added
        </>
      ) : (
        <>
          <PlusIcon /> Add to list
        </>
      )}
    </button>
  );
}

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
