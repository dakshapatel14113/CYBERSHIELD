import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const STEPS = [
  'Parsing input safely…',
  'Scanning for known warning patterns…',
  'Weighing risk signals…',
  'Preparing educational feedback…',
];

export default function ScanLoader({ label = 'Analysing' }: { label?: string }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 450);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="glass-card animate-fade-up p-6 text-center" role="status" aria-live="polite">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/10">
        <ShieldCheck className="h-6 w-6 text-cyan-300 animate-pulse-glow" />
      </div>
      <p className="font-display font-semibold text-white">{label}…</p>
      <p className="mt-1 font-mono text-xs text-cyan-300">{STEPS[step]}</p>
      <div className="relative mx-auto mt-4 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-white/10">
        <div className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 animate-scan" />
      </div>
    </div>
  );
}
