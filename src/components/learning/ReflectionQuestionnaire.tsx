import React, { useEffect, useState } from 'react';
import { CheckCircle2, ClipboardCheck, History, Sparkles } from 'lucide-react';
import { getReflectionQuestionsForTopic } from '../../data/seedExtras';
import type { HealthTopic, TopicReflectionResponse } from '../../types/health';

interface ReflectionQuestionnaireProps {
  topic: HealthTopic;
  existing?: TopicReflectionResponse;
  onSave: (answers: Record<string, string>) => Promise<void>;
  onOpenJournal?: () => void;
  title?: string;
}

export const ReflectionQuestionnaire: React.FC<ReflectionQuestionnaireProps> = ({
  topic,
  existing,
  onSave,
  onOpenJournal,
  title = 'Personal Reflection & Habit Check-In',
}) => {
  const questions = getReflectionQuestionsForTopic(topic);
  const [answers, setAnswers] = useState<Record<string, string>>(existing?.answers ?? {});
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    setAnswers(existing?.answers ?? {});
    setSavedNotice(false);
  }, [topic.id, existing?.updatedAt]);

  const answeredCount = questions.filter((q) => Boolean((answers[q.id] || '').trim())).length;
  const completionPct =
    questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 100;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(answers);
      setSavedNotice(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="rounded-3xl border border-emerald-200/80 bg-white/95 p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-emerald-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">
            <ClipboardCheck className="h-3.5 w-3.5" />
            Required Interactive Reflection
          </span>
          <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold text-slate-900">
            {title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Reflect thoughtfully on how <strong>{topic.title}</strong> applies to your daily routine. Your responses remain private to your profile.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 px-4 py-2 text-right">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
              Reflection Completion
            </div>
            <div className="text-lg font-extrabold text-emerald-900">{completionPct}%</div>
          </div>
          {existing && existing.history.length > 0 && (
            <button
              type="button"
              onClick={() => setShowHistory((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <History className="h-3.5 w-3.5" />
              Past Updates ({existing.history.length})
            </button>
          )}
        </div>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="mt-6 space-y-6">
        {questions.map((q, idx) => {
          const val = answers[q.id] || '';
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200/80 bg-[#FAF9F5] p-4 sm:p-5"
            >
              <label className="block text-sm font-bold text-slate-900">
                {idx + 1}. {q.prompt}
              </label>

              {q.type === 'choice' && q.options ? (
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt) => {
                    const selected = val === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [q.id]: opt,
                          }))
                        }
                        className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium transition ${
                          selected
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold shadow-sm'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300'
                        }`}
                      >
                        <span
                          className={`h-4 w-4 shrink-0 rounded-full border flex items-center justify-center ${
                            selected
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-slate-300'
                          }`}
                        >
                          {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <textarea
                  rows={3}
                  value={val}
                  onChange={(e) =>
                    setAnswers((prev) => ({
                      ...prev,
                      [q.id]: e.target.value,
                    }))
                  }
                  placeholder="Write your honest reflection or next tiny step..."
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                />
              )}
            </div>
          );
        })}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <span>You can revisit and update your reflection anytime as habits evolve.</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                Reflection saved & topic marked complete
              </span>
            )}
            {onOpenJournal && (
              <button
                type="button"
                onClick={onOpenJournal}
                className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-900 hover:bg-emerald-100"
              >
                Write in My Experience Journal
              </button>
            )}
            <button
              type="submit"
              disabled={saving || answeredCount === 0}
              className="rounded-xl bg-emerald-700 px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-emerald-800 disabled:opacity-50 transition"
            >
              {saving ? 'Saving...' : existing ? 'Update Reflection' : 'Save Reflection & Complete'}
            </button>
          </div>
        </div>
      </form>

      {showHistory && existing && existing.history.length > 0 && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Previous Reflection Snapshots
          </h3>
          {existing.history.map((snap) => (
            <div
              key={snap.updatedAt}
              className="rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-700 space-y-1"
            >
              <div className="font-semibold text-slate-500">
                Saved {new Date(snap.updatedAt).toLocaleString()}
              </div>
              {Object.entries(snap.answers).map(([qid, ans]) => (
                <div key={qid}>• {ans}</div>
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
