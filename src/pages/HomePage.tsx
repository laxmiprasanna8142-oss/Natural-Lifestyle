import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Compass,
  Flame,
  HeartHandshake,
  Lightbulb,
  Play,
  PlaySquare,
  Sparkles,
  Tv,
} from 'lucide-react';
import { CategoryIcon } from '../components/brand/CategoryIcon';
import { SiteNavbar } from '../components/layout/SiteNavbar';
import { CinematicStoryScene } from '../components/presentation/CinematicStoryScene';
import { useHealthData } from '../context/HealthDataContext';
import { getFactOfTheDay, getRotatingDailyTips } from '../data/seedExpertsAndFacts';

function getGreeting(): string {
  const hr = new Date().getHours();
  if (hr < 12) return 'Good morning';
  if (hr < 17) return 'Good afternoon';
  return 'Good evening';
}

const DAILY_INSPIRATIONS = [
  'Tiny, thoughtful daily habits quietly compound into lifelong vitality and calm focus.',
  'Understanding the WHY behind healthy routines transforms discipline into natural curiosity.',
  'Progress is built calmly over weeks—a missed day is simply an invitation to continue gently.',
  'True productivity honours sleep, movement, and nourishing meals alongside deep focus.',
];

export const HomePage: React.FC = () => {
  const {
    categories,
    publishedTopics,
    videos,
    dailyTips,
    experts,
    indianFacts,
    learnerProfile,
    learningState,
    reducedMotion,
    toggleHabitToday,
  } = useHealthData();

  const todayKey = new Date().toISOString().slice(0, 10);
  const formattedDate = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const dayNum = Math.floor(Date.now() / 86400000);
  const dailyInspiration = DAILY_INSPIRATIONS[dayNum % DAILY_INSPIRATIONS.length];

  const rotatingTips = useMemo(() => getRotatingDailyTips(dailyTips), [dailyTips]);
  const factOfDay = useMemo(() => getFactOfTheDay(indianFacts), [indianFacts]);
  const featuredExpert = experts.length ? experts[dayNum % experts.length] : undefined;

  const healthTopics = publishedTopics.filter((t) => (t.domain || 'health') === 'health');
  const studyTopics = publishedTopics.filter((t) => t.domain === 'study');

  const completedHealth = healthTopics.filter((t) =>
    learningState.completedTopicIds.includes(t.id)
  ).length;
  const completedStudy = studyTopics.filter((t) =>
    learningState.completedTopicIds.includes(t.id)
  ).length;

  const overallPct = Math.round(
    (learningState.completedTopicIds.length / (publishedTopics.length || 1)) * 100
  );

  // Quiz performance stats
  const quizValues = Object.values(learningState.quizAttempts || {});
  const avgQuizPct =
    quizValues.length > 0
      ? Math.round(quizValues.reduce((sum, q) => sum + q.percentage, 0) / quizValues.length)
      : 0;

  // Weekly 7-day bars
  const last7Days = useMemo(() => {
    const days: Array<{ key: string; label: string; count: number }> = [];
    for (let offset = 6; offset >= 0; offset -= 1) {
      const d = new Date(Date.now() - offset * 86400000);
      const key = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString(undefined, { weekday: 'short' });
      days.push({ key, label, count: learningState.weeklyActivity[key] ?? 0 });
    }
    return days;
  }, [learningState.weeklyActivity]);

  // 28-day Habit Completion Calendar Heatmap
  const last28Days = useMemo(() => {
    const cells: Array<{ key: string; count: number }> = [];
    for (let offset = 27; offset >= 0; offset -= 1) {
      const key = new Date(Date.now() - offset * 86400000).toISOString().slice(0, 10);
      const count = learningState.habits.reduce(
        (acc, h) => acc + (h.completedDates.includes(key) ? 1 : 0),
        0
      );
      cells.push({ key, count });
    }
    return cells;
  }, [learningState.habits]);

  const monthlyHabitCheckIns = last28Days.reduce((s, c) => s + c.count, 0);
  const completedHabitsToday = learningState.habits.filter((h) =>
    h.completedDates.includes(todayKey)
  ).length;
  const habitTodayPct = Math.round(
    (completedHabitsToday / (learningState.habits.length || 1)) * 100
  );

  const upcomingReminders = useMemo(
    () =>
      learningState.reminders
        .filter((r) => r.enabled && r.status !== 'completed')
        .sort(
          (a, b) =>
            new Date(a.scheduledDateTime).getTime() - new Date(b.scheduledDateTime).getTime()
        )
        .slice(0, 3),
    [learningState.reminders]
  );

  const continueLearningTopics = useMemo(
    () =>
      Object.entries(learningState.inProgressTopics)
        .filter(([id, pct]) => pct > 0 && !learningState.completedTopicIds.includes(id))
        .map(([id, pct]) => ({
          topic: publishedTopics.find((t) => t.id === id),
          pct,
        }))
        .filter((x): x is { topic: NonNullable<typeof x.topic>; pct: number } => Boolean(x.topic))
        .slice(0, 3),
    [learningState.inProgressTopics, learningState.completedTopicIds, publishedTopics]
  );

  const recentlyCompleted = useMemo(
    () =>
      publishedTopics
        .filter((t) => learningState.completedTopicIds.includes(t.id))
        .slice(0, 4),
    [publishedTopics, learningState.completedTopicIds]
  );

  const featuredLesson =
    publishedTopics.find((t) => t.id === 'pomodoro-technique') ?? publishedTopics[0];

  const ringCircumference = 2 * Math.PI * 38;
  const ringOffset = ringCircumference * (1 - overallPct / 100);
  const maxWeeklyCount = Math.max(3, ...last7Days.map((d) => d.count));

  return (
    <div className="min-h-screen app-canvas text-slate-900 dark:text-slate-100">
      <SiteNavbar />

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8 space-y-8">
        {/* 1 & 2. Personalized Welcome + Date + Daily Inspirational Message */}
        <section className="mac-glass rounded-3xl p-6 sm:p-8 shadow-mac">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-1 text-emerald-900 dark:text-emerald-200">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {formattedDate}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-950/70 px-3 py-1 text-amber-900 dark:text-amber-200">
                  <Flame className="h-3.5 w-3.5 text-amber-600" />
                  {learningState.streakDays}-Day Learning Streak
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                {getGreeting()}
                {learnerProfile ? `, ${learnerProfile.displayName}` : ''}!{' '}
                <span className="bg-gradient-to-r from-emerald-600 to-sky-600 dark:from-emerald-400 dark:to-cyan-400 bg-clip-text text-transparent">
                  Ready to learn something new today?
                </span>
              </h1>

              <p className="rounded-2xl border border-emerald-200/60 dark:border-emerald-800/50 bg-white/65 dark:bg-slate-900/65 px-4 py-3 text-xs sm:text-sm italic text-slate-700 dark:text-slate-300">
                “{dailyInspiration}”
              </p>

              {/* Main Category Quick Jump */}
              <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <Link
                  to="/health"
                  className="mac-card group flex items-center justify-between rounded-2xl border border-teal-200/80 dark:border-teal-800/60 bg-white/80 dark:bg-slate-900/75 p-4 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300">
                      <HeartHandshake className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase text-teal-700 dark:text-teal-300">
                        Health & Wellness
                      </div>
                      <div className="font-display text-sm font-bold">
                        {healthTopics.length} Interactive Lessons
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 group-hover:text-emerald-600 transition" />
                </Link>

                <Link
                  to="/study"
                  className="mac-card group flex items-center justify-between rounded-2xl border border-sky-200/80 dark:border-sky-800/60 bg-white/80 dark:bg-slate-900/75 p-4 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase text-sky-700 dark:text-sky-300">
                        Study Smart
                      </div>
                      <div className="font-display text-sm font-bold">
                        {studyTopics.length} Mastery Modules
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 group-hover:text-sky-600 transition" />
                </Link>
              </div>
            </div>

            {/* Interactive Stage Preview */}
            {featuredLesson && (
              <div className="lg:col-span-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/85 dark:bg-slate-900/85 p-4 shadow-sm space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    Interactive Presentation Preview
                  </span>
                  <Link
                    to="/animations"
                    className="text-[11px] font-semibold text-sky-600 dark:text-sky-300 hover:underline"
                  >
                    All Animations →
                  </Link>
                </div>
                <div className="h-48 overflow-hidden rounded-2xl">
                  <CinematicStoryScene
                    slide={featuredLesson.slides[0]}
                    activeCue={null}
                    isPlaying={!reducedMotion}
                    reducedMotion={reducedMotion}
                    darkCinema
                  />
                </div>
                <div className="space-y-2 px-1">
                  <h2 className="font-display text-sm sm:text-base font-bold line-clamp-1">
                    {featuredLesson.title}
                  </h2>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/present/${featuredLesson.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" /> Launch Lesson & Quiz
                    </Link>
                    <Link
                      to={`/display/${featuredLesson.id}`}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold"
                    >
                      <Tv className="h-3.5 w-3.5" /> TV
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 3. Health, Study & Indian Fact of the Day Strip */}
        <section className="grid gap-5 md:grid-cols-3">
          {rotatingTips.health && (
            <article className="mac-glass mac-card rounded-3xl p-5 shadow-sm space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 dark:bg-teal-950 px-2.5 py-0.5 text-[11px] font-bold text-teal-800 dark:text-teal-200">
                  <Lightbulb className="h-3 w-3" /> Health Tip of the Day
                </span>
                <Link to="/daily-wisdom" className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:underline">
                  Daily Wisdom →
                </Link>
              </div>
              <h2 className="font-display text-base font-bold leading-snug">
                {rotatingTips.health.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3">
                {rotatingTips.health.summary}
              </p>
            </article>
          )}

          {rotatingTips.study && (
            <article className="mac-glass mac-card rounded-3xl p-5 shadow-sm space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 dark:bg-sky-950 px-2.5 py-0.5 text-[11px] font-bold text-sky-800 dark:text-sky-200">
                  <BookOpen className="h-3 w-3" /> Study Tip of the Day
                </span>
                <Link to="/daily-wisdom" className="text-[11px] font-semibold text-sky-700 dark:text-sky-300 hover:underline">
                  More Tips →
                </Link>
              </div>
              <h2 className="font-display text-base font-bold leading-snug">
                {rotatingTips.study.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3">
                {rotatingTips.study.summary}
              </p>
            </article>
          )}

          {factOfDay && (
            <article className="mac-glass mac-card rounded-3xl p-5 shadow-sm border border-amber-300/60 dark:border-amber-700/50 space-y-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-950 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:text-amber-200">
                  <Compass className="h-3 w-3" /> Indian Fact of the Day
                </span>
                <Link
                  to={`/india-uncovered?fact=${factOfDay.id}`}
                  className="text-[11px] font-semibold text-amber-800 dark:text-amber-300 hover:underline shrink-0"
                >
                  Know the Why →
                </Link>
              </div>
              {factOfDay.featuredVideoUrl ? (
                <div
                  className={
                    factOfDay.featuredVideoAspect === 'landscape'
                      ? 'space-y-2.5 pt-0.5'
                      : 'flex items-start gap-3 pt-0.5'
                  }
                >
                  <div
                    className={
                      factOfDay.featuredVideoAspect === 'landscape'
                        ? 'w-full aspect-video overflow-hidden rounded-xl border border-amber-400/50 bg-slate-950 shadow-sm'
                        : 'w-[74px] shrink-0 overflow-hidden rounded-xl border border-amber-400/50 bg-slate-950 shadow-sm aspect-[9/16]'
                    }
                  >
                    <video
                      src={factOfDay.featuredVideoUrl}
                      controls
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <h2 className="font-display text-sm sm:text-base font-bold leading-snug">
                      {factOfDay.questionHeading}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3">
                      {factOfDay.shortSummary}
                    </p>
                    <div className="flex flex-wrap gap-1 pt-0.5">
                      <span className="rounded-full bg-amber-100 dark:bg-amber-950/70 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-200">
                        HD Video Story
                      </span>
                      <span className="rounded-full bg-emerald-100 dark:bg-emerald-950/70 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-200">
                        {factOfDay.evidenceClassification}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-base font-bold leading-snug">
                    {factOfDay.questionHeading}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                    {factOfDay.shortSummary}
                  </p>
                </>
              )}
            </article>
          )}
        </section>

        {/* 4 & 5. Featured Expert of the Week + Upcoming Reminders */}
        <section className="grid gap-6 lg:grid-cols-12">
          {featuredExpert && (
            <article className="lg:col-span-7 mac-glass mac-card rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-1 text-xs font-bold text-emerald-900 dark:text-emerald-200">
                  <Award className="h-3.5 w-3.5" /> Featured Expert
                </span>
                <Link to="/experts" className="text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline">
                  Explore All Experts →
                </Link>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-start">
                {featuredExpert.photoUrl && (
                  <img
                    src={featuredExpert.photoUrl}
                    alt={featuredExpert.name}
                    className="h-24 w-24 shrink-0 rounded-2xl object-cover border border-emerald-200 dark:border-slate-700"
                  />
                )}
                <div className="space-y-1.5">
                  <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                    {featuredExpert.name}
                  </h2>
                  <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    {featuredExpert.areaOfExpertise}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {featuredExpert.shortIntro}
                  </p>
                  <div className="pt-1 text-xs font-medium text-slate-800 dark:text-slate-200">
                    Tip: “{featuredExpert.importantTips[0]}”
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  to="/experts"
                  className="rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                >
                  Open Expert Lesson & Quiz
                </Link>
              </div>
            </article>
          )}

          {/* 5. Upcoming Reminders */}
          <article className="lg:col-span-5 mac-glass rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <h2 className="font-display text-base font-bold">Upcoming Reminders</h2>
              </div>
              <Link to="/reminders" className="text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline">
                Manage →
              </Link>
            </div>

            {upcomingReminders.length === 0 ? (
              <div className="rounded-2xl bg-white/65 dark:bg-slate-900/65 p-4 text-xs text-slate-600 dark:text-slate-300 space-y-2">
                <p>No active reminders scheduled yet.</p>
                <Link
                  to="/reminders"
                  className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-300 hover:underline"
                >
                  + Add Hydration or Study Reminder
                </Link>
              </div>
            ) : (
              <div className="space-y-2">
                {upcomingReminders.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/75 dark:bg-slate-900/75 px-3.5 py-2.5 text-xs"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="font-bold truncate">{r.title}</div>
                      <div className="text-[11px] text-slate-500">
                        {new Date(r.scheduledDateTime).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}{' '}
                        • {r.repeat}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800 dark:text-emerald-200">
                      {r.category}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </article>
        </section>

        {/* 6 & 7 & 11. Today's 8-Habit Tracker + My Personal Growth + Calendar Heatmap */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Today's 8 Habits */}
          <div className="lg:col-span-5 mac-glass rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold">My Personal Growth — Daily Habits</h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Kind, guilt-free daily tracking across body & study
                </p>
              </div>
              <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-1 text-xs font-bold text-emerald-900 dark:text-emerald-200">
                {habitTodayPct}% ({completedHabitsToday}/{learningState.habits.length})
              </span>
            </div>

            <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
              {learningState.habits.map((habit) => {
                const done = habit.completedDates.includes(todayKey);
                return (
                  <button
                    key={habit.id}
                    type="button"
                    onClick={() => void toggleHabitToday(habit.id)}
                    className={`w-full flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                      done
                        ? 'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100'
                        : 'border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 hover:border-emerald-400'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-lg border ${
                          done
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950'
                        }`}
                      >
                        {done && <CheckCircle2 className="h-3.5 w-3.5" />}
                      </span>
                      <span>{habit.label}</span>
                    </span>
                    <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400">
                      {habit.domain}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 p-3 text-[11px] text-emerald-900 dark:text-emerald-200">
              {completedHabitsToday > 0
                ? 'Wonderful momentum today! Every single checked habit helps reinforce calm consistency.'
                : 'Take one small step today—even a glass of water or 5 minutes of calm breathing counts.'}
            </p>
          </div>

          {/* Learning Progress, Quiz Stats, Weekly Bars & 28-Day Habit Calendar */}
          <div className="lg:col-span-7 mac-glass rounded-3xl p-6 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold">
                Learning Progress & Monthly Habit Calendar
              </h2>
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <span>{monthlyHabitCheckIns} check-ins (28d)</span>
                <span>•</span>
                <span>{quizValues.length} quizzes ({avgQuizPct}% avg)</span>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-12 items-center">
              {/* SVG Progress Ring */}
              <div className="sm:col-span-4 flex flex-col items-center justify-center rounded-2xl bg-white/70 dark:bg-slate-900/70 p-4 border border-slate-200/70 dark:border-slate-800">
                <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96">
                  <circle cx="48" cy="48" r="38" fill="none" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeWidth="8" />
                  <circle
                    cx="48"
                    cy="48"
                    r="38"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    className="transition-all duration-700"
                  />
                </svg>
                <div className="-mt-16 mb-8 text-xl font-extrabold">{overallPct}%</div>
                <div className="text-xs font-bold">
                  {learningState.completedTopicIds.length}/{publishedTopics.length} Lessons
                </div>
                <div className="text-[11px] text-slate-500">
                  {completedHealth} Health • {completedStudy} Study
                </div>
              </div>

              {/* Weekly Bars + 28-Day Heatmap */}
              <div className="sm:col-span-8 space-y-4">
                <div className="grid grid-cols-7 gap-2 items-end h-24 rounded-2xl bg-white/70 dark:bg-slate-900/70 p-3 border border-slate-200/70 dark:border-slate-800">
                  {last7Days.map((day) => {
                    const heightPct =
                      day.count === 0 ? 10 : Math.min(100, Math.round((day.count / maxWeeklyCount) * 100));
                    return (
                      <div key={day.key} className="flex flex-col items-center gap-1 h-full justify-end">
                        <div
                          title={`${day.key}: ${day.count} actions`}
                          style={{ height: `${heightPct}%` }}
                          className={`w-full max-w-[24px] rounded-t-lg transition-all duration-500 ${
                            day.count > 0 ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'
                          }`}
                        />
                        <span className="text-[10px] font-semibold text-slate-500">{day.label}</span>
                      </div>
                    );
                  })}
                </div>

                {/* 28-Day Habit Heatmap */}
                <div className="rounded-2xl bg-white/70 dark:bg-slate-900/70 p-3 border border-slate-200/70 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    <span>28-Day Habit Consistency Calendar</span>
                    <span>
                      {monthlyHabitCheckIns >= 20 ? '🏆 Consistency Builder' : '🌱 Growing Daily'}
                    </span>
                  </div>
                  <div className="grid grid-cols-14 gap-1" style={{ gridTemplateColumns: 'repeat(14, minmax(0, 1fr))' }}>
                    {last28Days.map((cell) => (
                      <div
                        key={cell.key}
                        title={`${cell.key}: ${cell.count} habits`}
                        className={`h-4 rounded-md ${
                          cell.count >= 5
                            ? 'bg-emerald-600'
                            : cell.count >= 3
                            ? 'bg-emerald-400'
                            : cell.count >= 1
                            ? 'bg-emerald-200 dark:bg-emerald-800'
                            : 'bg-slate-200/80 dark:bg-slate-800'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8 & 12. Continue Learning + Recently Completed Lessons */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="mac-glass rounded-3xl p-6 shadow-sm space-y-3">
            <h2 className="font-display text-base font-bold">Continue Learning</h2>
            {continueLearningTopics.length === 0 ? (
              <div className="rounded-2xl bg-white/65 dark:bg-slate-900/65 p-4 text-xs text-slate-600 dark:text-slate-300">
                Ready for a fresh start! Pick any Health or Study lesson below to track progress.
              </div>
            ) : (
              <div className="space-y-2">
                {continueLearningTopics.map(({ topic, pct }) => (
                  <Link
                    key={topic.id}
                    to={`/present/${topic.id}`}
                    className="flex items-center justify-between rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/75 dark:bg-slate-900/75 p-3 hover:border-emerald-400"
                  >
                    <span className="text-xs font-bold truncate pr-2">{topic.title}</span>
                    <span className="shrink-0 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      {pct}% →
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="mac-glass rounded-3xl p-6 shadow-sm space-y-3">
            <h2 className="font-display text-base font-bold">Recently Completed Lessons</h2>
            {recentlyCompleted.length === 0 ? (
              <div className="rounded-2xl bg-white/65 dark:bg-slate-900/65 p-4 text-xs text-slate-600 dark:text-slate-300">
                Complete any interactive presentation quiz or reflection to earn completion badges here.
              </div>
            ) : (
              <div className="space-y-2">
                {recentlyCompleted.map((topic) => (
                  <Link
                    key={topic.id}
                    to={`/present/${topic.id}`}
                    className="flex items-center justify-between rounded-2xl border border-emerald-200/70 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/40 px-3.5 py-2.5 text-xs font-semibold"
                  >
                    <span className="truncate pr-2">{topic.title}</span>
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 9 & 10. Trending Indian Facts + Recommended Expert Videos */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 mac-glass rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-600" />
                <h2 className="font-display text-base font-bold">Trending in India Uncovered</h2>
              </div>
              <Link to="/india-uncovered" className="text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline">
                View All ({indianFacts.length}) →
              </Link>
            </div>
            <div className="space-y-2.5">
              {indianFacts.slice(0, 3).map((fact) => (
                <Link
                  key={fact.id}
                  to={`/india-uncovered?fact=${fact.id}`}
                  className="block rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/75 dark:bg-slate-900/75 p-3 hover:border-amber-400 transition"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {fact.questionHeading}
                    </div>
                    {fact.featuredVideoUrl && (
                      <span className="shrink-0 rounded-full bg-amber-100 dark:bg-amber-950/70 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-200">
                        HD Video Story
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {fact.evidenceClassification} • {fact.shortSummary}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 mac-glass rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PlaySquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <h2 className="font-display text-base font-bold">Recommended Expert Videos</h2>
              </div>
              <Link to="/experts" className="text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline">
                All Talks →
              </Link>
            </div>
            <div className="space-y-2.5">
              {videos.slice(0, 3).map((v) => {
                const cat = categories.find((c) => c.id === v.categoryId);
                return (
                  <Link
                    key={v.id}
                    to="/experts"
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/75 dark:bg-slate-900/75 p-3 hover:border-emerald-400 transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                        <CategoryIcon name={cat?.icon || 'Sparkles'} className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{v.title}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {v.creatorName}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-xl bg-emerald-700 px-3 py-1 text-[11px] font-bold text-white">
                      Watch
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
