import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="CyberShield AI home">
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/40 bg-ink-800 shadow-glow-cyan transition-transform duration-300 group-hover:scale-105">
        <ShieldCheck className="h-5.5 w-5.5 h-6 w-6 text-cyan-300" strokeWidth={2.2} />
        <span className="absolute inset-0 rounded-xl border border-cyan-300/20 animate-pulse-glow" />
      </span>
      {!compact && (
        <span className="font-display text-lg font-bold tracking-tight text-white">
          Cyber<span className="neon-text">Shield</span>{' '}
          <span className="text-cyan-300">AI</span>
        </span>
      )}
    </Link>
  );
}
