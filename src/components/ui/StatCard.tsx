interface StatCardProps {
  label: string;
  value: string | number;
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-3.5">
      <dt className="text-xs font-medium uppercase tracking-wide text-[var(--ink-faint)]">
        {label}
      </dt>
      <dd className="mt-1 text-lg font-bold text-[var(--ink)]">{value}</dd>
    </div>
  );
}
