import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Film,
  Pause,
  Play,
  Sparkles,
  Tv,
} from 'lucide-react';
import { SiteNavbar } from '../components/layout/SiteNavbar';
import { CinematicStoryScene } from '../components/presentation/CinematicStoryScene';
import { useHealthData } from '../context/HealthDataContext';
import type { Slide, StoryScenePreset } from '../types/health';

interface ShowcaseScene {
  id: string;
  preset: StoryScenePreset;
  domain: 'health' | 'study';
  title: string;
  caption: string;
  topicId: string;
}

const SHOWCASE_SCENES: ShowcaseScene[] = [
  {
    id: 'anim-pomo',
    preset: 'study_pomodoro_timer',
    domain: 'study',
    title: 'Pomodoro 25-Min Focus Ring',
    caption: 'Timed single-task focus paired with refreshing 5-minute screen-free rests.',
    topicId: 'pomodoro-technique',
  },
  {
    id: 'anim-memory',
    preset: 'study_memory_map',
    domain: 'study',
    title: 'Long-Term Memory Synthesis Network',
    caption: 'How active recall, chunking, teaching, and overnight sleep lock concepts in.',
    topicId: 'memory-and-student-lifestyle',
  },
  {
    id: 'anim-sleep-brain',
    preset: 'sleep_brain_recovery',
    domain: 'health',
    title: 'Deep Sleep Brain & Body Restoration',
    caption: 'Animated cutaway showing overnight glymphatic recovery and neural consolidation.',
    topicId: 'sleep-five-simple-tips',
  },
  {
    id: 'anim-plate',
    preset: 'nutrition_balanced_plate',
    domain: 'health',
    title: 'Balanced Everyday Nutrition Plate',
    caption: 'Visual 50% colorful produce, 25% whole grains, and 25% quality proteins.',
    topicId: 'nutrition-balanced-eating',
  },
  {
    id: 'anim-eye',
    preset: 'eye_20_20_20',
    domain: 'health',
    title: '20-20-20 Visual Comfort Reset',
    caption: 'Relaxing near-focus ciliary strain every 20 minutes across study sessions.',
    topicId: 'eye-health-essentials',
  },
  {
    id: 'anim-liver',
    preset: 'liver_it_office',
    domain: 'health',
    title: 'Sedentary Desk vs Healthy Liver Care',
    caption: 'Visualizing hepatic fat buildup prevention through walking and reduced added sugar.',
    topicId: 'silent-liver-disease-it-professionals',
  },
  {
    id: 'anim-breath',
    preset: 'sleep_relax_breathing',
    domain: 'health',
    title: '4-6 Calming Breathwave Exercise',
    caption: 'Guided breathing visual helping lengthen exhales and settle shoulder tension.',
    topicId: 'mental-mindful-reset',
  },
  {
    id: 'anim-hygiene',
    preset: 'hygiene_routine',
    domain: 'health',
    title: '20-Second Handwash & Preventive Shield',
    caption: 'Clean hands, oral hygiene, and fresh workspaces as simple daily protection.',
    topicId: 'personal-hygiene-essentials',
  },
];

export const AnimationsPage: React.FC = () => {
  const { reducedMotion, toggleReducedMotion } = useHealthData();
  const [filter, setFilter] = useState<'all' | 'health' | 'study'>('all');
  const [pausedIds, setPausedIds] = useState<Record<string, boolean>>({});

  const visibleScenes = SHOWCASE_SCENES.filter(
    (s) => filter === 'all' || s.domain === filter
  );

  return (
    <div className="min-h-screen app-canvas text-slate-900 dark:text-slate-100">
      <SiteNavbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        <header className="mac-glass rounded-3xl p-6 sm:p-8 shadow-mac">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-1 text-xs font-bold text-emerald-900 dark:text-emerald-200">
                <Film className="h-3.5 w-3.5" />
                Interactive Educational Animations & Visual Diagrams
              </span>
              <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Understand the Biology & Cognitive Science Visually
              </h1>
              <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                Explore interactive GSAP physiological explainers and study models. Toggle playback per scene or switch into calm static mode anytime.
              </p>
            </div>

            <button
              type="button"
              onClick={toggleReducedMotion}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                reducedMotion
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200'
                  : 'border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              {reducedMotion ? 'Calm Static Enabled (Re-enable Motion)' : 'Global Motion Active (Click to Pause All)'}
            </button>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {(['all', 'health', 'study'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-xl px-4 py-2 text-xs font-bold capitalize transition ${
                  filter === tab
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white/80 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700'
                }`}
              >
                {tab === 'all' ? 'All Diagrams' : tab === 'health' ? 'Health & Body' : 'Study Science'}
              </button>
            ))}
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          {visibleScenes.map((item) => {
            const isPaused = reducedMotion || Boolean(pausedIds[item.id]);
            const synthSlide: Slide = {
              id: item.id,
              order: 1,
              layoutType: 'explainer',
              title: item.title,
              summary: item.caption,
              keyPoints: [],
              narrationScript: item.caption,
              durationFallbackSec: 12,
              storyScene: {
                preset: item.preset,
                animationStyle: 'cinematic_gsap',
                sceneTitle: item.title,
                sceneDescription: item.caption,
                characters: [],
                environment: 'Visual Learning Studio',
              },
            };

            return (
              <article
                key={item.id}
                className="mac-glass mac-card flex flex-col overflow-hidden rounded-3xl p-4 shadow-sm space-y-3"
              >
                <div className="h-64 overflow-hidden rounded-2xl">
                  <CinematicStoryScene
                    slide={synthSlide}
                    activeCue={null}
                    isPlaying={!isPaused}
                    reducedMotion={isPaused}
                    darkCinema
                  />
                </div>

                <div className="px-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-900 dark:text-emerald-200">
                      {item.domain === 'study' ? 'Cognitive & Study Diagram' : 'Health & Body Explainer'}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setPausedIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-bold"
                    >
                      {isPaused ? (
                        <>
                          <Play className="h-3 w-3" /> Play
                        </>
                      ) : (
                        <>
                          <Pause className="h-3 w-3" /> Pause
                        </>
                      )}
                    </button>
                  </div>

                  <h2 className="font-display text-base font-extrabold text-slate-900 dark:text-white">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{item.caption}</p>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                    <Link
                      to={`/present/${item.topicId}`}
                      className="flex-1 text-center rounded-xl bg-emerald-700 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                    >
                      Open Interactive Lesson
                    </Link>
                    <Link
                      to={`/display/${item.topicId}`}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold hover:bg-white dark:hover:bg-slate-800"
                    >
                      <Tv className="h-3.5 w-3.5" /> TV Mode
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
};
