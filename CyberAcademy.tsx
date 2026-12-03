import { useState, useEffect, useRef } from 'react';
import { GraduationCap, Clock, ChevronRight, CheckCircle2, XCircle, RotateCcw, Award, BookOpen } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import DemoBadge from '@/components/DemoBadge';
import Notice from '@/components/Notice';
import { LESSONS, LEVELS, type Lesson, type Level } from '@/data/lessons';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { usePageTitle } from '@/hooks/usePageMeta';
import { fetchProgress, saveProgress } from '@/lib/supabaseClient';

type View = 'list' | 'lesson' | 'quiz' | 'result';

const LEVEL_META: Record<Level, { badge: string; ring: string }> = {
  Beginner: { badge: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300', ring: 'bg-emerald-400' },
  Intermediate: { badge: 'border-amber-400/50 bg-amber-500/15 text-amber-300', ring: 'bg-amber-400' },
  Advanced: { badge: 'border-rose-400/50 bg-rose-500/15 text-rose-300', ring: 'bg-rose-400' },
};

export default function CyberAcademy() {
  usePageTitle('Cyber Academy');
  const [view, setView] = useState<View>('list');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [activeLevel, setActiveLevel] = useState<Level | 'All'>('All');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useLocalStorage<string[]>('cs-academy-completed', []);
  const [bestScores, setBestScores] = useLocalStorage<Record<string, number>>('cs-academy-scores', {});
  const [syncError, setSyncError] = useState(false);
  const loadedRef = useRef(false);

  // One-time load of saved progress from the database
  useEffect(() => {
    let cancelled = false;
    fetchProgress()
      .then((row) => {
        if (!cancelled && row) {
          if (Array.isArray(row.completed_lessons)) setCompleted(row.completed_lessons);
          if (row.quiz_scores && typeof row.quiz_scores === 'object') setBestScores(row.quiz_scores);
        }
      })
      .catch(() => {
        if (!cancelled) setSyncError(true);
      })
      .finally(() => {
        loadedRef.current = true;
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync progress to the database whenever it changes
  useEffect(() => {
    if (!loadedRef.current) return;
    const t = setTimeout(() => {
      saveProgress({ completed_lessons: completed, quiz_scores: bestScores }).catch(() => setSyncError(true));
    }, 600);
    return () => clearTimeout(t);
  }, [completed, bestScores]);

  const openLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setAnswers({});
    setScore(0);
    setView('lesson');
    window.scrollTo({ top: 0 });
  };

  const finishQuiz = () => {
    if (!activeLesson) return;
    const correct = activeLesson.quiz.reduce((n, q, i) => (answers[i] === q.answerIndex ? n + 1 : n), 0);
    setScore(correct);
    if (!completed.includes(activeLesson.id)) {
      setCompleted([...completed, activeLesson.id]);
    }
    const prevBest = bestScores[activeLesson.id];
    if (prevBest === undefined || correct > prevBest) {
      setBestScores({ ...bestScores, [activeLesson.id]: correct });
    }
    setView('result');
    window.scrollTo({ top: 0 });
  };

  const progress = Math.round((completed.length / LESSONS.length) * 100);
  const lessonsByLevel = LESSONS.filter((l) => activeLevel === 'All' || l.level === activeLevel);

  // ----- List view -----
  if (view === 'list') {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <PageHeader
          icon={<GraduationCap className="h-8 w-8" />}
          title="Cyber"
          highlight="Academy"
          subtitle="Structured lessons and quizzes from beginner to advanced. Learn at your pace, test yourself, and watch your progress grow."
        />

        <div className="mt-8 flex justify-center">
          <DemoBadge />
        </div>

        {syncError && (
          <div className="mt-6">
            <Notice
              type="warning"
              message="Your progress could not be synced right now, so it is saved only on this device. It will sync automatically once the connection is back."
            />
          </div>
        )}

        {/* Progress */}
        <div className="glass-card mt-8 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-white">
              <Award className="h-5 w-5 text-amber-300" />
              Your learning progress
            </h2>
            <span className="font-mono text-sm text-cyan-300">
              {completed.length}/{LESSONS.length} lessons completed
            </span>
          </div>
          <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 transition-all duration-700"
              style={{ width: `${Math.max(2, progress)}%` }}
            />
          </div>
          <p className="mt-2 text-right font-display text-sm font-semibold text-white">{progress}%</p>
        </div>

        {/* Level filter */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {(['All', ...LEVELS] as const).map((level) => (
            <button
              key={level}
              onClick={() => setActiveLevel(level)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                activeLevel === level
                  ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-glow-cyan'
                  : 'border-white/10 text-slate-400 hover:border-white/25 hover:text-white'
              }`}
            >
              {level}
            </button>
          ))}
        </div>

        {/* Lesson cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {lessonsByLevel.map((lesson) => {
            const isDone = completed.includes(lesson.id);
            const meta = LEVEL_META[lesson.level];
            return (
              <button
                key={lesson.id}
                onClick={() => openLesson(lesson)}
                className="glass-card glass-card-hover group flex flex-col p-6 text-left"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`rounded-full border px-3 py-0.5 text-xs font-semibold uppercase tracking-wider ${meta.badge}`}>
                    {lesson.level}
                  </span>
                  {isDone ? (
                    <span className="flex items-center gap-1 text-xs font-medium text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      Completed
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {lesson.minutes} min
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">{lesson.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-400">{lesson.summary}</p>
                {bestScores[lesson.id] !== undefined && (
                  <p className="mt-2 font-mono text-xs text-cyan-300">Best quiz score: {bestScores[lesson.id]}/{lesson.quiz.length}</p>
                )}
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="font-mono text-xs text-slate-500">
                    {lesson.topic} · {lesson.quiz.length} quiz questions
                  </span>
                  <span className="flex items-center gap-1 font-medium text-cyan-300 transition-transform duration-300 group-hover:translate-x-1">
                    Start
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const lesson = activeLesson!;

  // ----- Lesson view -----
  if (view === 'lesson') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <button onClick={() => setView('list')} className="text-sm text-slate-400 transition-colors hover:text-cyan-300">
          ← Back to lessons
        </button>
        <div className="mt-6 animate-fade-up">
          <div className="flex flex-wrap items-center gap-3">
            <span className={`rounded-full border px-3 py-0.5 text-xs font-semibold uppercase tracking-wider ${LEVEL_META[lesson.level].badge}`}>
              {lesson.level}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              {lesson.minutes} min read
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-500">
              <BookOpen className="h-3.5 w-3.5" />
              {lesson.topic}
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">{lesson.title}</h1>
          <p className="mt-3 text-slate-400">{lesson.summary}</p>

          <article className="glass-card mt-8 space-y-4 p-6 leading-relaxed text-slate-300 sm:p-8">
            {lesson.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </article>

          <div className="glass-card mt-6 border-cyan-400/20 p-6">
            <h2 className="font-display font-semibold text-cyan-200">Key takeaways</h2>
            <ul className="mt-3 space-y-2.5">
              {lesson.keyTakeaways.map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => setView('quiz')} className="btn-primary flex-1">
              Take the quiz
              <ChevronRight className="h-4 w-4" />
            </button>
            <button onClick={() => setView('list')} className="btn-secondary">
              Back to lessons
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ----- Quiz view -----
  if (view === 'quiz') {
    const allAnswered = lesson.quiz.every((_, i) => answers[i] !== undefined);
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <button onClick={() => setView('lesson')} className="text-sm text-slate-400 transition-colors hover:text-cyan-300">
          ← Back to lesson
        </button>
        <h1 className="mt-6 animate-fade-up font-display text-2xl font-bold text-white sm:text-3xl">
          Quiz: <span className="neon-text">{lesson.title}</span>
        </h1>

        <div className="mt-8 space-y-6">
          {lesson.quiz.map((q, qi) => (
            <div key={qi} className="glass-card p-6">
              <h2 className="font-display font-semibold text-white">
                <span className="mr-2 font-mono text-sm text-cyan-300">Q{qi + 1}.</span>
                {q.question}
              </h2>
              <div className="mt-4 space-y-2">
                {q.options.map((opt, oi) => {
                  const selected = answers[qi] === oi;
                  return (
                    <button
                      key={oi}
                      onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all duration-200 ${
                        selected
                          ? 'border-cyan-400/50 bg-cyan-400/10 text-white'
                          : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25 hover:bg-white/[0.05]'
                      }`}
                      aria-pressed={selected}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] ${
                          selected ? 'border-cyan-300 bg-cyan-400/20 text-cyan-200' : 'border-white/20 text-slate-500'
                        }`}
                      >
                        {String.fromCharCode(65 + oi)}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <button onClick={finishQuiz} disabled={!allAnswered} className="btn-primary mt-8 w-full sm:w-auto">
          {allAnswered ? 'See my score' : `Answer all questions (${Object.keys(answers).length}/${lesson.quiz.length})`}
        </button>
      </div>
    );
  }

  // ----- Result view -----
  const passed = score === lesson.quiz.length;
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="glass-card mt-6 animate-fade-up p-8 text-center sm:p-10">
        <div
          className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full border ${
            passed ? 'border-emerald-400/50 bg-emerald-500/15' : 'border-amber-400/50 bg-amber-500/15'
          }`}
        >
          <Award className={`h-10 w-10 ${passed ? 'text-emerald-300' : 'text-amber-300'}`} />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
          Your score: <span className="neon-text">{score}/{lesson.quiz.length}</span>
        </h1>
        <p className="mx-auto mt-3 max-w-md text-slate-400">
          {passed
            ? 'Perfect score! You have mastered this lesson. It now counts toward your Cyber Academy progress.'
            : 'Good effort! Review the explanations below, revisit the lesson if needed, and try again for a perfect score.'}
        </p>
        <p className="mt-2 font-display text-sm text-cyan-300">
          Academy progress: {completed.length}/{LESSONS.length} lessons completed
        </p>
        {bestScores[lesson.id] !== undefined && (
          <p className="mt-1 font-mono text-xs text-slate-500">Best score for this lesson: {bestScores[lesson.id]}/{lesson.quiz.length}</p>
        )}
      </div>

      <div className="mt-6 space-y-4">
        {lesson.quiz.map((q, qi) => {
          const correct = answers[qi] === q.answerIndex;
          return (
            <div key={qi} className="glass-card p-6">
              <div className="flex items-start gap-3">
                {correct ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
                )}
                <div>
                  <h2 className="font-display font-medium text-white">{q.question}</h2>
                  <p className="mt-1.5 text-sm text-slate-400">
                    Your answer: <span className={correct ? 'text-emerald-300' : 'text-rose-300'}>{q.options[answers[qi]]}</span>
                    {!correct && (
                      <>
                        {' '}· Correct: <span className="text-emerald-300">{q.options[q.answerIndex]}</span>
                      </>
                    )}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{q.explanation}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          onClick={() => {
            setAnswers({});
            setView('quiz');
            window.scrollTo({ top: 0 });
          }}
          className="btn-secondary flex-1"
        >
          <RotateCcw className="h-4 w-4" />
          Retake quiz
        </button>
        <button
          onClick={() => {
            setView('list');
            window.scrollTo({ top: 0 });
          }}
          className="btn-primary flex-1"
        >
          Back to lessons
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
