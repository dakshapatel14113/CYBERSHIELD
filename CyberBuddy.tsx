import { useState, useRef, useEffect } from 'react';
import { BotMessageSquare, Send, RotateCcw, Bot, User, Trash2 } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import DemoBadge from '@/components/DemoBadge';
import Notice from '@/components/Notice';
import { askBuddy, type BuddyAnswer } from '@/lib/buddyEngine';
import { sleep } from '@/lib/sleep';
import { usePageTitle } from '@/hooks/usePageMeta';

interface ChatEntry {
  id: number;
  role: 'user' | 'buddy';
  text: string;
  answer?: BuddyAnswer;
}

const SUGGESTED_QUESTIONS = [
  'What is phishing?',
  'How do I create a strong password?',
  'What is two-factor authentication?',
  'How can I spot a scam message?',
  'Someone is bullying me online — what do I do?',
  'How do I stay safe on social media?',
  'Is public Wi-Fi safe?',
  'My account was hacked — what do I do?',
];

const WELCOME_TEXT =
  'Hi, I am Cyber Buddy! Ask me anything about staying safe online — phishing, passwords, privacy, scams, cyberbullying or fake news. I will keep it simple and practical. Pick a suggested question below or type your own.';

let nextId = 1;

export default function CyberBuddy() {
  usePageTitle('AI Cyber Buddy');
  const [entries, setEntries] = useState<ChatEntry[]>([
    { id: nextId++, role: 'buddy', text: WELCOME_TEXT },
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [entries, thinking]);

  const send = async (raw?: string) => {
    const question = (raw ?? input).trim();
    setError('');
    if (!question) {
      setError('Please type a question first.');
      return;
    }
    if (question.length > 500) {
      setError('Please keep questions under 500 characters.');
      return;
    }
    setInput('');
    setEntries((prev) => [...prev, { id: nextId++, role: 'user', text: question }]);
    setThinking(true);
    await sleep(1100);
    const answer = askBuddy(question);
    setThinking(false);
    setEntries((prev) => [...prev, { id: nextId++, role: 'buddy', text: answer.answer, answer }]);
  };

  const resetChat = () => {
    setEntries([{ id: nextId++, role: 'buddy', text: WELCOME_TEXT }]);
    setError('');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        icon={<BotMessageSquare className="h-8 w-8" />}
        title="AI Cyber"
        highlight="Buddy"
        subtitle="A friendly assistant that answers your online-safety questions in simple, student-friendly language."
      />

      <div className="mt-8 flex justify-center">
        <DemoBadge />
      </div>

      <div className="glass-card mt-8 flex h-[560px] flex-col overflow-hidden">
        {/* Chat header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/10">
              <Bot className="h-5 w-5 text-cyan-300" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse-glow" />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-white">Cyber Buddy</p>
              <p className="text-xs text-emerald-300">Online — demo assistant</p>
            </div>
          </div>
          <button
            onClick={resetChat}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            New chat
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6">
          {entries.map((entry) =>
            entry.role === 'user' ? (
              <div key={entry.id} className="flex justify-end gap-3 animate-fade-up">
                <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-r from-cyan-500/25 to-sky-500/25 px-4 py-3 text-sm leading-relaxed text-white">
                  {entry.text}
                </div>
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5">
                  <User className="h-4 w-4 text-slate-300" />
                </span>
              </div>
            ) : (
              <div key={entry.id} className="flex gap-3 animate-fade-up">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/10">
                  <Bot className="h-4 w-4 text-cyan-300" />
                </span>
                <div className="max-w-[85%]">
                  <div className="rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-slate-200">
                    {entry.text}
                  </div>
                  {entry.answer && entry.answer.tips.length > 0 && (
                    <div className="mt-2 rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Quick tips</p>
                      <ul className="mt-2 space-y-1.5">
                        {entry.answer.tips.map((tip) => (
                          <li key={tip} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-300" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {entry.answer && entry.answer.related.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {entry.answer.related.map((q) => (
                        <button
                          key={q}
                          onClick={() => send(q)}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ),
          )}
          {thinking && (
            <div className="flex gap-3">
              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/10">
                <Bot className="h-4 w-4 text-cyan-300" />
              </span>
              <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] px-4 py-3.5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-cyan-300 animate-pulse-glow"
                    style={{ animationDelay: `${i * 0.25}s` }}
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="border-t border-white/10 bg-white/[0.03] px-4 py-4 sm:px-6">
          {error && (
            <div className="mb-3">
              <Notice type="error" message={error} onDismiss={() => setError('')} />
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder="Ask about phishing, passwords, privacy…"
              className="field flex-1"
              aria-label="Your question"
            />
            <button type="submit" disabled={thinking} className="btn-primary px-4" aria-label="Send message">
              <Send className="h-4 w-4" />
            </button>
          </form>
          <p className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-500">
            <Trash2 className="h-3 w-3" />
            Nothing you type is stored or sent to a server — this chat lives only on your screen.
          </p>
        </div>
      </div>

      {/* Suggested questions */}
      <div className="mt-8">
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-cyan-300">Suggested questions</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              onClick={() => send(q)}
              disabled={thinking}
              className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-slate-300 transition-all duration-200 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200 disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <Notice
          type="warning"
          message="Cyber Buddy is an educational demo with pre-written answers, not a live AI model and not professional advice. For emergencies, real threats, or anything involving your safety, contact a trusted adult, your local support line, or emergency services."
        />
      </div>
    </div>
  );
}
