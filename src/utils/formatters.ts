/** Compact follower / metric formatting: 678546942 -> "678.5M". */
export function formatCompact(count: number | undefined): string {
  if (count === undefined || Number.isNaN(count)) return "—";
  if (count >= 1_000_000_000) return (count / 1_000_000_000).toFixed(1) + "B";
  if (count >= 1_000_000) return (count / 1_000_000).toFixed(1) + "M";
  if (count >= 1_000) return (count / 1_000).toFixed(1) + "K";
  return count.toLocaleString();
}

/**
 * Engagement rate is stored as a fraction (0.01425 = 1.43%).
 * The original code multiplied by 10000 in one place, which was a bug.
 */
export function formatEngagementRate(rate: number | undefined): string {
  if (rate === undefined || Number.isNaN(rate)) return "N/A";
  return (rate * 100).toFixed(2) + "%";
}

/** "678546942" followers -> "678.5M followers" for inline use. */
export function formatFollowersLabel(count: number): string {
  return `${formatCompact(count)} followers`;
}
