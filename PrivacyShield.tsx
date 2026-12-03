import { useState, useRef, useEffect } from 'react';
import { Lock, ShieldCheck, RotateCcw, EyeOff, KeyRound, Share2, Database, AlertTriangle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import DemoBadge from '@/components/DemoBadge';
import Notice from '@/components/Notice';
import { usePageTitle } from '@/hooks/usePageMeta';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { fetchProgress, saveProgress } from '@/lib/supabaseClient';

interface ChecklistItem {
  id: string;
  section: string;
  label: string;
  points: number;
  tip: string;
}

const ITEMS: ChecklistItem[] = [
  {
    id: 'p1',
    section: 'Personal information',
    label: 'I never post my full name, address, school or phone number publicly',
    points: 10,
    tip: 'Details like your school name or house number let strangers build a picture of who you are and where you are.',
  },
  {
    id: 'p2',
    section: 'Personal information',
    label: 'I turn off location tags on my photos and posts',
    points: 8,
    tip: 'Location tags can reveal your home, school and daily routine — even in a single photo.',
  },
  {
    id: 'p3',
    section: 'Personal information',
    label: 'I do not share my daily routine or live location online',
    points: 8,
    tip: 'Posting "away on holiday" or live location tells people exactly when your home is empty.',
  },
  {
    id: 'w1',
    section: 'Password safety',
    label: 'I use a unique password for each important account',
    points: 12,
    tip: 'Password reuse means one leaked password can unlock many of your accounts.',
  },
  {
    id: 'w2',
    section: 'Password safety',
    label: 'My passwords are long passphrases (12+ characters)',
    points: 12,
    tip: 'Length beats complexity: three random words are stronger and easier to remember than "P@ss1!".',
  },
  {
    id: 'w3',
    section: 'Password safety',
    label: 'I have turned on two-factor authentication where possible',
    points: 12,
    tip: '2FA stops most account takeovers even when a password leaks.',
  },
  {
    id: 'w4',
    section: 'Password safety',
    label: 'I never share passwords or one-time codes with anyone',
    points: 8,
    tip: 'No real support agent, teacher or friend needs your password or a verification code.',
  },
  {
    id: 's1',
    section: 'Social media',
    label: 'My profiles are set to private / friends-only',
    points: 10,
    tip: 'Default settings usually share the most. Take five minutes to review them.',
  },
  {
    id: 's2',
    section: 'Social media',
    label: 'I only accept friend or follow requests from people I know in real life',
    points: 8,
    tip: 'Fake profiles often use attractive photos and mutual friends to seem real.',
  },
  {
    id: 's3',
    section: 'Social media',
    label: 'I think before posting: would this be okay if everyone saw it?',
    points: 8,
    tip: 'Posts can be screenshotted and never truly deleted. Post what you would be proud of in ten years.',
  },
  {
    id: 'd1',
    section: 'Data & devices',
    label: 'I review app permissions (location, camera, contacts) regularly',
    points: 8,
    tip: 'Does that puzzle game really need your contacts? Revoke anything an app does not need.',
  },
  {
    id: 'd2',
    section: 'Data & devices',
    label: 'I keep my devices and apps updated',
    points: 8,
    tip: 'Updates patch security holes that attackers actively use.',
  },
];

const SECTION_ORDER = ['Personal information', 'Password safety', 'Social media', 'Data & devices'];

const RISKS = [
  {
    icon: EyeOff,
    title: 'Identity theft',
    text: 'With enough small details — name, birthday, school, pet names — a fraudster can impersonate you or guess your security questions.',
  },
  {
    icon: Share2,
    title: 'Stalking & unwanted contact',
    text: 'Location tags and routine posts reveal where to find you physically, and when you are alone or away.',
  },
  {
    icon: Database,
    title: 'Data trails that never expire',
    text: 'Everything you post can be copied, saved and resurfaced years later — by strangers, bullies or future employers.',
  },
  {
    icon: KeyRound,
    title: 'Account takeovers',
    text: 'Weak or reused passwords let criminals break into accounts, lock you out and message people as you.',
  },
];

function getScoreBand(checkedCount: number, totalPoints: number) {
  const pct = checkedCount === 0 ? 0 : Math.round((totalPoints / 100) * 100);
  if (pct >= 80)
    return {
      label: 'Strong shield',
      colour: 'bg-emerald-400',
      badge: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300',
      message: 'Excellent habits! Your privacy foundation is solid. Revisit this checklist now and then — settings and apps change.',
    };
  if (pct >= 50)
    return {
      label: 'Getting there',
      colour: 'bg-amber-400',
      badge: 'border-amber-400/50 bg-amber-500/15 text-amber-300',
      message: 'Good progress! A few unchecked boxes are leaving doors slightly open. Work through the tips below to level up.',
    };
  if (pct >= 20)
    return {
      label: 'Needs attention',
      colour: 'bg-orange-400',
      badge: 'border-orange-400/50 bg-orange-500/15 text-orange-300',
      message: 'Several important protections are missing. Start with the highest-point tips — they protect you the most.',
    };
  return {
    label: 'Not started',
    colour: 'bg-rose-400',
    badge: 'border-rose-400/50 bg-rose-500/15 text-rose-300',
    message: 'Tick the habits you already have — then try adding one new one each week. Small steps add up to a strong shield.',
  };
}

export default function PrivacyShield() {
  usePageTitle('Privacy Shield');
  const [checked, setChecked] = useLocalStorage<string[]>('cs-privacy-checklist', []);
  const [showTips, setShowTips] = useState(false);
  const [syncError, setSyncError] = useState(false);
  const firstRender = useRef(true);

  // One-time load from the database (falls back silently to local state on failure)
  useEffect(() => {
    let cancelled = false;
    fetchProgress()
      .then((row) => {
        if (!cancelled && row && Array.isArray(row.privacy_checklist)) {
          setChecked(row.privacy_checklist);
        }
      })
      .catch(() => {
        if (!cancelled) setSyncError(true);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync to the database whenever the checklist changes
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const t = setTimeout(() => {
      saveProgress({ privacy_checklist: checked }).catch(() => setSyncError(true));
    }, 600);
    return () => clearTimeout(t);
  }, [checked]);

  const toggle = (id: string) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]));
  };

  const checkedItems = ITEMS.filter((i) => checked.includes(i.id));
  const points = checkedItems.reduce((sum, i) => sum + i.points, 0);
  const maxPoints = ITEMS.reduce((sum, i) => sum + i.points, 0);
  const score = Math.round((points / maxPoints) * 100);
  const band = getScoreBand(checkedItems.length, points);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        icon={<Lock className="h-8 w-8" />}
        title="Privacy"
        highlight="Shield"
        subtitle="An interactive privacy checklist for your everyday habits. Tick what you already do and get a personal data-protection score with practical tips."
      />

      <div className="mt-8 flex justify-center">
        <DemoBadge />
      </div>

      {/* Risks */}
      <section className="mt-10">
        <h2 className="font-display text-lg font-semibold text-white">Why personal information matters</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
          Every detail you share is a piece of a puzzle. Alone it may seem harmless — together, the pieces can identify
          you, locate you, or let someone pretend to be you.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {RISKS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="glass-card glass-card-hover p-5">
              <Icon className="h-5 w-5 text-cyan-300" />
              <h3 className="mt-2.5 font-display font-semibold text-white">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Checklist */}
      <section className="glass-card mt-10 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-white">Your privacy habits</h2>
          <button
            onClick={() => setChecked([])}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear all
          </button>
        </div>

        <div className="mt-6 space-y-8">
          {SECTION_ORDER.map((section) => (
            <div key={section}>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-cyan-300">{section}</h3>
              <div className="mt-3 space-y-2">
                {ITEMS.filter((i) => i.section === section).map((item) => {
                  const isChecked = checked.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all duration-200 ${
                        isChecked
                          ? 'border-cyan-400/40 bg-cyan-400/10'
                          : 'border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.05]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggle(item.id)}
                        className="mt-1 h-4 w-4 shrink-0 accent-cyan-400"
                      />
                      <span>
                        <span className={`block text-sm leading-relaxed ${isChecked ? 'text-white' : 'text-slate-300'}`}>
                          {item.label}
                        </span>
                        {isChecked && <span className="mt-1 block text-xs leading-relaxed text-cyan-200/80">{item.tip}</span>}
                      </span>
                      <span className="ml-auto shrink-0 rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-500">
                        +{item.points}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Score */}
      <section className="glass-card mt-8 p-6 sm:p-8">
        <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-white">
          <ShieldCheck className="h-5 w-5 text-cyan-300" />
          Your data-protection score
        </h2>
        <div className="mt-6 flex items-center gap-6">
          <div className="relative h-28 w-28 shrink-0">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke={band.colour}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${(score / 100) * 264} 264`}
                className="transition-all duration-700"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-2xl font-bold text-white">{score}</span>
            </div>
          </div>
          <div>
            <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-display text-xs font-semibold uppercase tracking-wider ${band.badge}`}>
              <span className="h-2 w-2 rounded-full bg-current animate-pulse-glow" />
              {band.label}
            </span>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{band.message}</p>
          </div>
        </div>
        <div className="mt-6">
          <button onClick={() => setShowTips((v) => !v)} className="btn-secondary text-sm">
            {showTips ? 'Hide tips for unticked habits' : 'Show tips for unticked habits'}
          </button>
        </div>
        {showTips && (
          <ul className="mt-4 space-y-3 animate-fade-up">
            {ITEMS.filter((i) => !checked.includes(i.id)).map((item) => (
              <li key={item.id} className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-4">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>
                  <span className="block text-sm font-medium text-slate-200">{item.label}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-slate-400">{item.tip}</span>
                </span>
              </li>
            ))}
            {checkedItems.length === ITEMS.length && (
              <li className="text-sm text-emerald-300">All habits ticked — your shield is fully charged!</li>
            )}
          </ul>
        )}
      </section>

      <div className="mt-8">
        {syncError && (
          <div className="mb-4">
            <Notice
              type="warning"
              message="Your checklist could not be synced right now, so it is saved only on this device. It will sync automatically once the connection is back."
            />
          </div>
        )}
        <Notice
          type="warning"
          message="This score is an educational reflection of the habits you ticked — it is not an actual security audit and cannot see your accounts, devices or settings. Your ticked habits are stored anonymously (a random key generated in your browser — no name, email or personal details) so you can pick up where you left off."
        />
      </div>
    </div>
  );
}
