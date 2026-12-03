import type { ReactNode } from 'react';

interface PageHeaderProps {
  icon: ReactNode;
  title: string;
  highlight: string;
  subtitle: string;
}

export default function PageHeader({ icon, title, highlight, subtitle }: PageHeaderProps) {
  return (
    <div className="animate-fade-up text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 shadow-glow-cyan">
        {icon}
      </div>
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
        {title} <span className="neon-text">{highlight}</span>
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">{subtitle}</p>
    </div>
  );
}
