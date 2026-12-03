import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  HeartHandshake,
  Lock,
  SearchCheck,
  GraduationCap,
  BotMessageSquare,
  ArrowRight,
  Sparkles,
  BrainCircuit,
  ShieldCheck,
  Users,
  BookOpenCheck,
  EyeOff,
  Compass,
  Rocket,
  Fingerprint,
} from 'lucide-react';

import { usePageTitle } from '@/hooks/usePageMeta';
import Shield3D from '@/components/Shield3D';
import TiltCard from '@/components/TiltCard';

const FEATURES = [
  {
    to: '/smartthreat',
    icon: ShieldAlert,
    title: 'SmartThreat AI',
    description:
      'Paste a suspicious message or link and get an educational risk level with plain-language warning signs and safety actions.',
    accent: 'from-cyan-400 to-sky-500',
  },
  {
    to: '/kindness',
    icon: HeartHandshake,
    title: 'Kindness Guardian',
    description:
      'Check a conversation for bullying or harmful language and receive kind, constructive ways to respond.',
    accent: 'from-emerald-400 to-teal-500',
  },
  {
    to: '/privacy',
    icon: Lock,
    title: 'Privacy Shield',
    description:
      'Work through an interactive privacy checklist and get a personal data-protection score with tips to improve it.',
    accent: 'from-sky-400 to-blue-500',
  },
  {
    to: '/truthcheck',
    icon: SearchCheck,
    title: 'TruthCheck AI',
    description:
      'Analyse the wording of a claim or post for misinformation hallmarks and learn how to verify it yourself.',
    accent: 'from-violet-400 to-purple-500',
  },
  {
    to: '/academy',
    icon: GraduationCap,
    title: 'Cyber Academy',
    description:
      'Learn through beginner to advanced lessons and quizzes on phishing, passwords, privacy, scams and more.',
    accent: 'from-amber-400 to-orange-500',
  },
  {
    to: '/buddy',
    icon: BotMessageSquare,
    title: 'AI Cyber Buddy',
    description:
      'Chat with a friendly demo assistant that answers your online-safety questions in simple, student-friendly language.',
    accent: 'from-pink-400 to-rose-500',
  },
];

const STEPS = [
  {
    icon: Compass,
    title: '1. Explore the tools',
    text: 'Pick any feature from the navigation — every tool works instantly, right in your browser, with no sign-up.',
  },
  {
    icon: Sparkles,
    title: '2. Practise on real examples',
    text: 'Paste a suspicious message, check a conversation, or take a lesson. Clear demo analysis explains every warning sign.',
  },
  {
    icon: Rocket,
    title: '3. Build real-world habits',
    text: 'Apply the suggested safety actions daily: stronger passwords, calmer replies, verified information, safer sharing.',
  },
];

const REASONS = [
  {
    icon: BrainCircuit,
    title: 'Educational by design',
    text: 'Every analysis is clearly labelled as a demo that teaches you what to look for — we never pretend simulated results are real security scans.',
  },
  {
    icon: Users,
    title: 'Made for everyone',
    text: 'Simple language for students and everyday internet users. No jargon, no fear tactics — just practical safety skills.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety-first principles',
    text: 'We never access your messages, contacts or browsing history, and we do not collect sensitive personal information.',
  },
  {
    icon: BookOpenCheck,
    title: 'Learn by doing',
    text: 'Interactive lessons, quizzes and checklists turn knowledge into habits you keep for life.',
  },
  {
    icon: EyeOff,
    title: 'Private by default',
    text: 'Everything you type stays on your device. Nothing you analyse here is sent to a server or stored by us.',
  },
  {
    icon: Fingerprint,
    title: 'Free to use',
    text: 'All six features are completely free. No subscriptions, no paid upgrades, no hidden costs.',
  },
];

export default function Home() {
  usePageTitle('Home');

  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/5 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              AI-powered digital safety education
            </span>
            <h1 className="mx-auto mt-6 max-w-4xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl lg:mx-0">
              Your Digital World. <span className="neon-text">Your Protection.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg lg:mx-0">
              CyberShield AI teaches students and everyday internet users to recognise online threats, protect their privacy
              and use the internet responsibly — through six interactive, easy-to-use safety tools.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <Link to="/academy" className="btn-primary w-full sm:w-auto">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/smartthreat" className="btn-secondary w-full sm:w-auto">
                Explore Features
                <ShieldAlert className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <Shield3D />
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-4 font-display">
          {[
            { value: '6', label: 'Safety tools' },
            { value: '18+', label: 'Lessons & quizzes' },
            { value: '100%', label: 'Free & private' },
          ].map((stat) => (
            <div key={stat.label} className="glass-card px-4 py-5">
              <p className="neon-text text-2xl font-bold sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Six tools. <span className="neon-text">One shield.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            Each feature works on its own page and gives you a hands-on way to build a specific safety skill.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ to, icon: Icon, title, description, accent }) => (
            <TiltCard key={to} className="glass-card glass-card-hover group flex flex-col p-6">
              <Link to={to} className="flex flex-1 flex-col">
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${accent} shadow-glow-cyan transition-transform duration-300 group-hover:scale-110`}
                  style={{ transform: 'translateZ(30px)' }}
                >
                  <Icon className="h-6 w-6 text-ink-950" strokeWidth={2.2} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white" style={{ transform: 'translateZ(20px)' }}>
                  {title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-transform duration-300 group-hover:translate-x-1">
                  Open tool
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            How it <span className="neon-text">works</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">Three simple steps from curious to confidently safe online.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <TiltCard key={title} max={6} className="glass-card relative p-6">
              <span className="absolute right-5 top-4 font-display text-5xl font-bold text-white/5">{`0${i + 1}`}</span>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* Why CyberShield AI */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="glass-card relative overflow-hidden p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-500/10 blur-[90px]" />
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Why <span className="neon-text">CyberShield AI?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-400">
              Built on honesty, privacy and education — the way a safety tool should be.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map(({ icon: Icon, title, text }) => (
              <TiltCard key={title} max={7} className="rounded-xl border border-white/5 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-cyan-400/30">
                <Icon className="h-5 w-5 text-cyan-300" style={{ transform: 'translateZ(18px)' }} />
                <h3 className="mt-3 font-display font-semibold text-white" style={{ transform: 'translateZ(14px)' }}>{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{text}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Ready to level up your <span className="neon-text">digital safety?</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-400">
          Start with a lesson, run a demo check, or just ask Cyber Buddy a question. It is all free.
        </p>
        <Link to="/academy" className="btn-primary mt-8">
          Get Started
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
