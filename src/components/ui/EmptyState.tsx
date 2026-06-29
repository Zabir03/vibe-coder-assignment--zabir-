interface EmptyStateProps {
  title: string;
  body?: string;
  icon?: React.ReactNode;
}

export function EmptyState({ title, body, icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[14px] border border-dashed border-[var(--line-strong)] bg-[var(--surface)] px-6 py-14 text-center">
      <div className="mb-3 text-[var(--ink-faint)]">
        {icon ?? <DefaultIcon />}
      </div>
      <h3 className="text-base font-semibold text-[var(--ink)]">{title}</h3>
      {body && (
        <p className="mt-1 max-w-sm text-sm text-[var(--ink-soft)]">{body}</p>
      )}
    </div>
  );
}

function DefaultIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle
        cx="11"
        cy="11"
        r="7"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M16.5 16.5L21 21"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
