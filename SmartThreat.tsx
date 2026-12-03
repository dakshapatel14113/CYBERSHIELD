import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Link2, MessageSquareText, Search, RotateCcw, Lightbulb, AlertTriangle, BookOpenCheck } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Notice from '@/components/Notice';
import DemoBadge from '@/components/DemoBadge';
import RiskBadge from '@/components/RiskBadge';
import ScanLoader from '@/components/ScanLoader';
import { analyseThreat, type ThreatResult } from '@/lib/threatEngine';
import { sleep } from '@/lib/sleep';
import { usePageTitle } from '@/hooks/usePageMeta';

type Tab = 'message' | 'url';
type Status = 'idle' | 'loading' | 'done';

const SAMPLE_MESSAGES = [
  'URGENT!!! Your bank account will be PERMANENTLY LOCKED within 24 hours. Click here to verify your login credentials now: http://secure-verify--login.xyz',
  'Congratulations!! You have been selected as a LUCKY WINNER of our monthly prize. Claim your reward by paying a small delivery fee via gift card today.',
  'Hi, this is Sarah from school. Are you coming to the study group on Friday? Please bring the notes from maths class.',
];

const SAMPLE_URLS = ['bit.ly/free-prize-claim', 'https://192.168.44.10/secure-login/verify-account', 'https://www.wikipedia.org'];

export default function SmartThreat() {
  usePageTitle('SmartThreat AI');
  const [tab, setTab] = useState<Tab>('message');
  const [message, setMessage] = useState('');
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [result, setResult] = useState<ThreatResult | null>(null);

  const value = tab === 'message' ? message : url;

  const handleAnalyse = async () => {
    setError('');
    if (!value.trim()) {
      setError(tab === 'message' ? 'Please paste a suspicious message first.' : 'Please enter a link to analyse.');
      return;
    }
    if (tab === 'url' && /\s/.test(url.trim())) {
      setError('A link cannot contain spaces. Paste only the web address itself.');
      return;
    }
    if (tab === 'message' && value.trim().length < 8) {
      setError('That message looks too short to analyse — please paste a longer one.');
      return;
    }
    setStatus('loading');
    setResult(null);
    await sleep(1900);
    setResult(analyseThreat(value, tab));
    setStatus('done');
  };

  const reset = () => {
    setMessage('');
    setUrl('');
    setResult(null);
    setStatus('idle');
    setError('');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        icon={<ShieldAlert className="h-8 w-8" />}
        title="SmartThreat"
        highlight="AI"
        subtitle="Paste a suspicious message or a link and get an educational risk assessment — what raised the warning and what you can do about it."
      />

      <div className="mt-8 flex justify-center">
        <DemoBadge />
      </div>

      <div className="glass-card mt-8 p-6 sm:p-8">
        {/* Tabs */}
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-ink-900/60 p-1.5">
          {(
            [
              { id: 'message' as Tab, label: 'Suspicious message', icon: MessageSquareText },
              { id: 'url' as Tab, label: 'Link / URL', icon: Link2 },
            ]
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => {
                setTab(id);
                setError('');
                setStatus('idle');
                setResult(null);
              }}
              className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                tab === id ? 'bg-cyan-500/20 text-cyan-200 shadow-glow-cyan' : 'text-slate-400 hover:text-white'
              }`}
              aria-pressed={tab === id}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {tab === 'message' ? (
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Suspicious message or email</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                maxLength={2000}
                placeholder="Paste the suspicious message, email or comment here…"
                className="field resize-y"
              />
              <span className="mt-1 block text-right text-xs text-slate-500">{message.length}/2000</span>
            </label>
          ) : (
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Link to analyse</span>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                maxLength={500}
                placeholder="e.g. bit.ly/free-prize-claim"
                className="field font-mono text-sm"
              />
              <span className="mt-1 block text-xs text-slate-500">The link is analysed as text only — nothing is opened or visited.</span>
            </label>
          )}
        </div>

        {error && (
          <div className="mt-4">
            <Notice type="error" message={error} onDismiss={() => setError('')} />
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button onClick={handleAnalyse} disabled={status === 'loading'} className="btn-primary flex-1 sm:flex-none">
            <Search className="h-4 w-4" />
            {status === 'loading' ? 'Analysing…' : 'Analyse'}
          </button>
          <button onClick={reset} className="btn-secondary" disabled={status === 'loading'}>
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>

        <div className="mt-6 border-t border-white/5 pt-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Try a sample</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(tab === 'message' ? SAMPLE_MESSAGES : SAMPLE_URLS).map((sample) => (
              <button
                key={sample}
                onClick={() => (tab === 'message' ? setMessage(sample) : setUrl(sample))}
                className="max-w-full truncate rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
              >
                {sample.length > 48 ? `${sample.slice(0, 48)}…` : sample}
              </button>
            ))}
          </div>
        </div>
      </div>

      {status === 'loading' && (
        <div className="mt-8">
          <ScanLoader label="Running educational demo analysis" />
        </div>
      )}

      {status === 'done' && result && (
        <div className="mt-8 space-y-6 animate-fade-up">
          {/* Result card */}
          <div className="glass-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-xl font-semibold text-white">Assessment result</h2>
              <RiskBadge level={result.risk} size="lg" />
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Warning-sign density</span>
                <span className="font-mono">{result.score}/100</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    result.risk === 'High' ? 'bg-rose-400' : result.risk === 'Medium' ? 'bg-amber-400' : 'bg-emerald-400'
                  }`}
                  style={{ width: `${Math.max(4, result.score)}%` }}
                />
              </div>
            </div>
            <p className="mt-5 leading-relaxed text-slate-300">{result.summary}</p>
          </div>

          {/* Findings */}
          <div className="glass-card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-white">
              <AlertTriangle className="h-5 w-5 text-amber-300" />
              Warning signs explained
            </h2>
            {result.findings.length === 0 ? (
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                No classic warning patterns were found. That is reassuring — but this demo only recognises known patterns,
                so always stay alert.
              </p>
            ) : (
              <ul className="mt-4 space-y-4">
                {result.findings.map((f) => (
                  <li key={f.title} className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                    <h3 className="font-display font-medium text-cyan-200">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{f.explanation}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Actions */}
          <div className="glass-card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-white">
              <Lightbulb className="h-5 w-5 text-cyan-300" />
              Recommended safety actions
            </h2>
            <ul className="mt-4 space-y-3">
              {result.actions.map((a) => (
                <li key={a} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300 shadow-glow-cyan" />
                  {a}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-sky-400/20 bg-sky-500/5 p-4">
              <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
              <p className="text-xs leading-relaxed text-sky-100/80">
                Want to recognise these signs yourself next time? Visit{' '}
                <Link to="/academy" className="underline decoration-dotted hover:text-white">
                  Cyber Academy
                </Link>{' '}
                for free lessons on phishing and scam-spotting.
              </p>
            </div>
          </div>

          {/* Disclaimer */}
          <Notice
            type="warning"
            message="This is an educational assessment generated by pattern-based demo logic — not a real AI model and not a guaranteed security scan. It may miss new tricks or flag harmless messages. When in doubt, verify through official channels and never share personal information."
          />
        </div>
      )}
    </div>
  );
}
