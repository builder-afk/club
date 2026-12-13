const STYLES = {
  approved: ['Live', 'bg-emerald-50 text-emerald-800 border-emerald-200'],
  pending: ['In review', 'bg-amber-50 text-amber-900 border-amber-200'],
  rejected: ['Needs changes', 'bg-red-50 text-red-800 border-red-200'],
} as const;

export function StatusBadge({ status }: { status: keyof typeof STYLES }) {
  const [label, cls] = STYLES[status];
  return <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${cls}`}>{label}</span>;
}
