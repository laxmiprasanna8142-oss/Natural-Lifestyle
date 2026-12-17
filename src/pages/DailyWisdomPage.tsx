import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  HeartHandshake,
  Lightbulb,
  Share2,
  Sparkles,
} from 'lucide-react';
import { SiteNavbar } from '../components/layout/SiteNavbar';
import { useHealthData } from '../context/HealthDataContext';
import { getRotatingDailyTips } from '../data/seedExpertsAndFacts';
import type { DailyTip, TipDomain } from '../types/health';

export const DailyWisdomPage: React.FC = () => {
  const { dailyTips, learningState, toggleSavedTip } = useHealthData();
  const [filterDomain, setFilterDomain] = useState<'all' | TipDomain | 'saved'>('all');
  const [shareMsg, setShareMsg] = useState<string | null>(null);

  const rotating = useMemo(() => getRotatingDailyTips(dailyTips), [dailyTips]);

  const filteredTips = useMemo(() => {
    return dailyTips.filter((t) => {
      if (filterDomain === 'saved') return learningState.savedTipIds.includes(t.id);
      if (filterDomain === 'all') return true;
      return t.domain === filterDomain;
    });
  }, [dailyTips, filterDomain, learningState.savedTipIds]);

  const handleShareTip = async (tip: DailyTip) => {
    const body = `${tip.title}\n\n${tip.summary}\nHow to try: ${tip.howToImplement}\n— Natural Lifestyle Daily Wisdom`;
    try {
      if (navigator.share) {
        await navigator.share({ title: tip.title, text: body });
        setShareMsg('Tip shared!');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(body);
        setShareMsg('Tip copied to clipboard!');
      }
    } catch {
      setShareMsg('Unable to share right now.');
    }
    setTimeout(() => setShareMsg(null), 2500);
  };

  return (
    <div className="min-h-screen app-canvas text-slate-900 dark:text-slate-100">
      <SiteNavbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        <header className="mac-glass rounded-3xl p-6 sm:p-8 shadow-mac space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-1 text-xs font-bold text-emerald-900 dark:text-emerald-200">
                <Lightbulb className="h-3.5 w-3.5" />
                Daily Wisdom — Rotating Everyday Mastery
              </span>
              <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Today’s Featured Health, Study & Lifestyle Tips
              </h1>
            </div>
            {shareMsg && (
              <span className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white">
                {shareMsg}
              </span>
            )}
          </div>

          {/* Rotating Daily Trio */}
          <div className="grid gap-5 md:grid-cols-3 pt-2">
            {(
              [
                { label: 'Health Tip of the Day', icon: HeartHandshake, tip: rotating.health, accent: 'border-teal-300/70 dark:border-teal-700/60' },
                { label: 'Study Tip of the Day', icon: BookOpen, tip: rotating.study, accent: 'border-sky-300/70 dark:border-sky-700/60' },
                { label: 'Lifestyle Tip of the Day', icon: Sparkles, tip: rotating.lifestyle, accent: 'border-emerald-300/70 dark:border-emerald-700/60' },
              ] as const
            ).map(
              ({ label, icon: Icon, tip, accent }) =>
                tip && (
                  <article
                    key={label}
                    className={`rounded-3xl border ${accent} bg-white/80 dark:bg-slate-900/80 p-5 shadow-sm space-y-2.5`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        <Icon className="h-3.5 w-3.5" /> {label}
                      </span>
                      {tip.categoryTag && (
                        <span className="rounded-full bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 text-[10px] font-bold">
                          {tip.categoryTag}
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-base font-extrabold text-slate-900 dark:text-white">
                      {tip.title}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {tip.summary}
                    </p>
                    <div className="rounded-xl bg-slate-50/90 dark:bg-slate-950/60 p-3 text-[11px] space-y-1">
                      <p>
                        <strong>How to implement:</strong> {tip.howToImplement}
                      </p>
                      {tip.expectedBenefits && (
                        <p className="text-emerald-800 dark:text-emerald-300">
                          <strong>Benefit:</strong> {tip.expectedBenefits}
                        </p>
                      )}
                    </div>
                  </article>
                )
            )}
          </div>
        </header>

        {/* Browse All Tips Filter */}
        <section className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: `All Tips (${dailyTips.length})` },
              { id: 'health', label: 'Health Wisdom' },
              { id: 'study', label: 'Study Wisdom' },
              { id: 'lifestyle', label: 'Lifestyle Wisdom' },
              { id: 'saved', label: `Saved (${learningState.savedTipIds.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterDomain(tab.id)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                filterDomain === tab.id
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'mac-glass text-slate-700 dark:text-slate-200 hover:border-emerald-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </section>

        {/* Full Wisdom Grid */}
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTips.map((tip) => {
            const saved = learningState.savedTipIds.includes(tip.id);
            return (
              <article
                key={tip.id}
                className="mac-glass mac-card flex flex-col justify-between rounded-3xl p-5 shadow-sm space-y-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-900 dark:text-emerald-200">
                      {tip.domain} {tip.categoryTag ? `• ${tip.categoryTag}` : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => void toggleSavedTip(tip.id)}
                      aria-label={saved ? 'Unsave tip' : 'Save tip'}
                      className={`rounded-lg p-1.5 ${
                        saved ? 'text-rose-500' : 'text-slate-400 hover:text-emerald-600'
                      }`}
                    >
                      <Bookmark className="h-4 w-4 fill-current" />
                    </button>
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {tip.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {tip.summary}
                  </p>
                  <div className="rounded-2xl bg-white/70 dark:bg-slate-900/70 p-3 text-xs space-y-1.5 border border-slate-200/60 dark:border-slate-800">
                    <p>
                      <strong>Why it matters:</strong> {tip.whyItMatters}
                    </p>
                    <p>
                      <strong>How to try:</strong> {tip.howToImplement}
                    </p>
                    {tip.expectedBenefits && (
                      <p className="text-emerald-700 dark:text-emerald-300">
                        <strong>Expected benefit:</strong> {tip.expectedBenefits}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-slate-200/60 dark:border-slate-800 pt-3">
                  {tip.relatedTopicId ? (
                    <Link
                      to={`/present/${tip.relatedTopicId}`}
                      className="text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline"
                    >
                      Explore Full Lesson →
                    </Link>
                  ) : (
                    <span />
                  )}
                  <button
                    type="button"
                    onClick={() => void handleShareTip(tip)}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold hover:bg-white dark:hover:bg-slate-800"
                  >
                    <Share2 className="h-3.5 w-3.5" /> Share
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
};
