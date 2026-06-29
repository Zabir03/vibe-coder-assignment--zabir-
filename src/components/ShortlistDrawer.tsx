import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useShortlistStore } from "@/store/useShortlistStore";
import { Avatar } from "./ui/Avatar";
import { VerifiedBadge } from "./ui/VerifiedBadge";
import { PlatformPill } from "./ui/PlatformPill";
import { EmptyState } from "./ui/EmptyState";
import { formatCompact } from "@/utils/formatters";

interface ShortlistDrawerProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Slide-in panel showing the persistent shortlist. Lets the user review,
 * deep-link into, and remove saved profiles, or clear the whole list.
 */
export function ShortlistDrawer({ open, onClose }: ShortlistDrawerProps) {
  const items = useShortlistStore((s) => s.items);
  const remove = useShortlistStore((s) => s.remove);
  const clear = useShortlistStore((s) => s.clear);

  // Close on Escape and lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  // Newest first.
  const sorted = [...items].sort((a, b) => b.addedAt - a.addedAt);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shortlist">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="animate-slide-in absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-[var(--line)] bg-[var(--paper)] shadow-[var(--shadow-lg)]">
        <header className="flex items-center justify-between border-b border-[var(--line)] px-5 py-4">
          <div>
            <h2 className="text-lg font-bold">Your shortlist</h2>
            <p className="text-sm text-[var(--ink-soft)]">
              {items.length} {items.length === 1 ? "creator" : "creators"} saved
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortlist"
            className="grid h-9 w-9 place-items-center rounded-full text-[var(--ink-soft)] hover:bg-[var(--surface-2)]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4">
          {sorted.length === 0 ? (
            <EmptyState
              title="No creators saved yet"
              body="Tap “Add to list” on any creator to start building your shortlist. It’s saved on this device automatically."
            />
          ) : (
            <ul className="flex flex-col gap-2">
              {sorted.map((item) => (
                <li
                  key={`${item.platform}:${item.user_id}`}
                  className="flex items-center gap-3 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-3"
                >
                  <Avatar src={item.picture} name={item.fullname} size={44} />
                  <Link
                    to={`/profile/${item.username}?platform=${item.platform}`}
                    onClick={onClose}
                    className="min-w-0 flex-1"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="truncate font-semibold">
                        @{item.username}
                      </span>
                      <VerifiedBadge verified={item.is_verified} size={14} />
                    </div>
                    <p className="truncate text-xs text-[var(--ink-soft)]">
                      {formatCompact(item.followers)} followers
                    </p>
                    <PlatformPill platform={item.platform} className="mt-1" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => remove(item.platform, item.user_id)}
                    aria-label={`Remove ${item.username} from shortlist`}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[var(--ink-faint)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--danger)]"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {sorted.length > 0 && (
          <footer className="border-t border-[var(--line)] p-4">
            <button
              type="button"
              onClick={clear}
              className="w-full rounded-[10px] border border-[var(--line)] py-2.5 text-sm font-semibold text-[var(--danger)] transition-colors hover:bg-[var(--surface-2)]"
            >
              Clear all
            </button>
          </footer>
        )}
      </aside>
    </div>
  );
}
