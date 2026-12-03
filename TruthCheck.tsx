import { useState } from 'react';
import { SearchCheck, Search, RotateCcw, ListChecks, ShieldQuestion, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '@/components/PageHeader';
import Notice from '@/components/Notice';
import DemoBadge from '@/components/DemoBadge';
import ScanLoader from '@/components/ScanLoader';
import { analyseTruth, type TruthResult, type TruthCategory } from '@/lib/truthEngine';
import { sleep } from '@/lib/sleep';
import { usePageTitle } from '@/hooks/usePageMeta';

type Status = 'idle' | 'loading' | 'done';

const CATEGORY_STYLES: Record<TruthCategory, { badge: string; icon: typeof CheckCircle2 }> = {
  'Potentially reliable': { badge: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300', icon: CheckCircle2 },
  'Needs verification': { badge: 'border-amber-400/50 bg-amber-500/15 text-amber-300', icon: HelpCircle },
  'Potentially misleading': { badge: 'border-rose-400/50 bg-rose-500/15 text-rose-300', icon: XCircle },
};

const SAMPLES = [
  'BREAKING: They don’t want you to know this! Scientists confirm that drinking lemon water cures all illnesses — share this before it gets deleted!!!',
  'According to a 2024 study published in the journal Nature, regular walking may reduce the risk of heart disease by up to 20 percent.',
  'A message circulating in our neighbourhood group says the local supermarket is giving away free vouchers this weekend to everyone who forwards the message.',
];

export default function TruthCheck() {
  usePageTitle('TruthCheck AI');
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [result, setResult] = useState<TruthResult | null>(null);

  const handleAnalyse = async () => {
    setError('');
    if (!text.trim()) {
      setError('Please paste a claim or piece of information first.');
      return;
    }
    if (text.trim().length < 12) {
      setError('That claim is too short to analyse — please paste the full post, headline or claim.');
      return;
    }
    setStatus('loading');
    setResult(null);
    await sleep(1900);
    setResult(analyseTruth(text));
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
        icon={<SearchCheck className="h-8 w-8" />}
        title="TruthCheck"
        highlight="AI"
        subtitle="Paste a claim, headline or post. This tool studies the wording for hallmarks of misinformation and teaches you how to verify it yourself."
      />

      <div className="mt-8 flex justify-center">
        <DemoBadge />
      </div>

      <div className="glass-card mt-8 p-6 sm:p-8">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Claim, headline or post</span>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            maxLength={2000}
            placeholder="Paste the claim or post you want to think about…"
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
            {status === 'loading' ? 'Reviewing…' : 'Review wording'}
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
                className="block w-full truncate rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-left text-xs text-slate-400 transition-colors hover:border-violet-400/40 hover:text-violet-200"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      </div>

      {status === 'loading' && (
        <div className="mt-8">
          <ScanLoader label="Reviewing wording" />
        </div>
      )}

      {status === 'done' && result && (
        <div className="mt-8 space-y-6 animate-fade-up">
          <div className="glass-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-xl font-semibold text-white">Wording assessment</h2>
              {(() => {
                const { badge, icon: Icon } = CATEGORY_STYLES[result.category];
                return (
                  <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-display font-semibold uppercase tracking-wider ${badge}`}>
                    <Icon className="h-4 w-4" />
                    {result.category}
                  </span>
                );
              })()}
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Misinformation hallmarks in wording</span>
                <span className="font-mono">{result.score}/100</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    result.category === 'Potentially misleading'
                      ? 'bg-rose-400'
                      : result.category === 'Needs verification'
                        ? 'bg-amber-400'
                        : 'bg-emerald-400'
                  }`}
                  style={{ width: `${Math.max(4, result.score)}%` }}
                />
              </div>
            </div>
            <p className="mt-5 leading-relaxed text-slate-300">{result.summary}</p>
          </div>

          {result.signals.length > 0 && (
            <div className="glass-card p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-white">
                <ShieldQuestion className="h-5 w-5 text-amber-300" />
                Signals found in the wording
              </h2>
              <ul className="mt-4 space-y-4">
                {result.signals.map((s) => (
                  <li key={s.title} className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                    <h3 className={`font-display font-medium ${s.weight > 0 ? 'text-amber-200' : 'text-emerald-200'}`}>
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{s.explanation}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="glass-card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-white">
              <ListChecks className="h-5 w-5 text-violet-300" />
              How to verify it yourself
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              No wording check — human or AI — can confirm a claim is true. Only independent verification with reliable
              sources can do that.
            </p>
            <ol className="mt-4 space-y-3">
              {result.checklist.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-violet-400/40 bg-violet-400/10 font-mono text-[10px] text-violet-200">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <Notice
            type="warning"
            message="This is an educational wording review by demo logic — not a fact-check. Nothing here has been verified against real sources, and a result of 'Potentially reliable' never means the information is true. Always verify with independent, reputable sources before believing or sharing anything. Want to sharpen the skill? Visit Cyber Academy."
          />
          <div className="text-center">
            <Link to="/academy" className="btn-secondary">
              Open Cyber Academy
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
