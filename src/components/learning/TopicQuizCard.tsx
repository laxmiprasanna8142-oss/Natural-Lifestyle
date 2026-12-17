import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { getTopicQuizQuestions } from '../../data/seedExpertsAndFacts';
import type { HealthTopic, TopicQuizAttempt } from '../../types/health';

interface TopicQuizCardProps {
  topic: HealthTopic;
  existingAttempt?: TopicQuizAttempt;
  onSaveScore: (attempt: TopicQuizAttempt) => Promise<void>;
}

export const TopicQuizCard: React.FC<TopicQuizCardProps> = ({
  topic,
  existingAttempt,
  onSaveScore,
}) => {
  const questions = getTopicQuizQuestions(topic);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setPicked({});
    setSubmitted(false);
  }, [topic.id]);

  const answeredCount = Object.keys(picked).length;
  const correctCount = questions.filter((q) => picked[q.id] === q.correctIndex).length;
  const pct = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 100;

  const handleSubmit = async () => {
    setSubmitted(true);
    await onSaveScore({
      topicId: topic.id,
      topicTitle: topic.title,
      score: correctCount,
      total: questions.length,
      percentage: pct,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleRetake = () => {
    setPicked({});
    setSubmitted(false);
  };

  return (
    <section className="mac-glass rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/70 dark:border-slate-800 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 dark:bg-sky-950 px-3 py-1 text-xs font-bold text-sky-900 dark:text-sky-200">
            <HelpCircle className="h-3.5 w-3.5" />
            End-of-Lesson Mastery Quiz
          </span>
          <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Check Your Understanding
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Answer all {questions.length} questions below to calculate your quiz score and unlock explanations.
          </p>
        </div>

        {existingAttempt && (
          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/60 px-4 py-2 text-right">
            <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-300">
              Latest Recorded Score
            </div>
            <div className="text-lg font-extrabold text-emerald-950 dark:text-emerald-100">
              {existingAttempt.score} / {existingAttempt.total} ({existingAttempt.percentage}%)
            </div>
          </div>
        )}
      </div>

      <div className="space-y-5">
        {questions.map((q, idx) => {
          const choice = picked[q.id];
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/75 dark:bg-slate-900/75 p-4 space-y-3"
            >
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {idx + 1}. {q.question}
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oi) => {
                  const isPicked = choice === oi;
                  const isCorrect = oi === q.correctIndex;
                  return (
                    <button
                      key={`${q.id}-${oi}`}
                      type="button"
                      disabled={submitted}
                      onClick={() => setPicked((prev) => ({ ...prev, [q.id]: oi }))}
                      className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                        submitted && isCorrect
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 font-bold text-emerald-950 dark:text-emerald-100'
                          : submitted && isPicked && !isCorrect
                          ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200'
                          : isPicked
                          ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 font-semibold'
                          : 'border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-950/60 hover:border-emerald-400'
                      }`}
                    >
                      {submitted && isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      ) : submitted && isPicked ? (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                      ) : (
                        <span className="font-bold">{String.fromCharCode(65 + oi)}.</span>
                      )}
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 px-3 py-2 text-xs font-medium text-emerald-900 dark:text-emerald-200">
                  <strong>Why:</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {submitted ? (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 p-4">
          <div className="flex items-center gap-3">
            <Award className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
            <div>
              <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                Performance Summary: {correctCount} out of {questions.length} correct ({pct}%)
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                {pct >= 75
                  ? 'Wonderful comprehension! Your quiz score is saved to your personal dashboard.'
                  : 'Good review practice! Read the explanations above and retake whenever you wish.'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRetake}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-bold text-emerald-900 dark:text-emerald-200"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Retake Quiz
          </button>
        </div>
      ) : (
        <div className="flex justify-end">
          <button
            type="button"
            disabled={answeredCount < questions.length}
            onClick={() => void handleSubmit()}
            className="rounded-xl bg-emerald-700 px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-emerald-800 disabled:opacity-45"
          >
            Submit Quiz ({answeredCount}/{questions.length} answered)
          </button>
        </div>
      )}
    </section>
  );
};
