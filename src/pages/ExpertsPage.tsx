import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Info,
  Play,
  PlaySquare,
  Search,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { SiteNavbar } from '../components/layout/SiteNavbar';
import { useHealthData } from '../context/HealthDataContext';
import type { ExpertProfile, LearningDomain } from '../types/health';

export const ExpertsPage: React.FC = () => {
  const { experts, videos, categories, learningState, markVideoWatched, saveQuizAttempt } =
    useHealthData();

  const [expertCategory, setExpertCategory] = useState<'all' | 'health' | 'study'>('all');
  const [selectedExpert, setSelectedExpert] = useState<ExpertProfile | null>(null);
  const [activeVideoModal, setActiveVideoModal] = useState<{
    title: string;
    youtubeId: string;
    sourceUrl: string;
    author: string;
  } | null>(null);

  // Interactive Expert Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Curated Video Library filters
  const [domainFilter, setDomainFilter] = useState<'all' | LearningDomain>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredExperts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return experts.filter((e) => {
      if (expertCategory !== 'all' && e.category !== expertCategory) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.areaOfExpertise.toLowerCase().includes(q) ||
        e.shortIntro.toLowerCase().includes(q)
      );
    });
  }, [experts, expertCategory, searchQuery]);

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return videos.filter((v) => {
      if (domainFilter !== 'all' && v.domain !== domainFilter) return false;
      if (categoryFilter !== 'all' && v.categoryId !== categoryFilter) return false;
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.creatorName.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q)
      );
    });
  }, [videos, domainFilter, categoryFilter, searchQuery]);

  const openLesson = (expert: ExpertProfile) => {
    setSelectedExpert(expert);
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const handleSubmitExpertQuiz = async () => {
    if (!selectedExpert) return;
    setQuizSubmitted(true);
    const qs = selectedExpert.lesson.quiz;
    const correctCount = qs.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
    await saveQuizAttempt({
      topicId: `expert-${selectedExpert.id}`,
      topicTitle: `${selectedExpert.name} Lesson`,
      score: correctCount,
      total: qs.length,
      percentage: qs.length ? Math.round((correctCount / qs.length) * 100) : 100,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="min-h-screen app-canvas text-slate-900 dark:text-slate-100">
      <SiteNavbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        {/* Hero */}
        <header className="mac-glass rounded-3xl p-6 sm:p-8 shadow-mac">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-950/80 px-3 py-1 text-xs font-bold text-emerald-900 dark:text-emerald-200">
                <Award className="h-3.5 w-3.5" />
                Wisdom From Experts
              </span>
              <h1 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Learn Directly From Recognized Physicians, Neuroscientists & Study Authors
              </h1>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Explore authentic public educational talks from Dr. Pal, Dr. Hansaji Yogendra, Dr. Andrew Huberman, Doctor Mike, Ali Abdaal, Dr. Barbara Oakley, Cal Newport, and James Clear — complete with lessons, why-it-works explanations, and interactive quizzes.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search expert or video..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 pl-9 pr-3 py-2 text-xs text-slate-800 dark:text-slate-100 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `All Experts (${experts.length})` },
                { id: 'health', label: 'Health Experts' },
                { id: 'study', label: 'Study & Productivity Experts' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setExpertCategory(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  expertCategory === tab.id
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'bg-white/80 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700 hover:border-emerald-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        {/* Expert Personality Profile Cards */}
        <section className="grid gap-6 md:grid-cols-2">
          {filteredExperts.map((exp) => {
            const firstVideo = exp.videos[0];
            const quizScore = learningState.quizAttempts[`expert-${exp.id}`];
            return (
              <article
                key={exp.id}
                className="mac-glass mac-card flex flex-col justify-between overflow-hidden rounded-3xl p-6 shadow-mac"
              >
                <div className="space-y-4">
                  {/* Top Portrait + Identity */}
                  <div className="flex items-start gap-4">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-emerald-200 dark:border-slate-700 bg-slate-900 shadow-sm">
                      {exp.photoUrl ? (
                        <img
                          src={exp.photoUrl}
                          alt={exp.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-emerald-700 text-xl font-bold text-white">
                          {exp.name
                            .split(' ')
                            .map((w) => w[0])
                            .slice(0, 2)
                            .join('')}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                            exp.category === 'study'
                              ? 'bg-sky-100 dark:bg-sky-950 text-sky-900 dark:text-sky-200'
                              : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200'
                          }`}
                        >
                          {exp.category === 'study' ? 'Study & Productivity' : 'Health Expert'}
                        </span>
                        {quizScore && (
                          <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                            Quiz {quizScore.score}/{quizScore.total}
                          </span>
                        )}
                      </div>
                      <h2 className="mt-1 font-display text-lg font-extrabold text-slate-900 dark:text-white">
                        {exp.name}
                      </h2>
                      <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        {exp.areaOfExpertise}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {exp.credentials}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {exp.shortIntro}
                  </p>

                  {/* Important Tips + Takeaways */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 p-3.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                        Important Tips
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                        {exp.importantTips.slice(0, 3).map((tip) => (
                          <li key={tip} className="leading-snug">
                            • {tip}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 p-3.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">
                        Key Takeaways
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                        {exp.keyTakeaways.slice(0, 3).map((tk) => (
                          <li key={tk} className="leading-snug">
                            ✓ {tk}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Action Row */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 dark:border-slate-800 pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {firstVideo && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveVideoModal({
                            title: firstVideo.title,
                            youtubeId: firstVideo.youtubeId,
                            sourceUrl: firstVideo.sourceUrl,
                            author: exp.name,
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        Watch Video
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => openLesson(exp)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-white/90 dark:bg-slate-900 px-3.5 py-2 text-xs font-bold text-emerald-900 dark:text-emerald-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 transition"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Read More & Quiz
                    </button>
                  </div>

                  {firstVideo && (
                    <a
                      href={firstVideo.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-emerald-600"
                    >
                      YouTube Source <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        {/* Admin-Managed Educational YouTube Library */}
        <section className="space-y-5">
          <div className="mac-glass flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <PlaySquare className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Curated Expert Video Library ({filteredVideos.length})
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['all', 'health', 'study'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    setDomainFilter(d);
                    setCategoryFilter('all');
                  }}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    domainFilter === d
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white/80 dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {d === 'all' ? 'All Domains' : d === 'health' ? 'Health' : 'Study Smart'}
                </button>
              ))}
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter videos by topic category"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold"
              >
                <option value="all">All Categories</option>
                {categories
                  .filter((c) => domainFilter === 'all' || c.domain === domainFilter)
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredVideos.map((vid) => {
              const watched = learningState.watchedVideoIds.includes(vid.id);
              const cat = categories.find((c) => c.id === vid.categoryId);
              return (
                <article
                  key={vid.id}
                  className="mac-glass mac-card relative flex flex-col overflow-hidden rounded-3xl shadow-sm"
                >
                  <div className="relative w-full shrink-0 aspect-video overflow-hidden bg-slate-900">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${vid.youtubeId}`}
                      title={vid.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-200">
                        {vid.creatorName}
                      </span>
                      {cat && (
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {cat.name}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {vid.title}
                    </h3>
                    <p className="flex-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {vid.description}
                    </p>
                    <div className="flex items-start gap-2 rounded-xl bg-white/60 dark:bg-slate-900/60 p-2.5 text-[11px] text-slate-600 dark:text-slate-300">
                      <Info className="h-3.5 w-3.5 shrink-0 text-emerald-600 mt-0.5" />
                      <span>{vid.referenceNote}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-slate-200/70 dark:border-slate-800 pt-3">
                      <button
                        type="button"
                        onClick={() => void markVideoWatched(vid.id)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                          watched
                            ? 'bg-emerald-700 text-white'
                            : 'bg-emerald-50 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {watched ? 'Watched' : 'Mark Watched'}
                      </button>
                      {vid.relatedTopicId && (
                        <Link
                          to={`/present/${vid.relatedTopicId}`}
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold hover:bg-white dark:hover:bg-slate-800"
                        >
                          <Sparkles className="h-3 w-3 text-emerald-600" /> Lesson
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      {/* Embedded Video Modal */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <div className="mac-glass w-full max-w-3xl overflow-hidden rounded-3xl shadow-tv">
            <div className="flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800 px-5 py-3.5">
              <div>
                <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  {activeVideoModal.author}
                </div>
                <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {activeVideoModal.title}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeVideoModal.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Open YouTube <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveVideoModal(null)}
                  aria-label="Close video modal"
                  className="rounded-xl p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideoModal.youtubeId}?autoplay=1`}
                title={activeVideoModal.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}

      {/* Full Expert Structured Lesson & Interactive Quiz Drawer/Modal */}
      {selectedExpert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm overflow-y-auto">
          <div className="mac-glass my-auto max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8 shadow-tv space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/70 dark:border-slate-800 pb-4">
              <div>
                <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-1 text-xs font-bold text-emerald-900 dark:text-emerald-200">
                  {selectedExpert.areaOfExpertise}
                </span>
                <h2 className="mt-2 font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {selectedExpert.name} — Structured Lesson
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedExpert.credentials}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedExpert(null)}
                aria-label="Close expert lesson"
                className="rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4 text-sm">
              <div className="rounded-2xl bg-white/70 dark:bg-slate-900/70 p-4 border border-slate-200/70 dark:border-slate-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  1. Topic Introduction
                </h3>
                <p className="mt-1.5 text-slate-700 dark:text-slate-200 leading-relaxed">
                  {selectedExpert.lesson.introduction}
                </p>
              </div>

              <div className="rounded-2xl bg-white/70 dark:bg-slate-900/70 p-4 border border-slate-200/70 dark:border-slate-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                  2. Important Advice
                </h3>
                <p className="mt-1.5 text-slate-700 dark:text-slate-200 leading-relaxed">
                  {selectedExpert.lesson.importantAdvice}
                </p>
              </div>

              <div className="rounded-2xl bg-white/70 dark:bg-slate-900/70 p-4 border border-slate-200/70 dark:border-slate-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                  3. Why It Works
                </h3>
                <p className="mt-1.5 text-slate-700 dark:text-slate-200 leading-relaxed">
                  {selectedExpert.lesson.whyItWorks}
                </p>
              </div>

              <div className="rounded-2xl bg-white/70 dark:bg-slate-900/70 p-4 border border-slate-200/70 dark:border-slate-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  4. Practical Implementation
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  {selectedExpert.lesson.practicalImplementation.map((step, i) => (
                    <li key={step} className="flex items-start gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 p-4 border border-emerald-200/70 dark:border-emerald-800/50">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-200">
                  5. Key Takeaways
                </h3>
                <ul className="mt-2 space-y-1 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                  {selectedExpert.keyTakeaways.map((tk) => (
                    <li key={tk}>✓ {tk}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 6. Interactive Short Quiz */}
            <div className="rounded-2xl border border-emerald-300/70 dark:border-emerald-800 bg-white/90 dark:bg-slate-900/90 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  6. Quick Mastery Check
                </h3>
                {quizSubmitted && (
                  <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
                    Score:{' '}
                    {
                      selectedExpert.lesson.quiz.filter(
                        (q) => quizAnswers[q.id] === q.correctIndex
                      ).length
                    }{' '}
                    / {selectedExpert.lesson.quiz.length}
                  </span>
                )}
              </div>

              {selectedExpert.lesson.quiz.map((q, qi) => {
                const picked = quizAnswers[q.id];
                return (
                  <div key={q.id} className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
                    <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      Q{qi + 1}. {q.question}
                    </div>
                    <div className="grid gap-1.5 sm:grid-cols-2">
                      {q.options.map((opt, oi) => {
                        const isPicked = picked === oi;
                        const isCorrect = q.correctIndex === oi;
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: oi }))
                            }
                            className={`flex items-start gap-2 rounded-xl border p-2.5 text-left text-xs transition ${
                              quizSubmitted && isCorrect
                                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 font-bold text-emerald-950 dark:text-emerald-100'
                                : quizSubmitted && isPicked && !isCorrect
                                ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200'
                                : isPicked
                                ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 font-semibold'
                                : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                            }`}
                          >
                            {quizSubmitted && isCorrect ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                            ) : quizSubmitted && isPicked ? (
                              <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                            ) : (
                              <span className="font-bold">{String.fromCharCode(65 + oi)}.</span>
                            )}
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <div className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                        Explanation: {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}

              {!quizSubmitted ? (
                <button
                  type="button"
                  disabled={
                    Object.keys(quizAnswers).length < selectedExpert.lesson.quiz.length
                  }
                  onClick={() => void handleSubmitExpertQuiz()}
                  className="rounded-xl bg-emerald-700 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-40"
                >
                  Submit Quiz Answers
                </button>
              ) : (
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  ✓ Saved to your Personal Growth quiz statistics!
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
