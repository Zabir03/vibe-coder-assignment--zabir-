import type { Platform } from "@/types";
import { PLATFORMS, getPlatformColor, getPlatformLabel } from "@/utils/platform";

interface PlatformFilterProps {
  selected: Platform;
  onChange: (platform: Platform) => void;
}

/** Segmented control for switching the active platform. */
export function PlatformFilter({ selected, onChange }: PlatformFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Platform"
      className="inline-flex rounded-[12px] border border-[var(--line)] bg-[var(--surface-2)] p-1"
    >
      {PLATFORMS.map((p) => {
        const active = selected === p;
        return (
          <button
            key={p}
            role="tab"
            aria-selected={active}
            type="button"
            onClick={() => onChange(p)}
            className={`relative flex items-center gap-2 rounded-[9px] px-4 py-2 text-sm font-medium transition-colors ${
              active
                ? "bg-[var(--surface)] text-[var(--ink)] shadow-[var(--shadow-sm)]"
                : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
            }`}
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full transition-opacity"
              style={{
                background: getPlatformColor(p),
                opacity: active ? 1 : 0.4,
              }}
            />
            {getPlatformLabel(p)}
          </button>
        );
      })}
    </div>
  );
}
