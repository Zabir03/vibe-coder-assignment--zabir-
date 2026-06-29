import type { Platform } from "@/types";
import { getPlatformColor, getPlatformLabel } from "@/utils/platform";

interface PlatformPillProps {
  platform: Platform;
  className?: string;
}

/** Small labelled chip with the platform's brand-colour dot. */
export function PlatformPill({ platform, className = "" }: PlatformPillProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-soft)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-full"
        style={{ background: getPlatformColor(platform) }}
      />
      {getPlatformLabel(platform)}
    </span>
  );
}
