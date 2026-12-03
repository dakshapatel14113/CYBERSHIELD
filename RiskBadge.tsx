interface RiskBadgeProps {
  level: 'Low' | 'Medium' | 'High';
  size?: 'sm' | 'lg';
}

const config = {
  Low: { cls: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300 shadow-[0_0_18px_rgba(52,211,153,0.25)]' },
  Medium: { cls: 'border-amber-400/50 bg-amber-500/15 text-amber-300 shadow-[0_0_18px_rgba(251,191,36,0.25)]' },
  High: { cls: 'border-rose-400/50 bg-rose-500/15 text-rose-300 shadow-[0_0_18px_rgba(251,113,133,0.3)]' },
};

export default function RiskBadge({ level, size = 'sm' }: RiskBadgeProps) {
  const sizing = size === 'lg' ? 'px-4 py-1.5 text-base' : 'px-3 py-1 text-xs';
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border font-display font-semibold uppercase tracking-wider ${config[level].cls} ${sizing}`}
    >
      <span className="h-2 w-2 rounded-full bg-current animate-pulse-glow" />
      {level} risk
    </span>
  );
}
