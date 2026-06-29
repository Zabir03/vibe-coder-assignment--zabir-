import { useState } from "react";

interface AvatarProps {
  src: string;
  name: string;
  size?: number;
  className?: string;
}

/** Profile image with a graceful initials fallback when the URL fails. */
export function Avatar({ src, name, size = 48, className = "" }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const style = { width: size, height: size } as const;

  if (failed || !src) {
    return (
      <div
        aria-hidden="true"
        style={style}
        className={`grid place-items-center rounded-full font-semibold text-[var(--accent-ink)] bg-[var(--accent-soft)] shrink-0 ${className}`}
      >
        <span style={{ fontSize: size * 0.36 }}>{initials || "?"}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${name}'s profile picture`}
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
      style={style}
      className={`rounded-full object-cover shrink-0 bg-[var(--surface-2)] ${className}`}
    />
  );
}
