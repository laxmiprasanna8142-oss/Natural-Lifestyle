import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Quote,
  Sparkles,
} from 'lucide-react';
import {
  INDIAN_MOTIVATIONAL_SLIDES,
  type MotivationalSlide,
} from '../../data/indianStoriesData';
import { useHealthData } from '../../context/HealthDataContext';

const BACKDROP_STYLES: Record<MotivationalSlide['backdropTheme'], string> = {
  courtyard_dawn: 'from-emerald-950 via-teal-900 to-amber-900/90',
  emerald_mist: 'from-slate-950 via-emerald-900 to-teal-800',
  navy_stars: 'from-[#071426] via-[#0E294B] to-[#0B4F4A]',
  amber_study: 'from-[#1C1917] via-[#0F3932] to-[#78350F]',
  lotus_calm: 'from-[#0F272E] via-[#0D4A4C] to-[#1E3A5F]',
  horizon_path: 'from-[#0B1F2E] via-[#064E3B] to-[#0F766E]',
};

export const MotivationalSlideshow: React.FC = () => {
  const { reducedMotion } = useHealthData();
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slides = INDIAN_MOTIVATIONAL_SLIDES;
  const activeSlide = slides[index] || slides[0];

  // Auto-advance every 6 seconds when playing
  useEffect(() => {
    if (!isPlaying || reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPlaying, reducedMotion, slides.length]);

  const goPrev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <aside className="w-full max-w-full min-w-0 space-y-5 lg:sticky lg:top-28">
      {/* Main Magazine-Style Promotional Carousel */}
      <div
        className={`relative w-full max-w-full overflow-hidden rounded-3xl border border-emerald-400/25 bg-gradient-to-br ${
          BACKDROP_STYLES[activeSlide.backdropTheme]
        } text-white shadow-mac`}
      >
        {/* Decorative Scenic SVG Overlay */}
        <svg
          viewBox="0 0 400 460"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          aria-hidden="true"
        >
          <circle cx="320" cy="80" r="95" fill="#34D399" />
          <circle cx="70" cy="370" r="110" fill="#38BDF8" />
          <path d="M0 360 Q140 290 260 350 T400 320 V460 H0 Z" fill="#0F172A" />
        </svg>

        <div className="relative z-10 flex min-h-[340px] sm:min-h-[380px] flex-col justify-between p-4 sm:p-6">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-200 backdrop-blur">
              <Sparkles className="h-3 w-3" />
              {activeSlide.category}
            </span>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause motivational slideshow' : 'Play motivational slideshow'}
              className="inline-flex items-center gap-1 rounded-xl border border-white/20 bg-black/30 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-black/45"
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
          </div>

          {/* Animated Headline & Message */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.45 }}
              className="my-6 space-y-3"
            >
              <Quote className="h-7 w-7 text-emerald-300 opacity-85" />
              <h2 className="font-display text-xl sm:text-2xl font-extrabold leading-snug text-white">
                “{activeSlide.headline}”
              </h2>
              <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                {activeSlide.message}
              </p>
              {activeSlide.attribution && (
                <div className="pt-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  — {activeSlide.attribution}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Controls + Dots */}
          <div className="flex items-center justify-between gap-2 border-t border-white/15 pt-4">
            <div className="flex items-center gap-1.5">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Show slide ${idx + 1}: ${s.category}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === index ? 'w-6 bg-emerald-400' : 'w-2 bg-white/35 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous motivational slide"
                className="rounded-xl border border-white/20 bg-black/25 p-1.5 text-white hover:bg-black/45"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next motivational slide"
                className="rounded-xl border border-white/20 bg-black/25 p-1.5 text-white hover:bg-black/45"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 8-Category Jump Pills */}
      <div className="mac-glass rounded-3xl p-5 shadow-sm space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
          Motivational Themes (Jump to Slide)
        </div>
        <div className="flex flex-wrap gap-1.5">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(idx)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                idx === index
                  ? 'bg-emerald-700 text-white'
                  : 'border border-slate-200/80 dark:border-slate-700 bg-white/75 dark:bg-slate-900/75 text-slate-700 dark:text-slate-200 hover:border-emerald-400'
              }`}
            >
              {s.category}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};
