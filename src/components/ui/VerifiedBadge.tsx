interface VerifiedBadgeProps {
  verified: boolean;
  size?: number;
}

/** Accessible verified tick. Renders nothing for unverified accounts. */
export function VerifiedBadge({ verified, size = 16 }: VerifiedBadgeProps) {
  if (!verified) return null;
  return (
    <svg
      role="img"
      aria-label="Verified account"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="inline-block align-text-bottom shrink-0"
    >
      <path
        d="M12 1.5l2.4 1.8 3-.2 1 2.8 2.6 1.5-.9 2.9.9 2.9-2.6 1.5-1 2.8-3-.2L12 22.5l-2.4-1.8-3 .2-1-2.8L3 16.6l.9-2.9L3 10.8l2.6-1.5 1-2.8 3 .2L12 1.5z"
        fill="#1d9bf0"
      />
      <path
        d="M9.8 15.2l-2.6-2.6 1.2-1.2 1.4 1.4 4-4 1.2 1.2-5.2 5.2z"
        fill="#fff"
      />
    </svg>
  );
}
