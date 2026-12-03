import type { ReactNode } from 'react';

export default function DemoBadge({ className = '' }: { className?: ReactNode extends never ? never : string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-amber-200 ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-amber-300 animate-pulse-glow" />
      Educational demo analysis
    </span>
  );
}
