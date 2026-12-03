import { useState } from 'react';
import { HeartHandshake, MessageCircleHeart, Search, RotateCcw, Sparkles, HandHeart } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Notice from '@/components/Notice';
import DemoBadge from '@/components/DemoBadge';
import ScanLoader from '@/components/ScanLoader';
import { analyseKindness, type KindnessResult, type KindnessLevel } from '@/lib/kindnessEngine';
import { sleep } from '@/lib/sleep';
import { usePageTitle } from '@/hooks/usePageMeta';

type Status = 'idle' | 'loading' | 'done';

const LEVEL_STYLES: Record<KindnessLevel, { badge: string; label: string }> = {
  Supportive: { badge: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300', label: 'Supportive' },
  Worrying: { badge: 'border-amber-400/50 bg-amber-500/15 text-amber-300', label: 'Worrying' },
  Harmful: { badge: 'border-rose-400/50 bg-rose-500/15 text-rose-300', label: 'Harmful' },
};

const SAMPLES = [
  'Nobody wants you in this group anyway. Everyone thinks you are a loser. Stop crying about it lol.',
  'Hey, thanks for helping me with homework yesterday! You are a lifesaver. Are you okay after the test?',
  'If you do not send me your notes I will tell everyone your secret. Think about it.',
];

export default function KindnessGuardian() {
  usePageTitle('Kindness Guardian');
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [result, setResult] = useState<KindnessResult | null>(null);

  const handleAnalyse = async () => {
    setError('');
    if (!text.trim()) {
      setError('Please paste a message or conversation first.');
      return;
    }
    if (text.trim().length < 8) {
      setError('That text is too short to analyse — please paste a longer message or conversation.');
      return;
    }
    setStatus('loading');
    setResult(null);
    await sleep(1900);
    setResult(analyseKindness(text));
    setStatus('done');
  };

  const reset = () => {
    setText('');
    setResult(null);
    setStatus('idle');
    setError('');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        icon={<HeartHandshake className="h-8 w-8" />}
        title="Kindness"
        highlight="Guardian"
        subtitle="Check a message or conversation for bullying, harassment or hurtful language — and get kind, constructive ways to respond."
      />

      <div className="mt-8 flex justify-center">
        <DemoBadge />
      </div>

      <div className="glass-card mt-8 p-6 sm:p-8">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Message or online conversation</span>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            maxLength={2000}
            placeholder="Paste the message or conversation here…"
            className="field resize-y"
          />
          <span className="mt-1 block text-right text-xs text-slate-500">{text.length}/2000</span>
        </label>

        {error && (
          <div className="mt-4">
            <Notice type="error" message={error} onDismiss={() => setError('')} />
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button onClick={handleAnalyse} disabled={status === 'loading'} className="btn-primary flex-1 sm:flex-none">
            <Search className="h-4 w-4" />
            {status === 'loading' ? 'Checking…' : 'Check the message'}
          </button>
          <button onClick={reset} className="btn-secondary" disabled={status === 'loading'}>
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>

        <div className="mt-6 border-t border-white/5 pt-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Try a sample</p>
          <div className="mt-2 space-y-2">
            {SAMPLES.map((sample, i) => (
              <button
                key={i}
                onClick={() => setText(sample)}
                className="block w-full truncate rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-left text-xs text-slate-400 transition-colors hover:border-emerald-400/40 hover:text-emerald-200"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      </div>

      {status === 'loading' && (
        <div className="mt-8">
          <ScanLoader label="Checking with Kindness Guardian" />
        </div>
      )}

      {status === 'done' && result && (
        <div className="mt-8 space-y-6 animate-fade-up">
          <div className="glass-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-xl font-semibold text-white">Tone of this conversation</h2>
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-display font-semibold uppercase tracking-wider ${LEVEL_STYLES[result.level].badge}`}
              >
                <span className="h-2 w-2 rounded-full bg-current animate-pulse-glow" />
                {LEVEL_STYLES[result.level].label}
              </span>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Hurtful-language signals</span>
                <span className="font-mono">{result.score}/100</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    result.level === 'Harmful' ? 'bg-rose-400' : result.level === 'Worrying' ? 'bg-amber-400' : 'bg-emerald-400'
                  }`}
                  style={{ width: `${Math.max(4, result.score)}%` }}
                />
              </div>
            </div>
            <p className="mt-5 leading-relaxed text-slate-300">{result.summary}</p>
          </div>

          {result.flags.length > 0 && (
            <div className="glass-card p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-white">
                <HandHeart className="h-5 w-5 text-rose-300" />
                Language worth a second look
              </h2>
              <ul className="mt-4 space-y-4">
                {result.flags.map((f, i) => (
                  <li key={i} className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                    <p className="font-display font-medium text-rose-200">{f.kind}</p>
                    {f.quote && <p className="mt-1 font-mono text-xs text-slate-500">“{f.quote}”</p>}
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{f.why}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="glass-card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-white">
              <Sparkles className="h-5 w-5 text-emerald-300" />
              Constructive next steps
            </h2>
            <ul className="mt-4 space-y-3">
              {result.suggestions.map((s) => (
                <li key={s} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-4">
              <MessageCircleHeart className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
              <p className="text-xs leading-relaxed text-emerald-100/80">{result.supportNote}</p>
            </div>
          </div>

          <Notice
            type="warning"
            message="This is an educational demo that highlights potentially harmful wording — it is not a real AI model and cannot understand context like a person can. Jokes between friends can look harsh out of context, and cruelty can hide behind polite words. If anyone is in danger, contact a trusted adult or your local emergency number."
          />
        </div>
      )}
    </div>
  );
}
