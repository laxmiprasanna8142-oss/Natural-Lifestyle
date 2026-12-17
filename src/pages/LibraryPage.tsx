import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ClipboardCheck,
  Play,
  Search,
  Sparkles,
  Tv,
} from 'lucide-react';
import { CategoryIcon } from '../components/brand/CategoryIcon';
import { SiteNavbar } from '../components/layout/SiteNavbar';
import { useHealthData } from '../context/HealthDataContext';
import type { LearningDomain } from '../types/health';

interface LibraryPageProps {
  domain: LearningDomain;
}

export const LibraryPage: React.FC<LibraryPageProps> = ({ domain }) => {
  const { categories, publishedTopics, learningState } = useHealthData();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const domainCategories = useMemo(
    () => categories.filter((c) => c.domain === domain),
    [categories, domain]
  );

  const domainTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedTopics.filter((t) => {
      if ((t.domain || 'health') !== domain) return false;
      if (selectedCategoryId !== 'all' && t.categoryId !== selectedCategoryId) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q)
      );
    });
  }, [publishedTopics, domain, selectedCategoryId, searchQuery]);

  const completedInDomain = domainTopics.filter((t) =>
    learningState.completedTopicIds.includes(t.id)
  ).length;

  return (
    <div className="min-h-screen app-canvas text-slate-900 dark:text-slate-100">
      <SiteNavbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        <header className="mac-glass rounded-3xl p-6 sm:p-8 shadow-mac">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-1 text-xs font-bold text-emerald-900 dark:text-emerald-200">
                <Sparkles className="h-3.5 w-3.5" />
                {domain === 'study' ? 'Module B • Study & Productivity' : 'Module A • Health Education'}
              </span>
              <h1 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {domain === 'study'
                  ? 'Study Smart — Academic Mastery & Healthy Focus'
                  : 'Health & Wellness Library'}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {domain === 'study'
                  ? 'Master the Pomodoro Technique, active recall, realistic schedules, distraction-free focus, exam preparation, and sustainable student wellbeing.'
                  : 'Evidence-grounded animated presentations on sleep hygiene, balanced nutrition, liver health, heart protection, mental wellness, eyes, fitness, and hygiene.'}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-white px-5 py-3 text-right shadow-sm">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                Completed Topics
              </div>
              <div className="text-xl font-extrabold text-slate-900">
                {completedInDomain} / {domainTopics.length}
              </div>
            </div>
          </div>
        </header>

        {/* Category Pills + Search */}
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategoryId('all')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                selectedCategoryId === 'all'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-emerald-50/70 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              All ({domainCategories.length} categories)
            </button>

            {domainCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategoryId(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  selectedCategoryId === cat.id
                    ? 'bg-emerald-700 text-white'
                    : 'border border-slate-200 bg-[#FAF9F5] text-slate-700 hover:border-emerald-300'
                }`}
              >
                <CategoryIcon name={cat.icon} className="h-3.5 w-3.5" />
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${domain} topics...`}
              className="w-full rounded-xl border border-slate-200 bg-[#FAF9F5] pl-9 pr-3 py-2 text-xs text-slate-800 focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </section>

        {/* Topics Cards */}
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {domainTopics.map((topic) => {
            const cat = categories.find((c) => c.id === topic.categoryId);
            const isCompleted = learningState.completedTopicIds.includes(topic.id);
            const reflection = learningState.reflections[topic.id];
            const progress = learningState.inProgressTopics[topic.id] ?? 0;

            return (
              <article
                key={topic.id}
                className="mac-glass mac-card flex flex-col rounded-3xl p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-900">
                    <CategoryIcon name={cat?.icon || 'Sparkles'} className="h-3.5 w-3.5 text-emerald-700" />
                    <span>{cat?.name || domain}</span>
                  </div>

                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-700 px-2.5 py-0.5 text-[11px] font-bold text-white">
                      <CheckCircle2 className="h-3 w-3" /> Complete
                    </span>
                  ) : progress > 0 ? (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                      {progress}% Viewed
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {topic.title}
                </h2>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                  {topic.subtitle}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-500">
                  <span>{topic.slides.length} animated slides</span>
                  {reflection && (
                    <span className="inline-flex items-center gap-1 text-emerald-700">
                      <ClipboardCheck className="h-3.5 w-3.5" />
                      Reflected ({reflection.completionPct}%)
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                  <Link
                    to={`/present/${topic.id}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 transition"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {progress > 0 ? 'Continue Lesson' : 'Start Interactive'}
                  </Link>
                  <Link
                    to={`/display/${topic.id}`}
                    title="Open in Fullscreen TV Mode"
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-[#FAF9F5] p-2.5 text-slate-600 hover:bg-emerald-50 hover:text-emerald-900"
                  >
                    <Tv className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
};
