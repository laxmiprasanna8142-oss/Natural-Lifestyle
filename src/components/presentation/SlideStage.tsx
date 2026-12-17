import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Sparkles,
  ThumbsUp,
} from 'lucide-react';
import type {
  AnimationCue,
  Category,
  HealthTopic,
  Slide,
  SlideTemplateId,
  SlideTransitionEffect,
  StoryScenePreset,
} from '../../types/health';
import { BrandLogo } from '../brand/BrandLogo';
import { AudioWaveform } from './AudioWaveform';
import { AvatarVisualBackdrop, LuminousAvatarGuide } from './AvatarVisualBackdrop';
import { CinematicStoryScene } from './CinematicStoryScene';
import { SentenceHighlighter } from './SentenceHighlighter';

interface SlideStageProps {
  topic: HealthTopic;
  nextTopicPreview?: HealthTopic | null;
  category?: Category;
  slide: Slide;
  slideIndex: number;
  totalSlides: number;
  sentences: string[];
  activeSentenceIndex: number;
  activeCue?: AnimationCue | null;
  isPlayingAudio: boolean;
  isMuted: boolean;
  audioLevels: number[];
  showSentenceHighlight: boolean;
  showProgressBar: boolean;
  transitionCountdownSec: number | null;
  templateOverride?: SlideTemplateId;
  transitionOverride?: SlideTransitionEffect;
  scenePresetOverride?: StoryScenePreset | 'auto';
}

const EFFECT_ROTATION: Exclude<SlideTransitionEffect, 'auto'>[] = [
  'zoom',
  'push',
  'cube',
  'curtain',
  'parallax',
  'dissolve',
];

function resolveTemplate(slide: Slide, slideIndex: number): Exclude<SlideTemplateId, 'auto'> {
  if (slide.templateId && slide.templateId !== 'auto') return slide.templateId;
  switch (slide.layoutType) {
    case 'intro':
      return 'aurora_hero';
    case 'myth_fact':
      return 'comparison_duel';
    case 'explainer':
    case 'did_you_know':
      return 'spotlight_orb';
    case 'action':
      return 'checklist_cards';
    case 'habit':
      return 'timeline_flow';
    case 'knowledge_check':
    case 'references':
      return 'quiz_cinema';
    default:
      return slideIndex % 2 === 0 ? 'bento_grid' : 'split_showcase';
  }
}

function resolveTransitionVariants(
  slide: Slide,
  slideIndex: number
): { variants: Variants; effectName: string } {
  const chosen =
    slide.transitionEffect && slide.transitionEffect !== 'auto'
      ? slide.transitionEffect
      : EFFECT_ROTATION[slideIndex % EFFECT_ROTATION.length];

  switch (chosen) {
    case 'zoom':
      return {
        effectName: 'Cinematic Zoom',
        variants: {
          initial: { opacity: 0, scale: 0.91, filter: 'blur(4px)' },
          animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
          exit: { opacity: 0, scale: 1.06, filter: 'blur(4px)' },
        },
      };
    case 'cube':
      return {
        effectName: '3D Morph Turn',
        variants: {
          initial: { opacity: 0, rotateY: 16, x: 40, scale: 0.96 },
          animate: { opacity: 1, rotateY: 0, x: 0, scale: 1 },
          exit: { opacity: 0, rotateY: -16, x: -40, scale: 0.96 },
        },
      };
    case 'curtain':
      return {
        effectName: 'Curtain Reveal',
        variants: {
          initial: { opacity: 0, clipPath: 'inset(0 45% 0 45%)' },
          animate: { opacity: 1, clipPath: 'inset(0 0% 0 0%)' },
          exit: { opacity: 0, clipPath: 'inset(0 45% 0 45%)' },
        },
      };
    case 'parallax':
      return {
        effectName: 'Parallax Glide',
        variants: {
          initial: { opacity: 0, x: 56, y: 18, scale: 0.97 },
          animate: { opacity: 1, x: 0, y: 0, scale: 1 },
          exit: { opacity: 0, x: -56, y: -18, scale: 0.97 },
        },
      };
    case 'dissolve':
      return {
        effectName: 'Soft Dissolve',
        variants: {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -12 },
        },
      };
    case 'push':
    default:
      return {
        effectName: 'Slide Push',
        variants: {
          initial: { opacity: 0, x: 64 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -64 },
        },
      };
  }
}

export const SlideStage: React.FC<SlideStageProps> = ({
  topic,
  nextTopicPreview,
  category,
  slide,
  slideIndex,
  totalSlides,
  sentences,
  activeSentenceIndex,
  activeCue = null,
  isPlayingAudio,
  isMuted,
  audioLevels,
  showSentenceHighlight,
  showProgressBar,
  transitionCountdownSec,
  templateOverride,
  transitionOverride,
  scenePresetOverride,
}) => {
  const [revealedQuiz, setRevealedQuiz] = useState(false);
  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number | null>(null);

  useEffect(() => {
    setRevealedQuiz(false);
    setSelectedQuizIdx(null);
    if (slide.layoutType !== 'knowledge_check') return undefined;
    const timer = window.setTimeout(() => setRevealedQuiz(true), 6500);
    return () => window.clearTimeout(timer);
  }, [slide.id, slide.layoutType]);

  const effectiveSlide: Slide = {
    ...slide,
    ...(templateOverride && templateOverride !== 'auto' ? { templateId: templateOverride } : {}),
    ...(transitionOverride && transitionOverride !== 'auto'
      ? { transitionEffect: transitionOverride }
      : {}),
    ...(scenePresetOverride && scenePresetOverride !== 'auto'
      ? {
          storyScene: {
            ...(slide.storyScene || {
              preset: scenePresetOverride,
              animationStyle: 'cinematic_gsap',
              sceneTitle: slide.title,
              sceneDescription: slide.summary,
              characters: [],
              environment: 'Health Education Studio',
            }),
            preset: scenePresetOverride,
          },
        }
      : {}),
  };

  const template = resolveTemplate(effectiveSlide, slideIndex);
  const darkCinema = template === 'spotlight_orb' || template === 'aurora_hero';
  const { variants, effectName } = resolveTransitionVariants(effectiveSlide, slideIndex);
  const progressPct = totalSlides > 0 ? ((slideIndex + 1) / totalSlides) * 100 : 0;
  const isFinalSlide = slideIndex + 1 >= totalSlides;

  return (
    <div
      style={{ perspective: '1400px' }}
      className={`relative aspect-video w-full overflow-hidden rounded-3xl border shadow-tv flex flex-col justify-between p-5 sm:p-7 lg:p-9 transition-colors duration-700 ${
        darkCinema
          ? 'border-cyan-400/25 bg-gradient-to-br from-[#061829] via-[#0B2D45] to-[#0B3E3E] text-white'
          : 'border-medical-100/80 tv-stage-bg text-slate-900'
      }`}
    >
      {/* Avatar-inspired Bioluminescent Backdrop */}
      <AvatarVisualBackdrop
        darkCinema={darkCinema}
        isSpeaking={isPlayingAudio}
        audioLevels={audioLevels}
      />

      {/* Top Metadata Bar */}
      <div className="relative z-10 flex items-center justify-between gap-3 min-w-0">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <div className={`shrink-0 ${darkCinema ? 'rounded-2xl bg-white/95 px-2.5 py-1 shadow-sm' : ''}`}>
            <BrandLogo size="sm" />
          </div>
          <div className={`hidden h-6 w-px shrink-0 sm:block ${darkCinema ? 'bg-white/20' : 'bg-slate-200'}`} />
          <div className="hidden sm:flex items-center gap-2 min-w-0 flex-1">
            <span
              className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                darkCinema
                  ? 'border-cyan-300/30 bg-cyan-400/15 text-cyan-100'
                  : 'border-tealcare-100 bg-tealcare-50 text-tealcare-700'
              }`}
            >
              {category?.name || 'Education'}
            </span>
            <span
              className={`text-xs font-medium truncate min-w-0 ${
                darkCinema ? 'text-cyan-100/80' : 'text-slate-500'
              }`}
            >
              {topic.title}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <LuminousAvatarGuide
            isSpeaking={isPlayingAudio}
            audioLevels={audioLevels}
            darkCinema={darkCinema}
          />
          <AudioWaveform active={isPlayingAudio} muted={isMuted} levels={audioLevels} />
          <span
            className={`hidden md:inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              darkCinema ? 'bg-white/10 text-cyan-100' : 'bg-slate-900/5 text-slate-600'
            }`}
          >
            {effectName}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              darkCinema ? 'bg-cyan-400/20 text-cyan-100' : 'bg-slate-900/5 text-slate-700'
            }`}
          >
            {slideIndex + 1} / {totalSlides}
          </span>
        </div>
      </div>

      {/* Main Animated PowerPoint Slide Stage */}
      <div className="relative z-10 my-2.5 flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${slide.id}-${template}`}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            {renderTemplateBody({
              template,
              slide: effectiveSlide,
              topic,
              activeCue,
              isPlayingAudio,
              darkCinema,
              revealedQuiz,
              selectedQuizIdx,
              onSelectQuizOption: (idx) => {
                setSelectedQuizIdx(idx);
                setRevealedQuiz(true);
              },
              onToggleQuiz: () => setRevealedQuiz((v) => !v),
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Captions, Next-Topic Interstitial & Progress Bar */}
      <div className="relative z-10 space-y-2">
        <div className="flex items-end justify-between gap-4">
          <div className="flex-1">
            <SentenceHighlighter
              sentences={sentences}
              activeIndex={activeSentenceIndex}
              visible={showSentenceHighlight}
            />
          </div>

          {transitionCountdownSec !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="shrink-0 rounded-2xl bg-gradient-to-r from-medical-600 to-tealcare-600 px-4 py-2 text-xs font-semibold text-white shadow-card flex items-center gap-2"
            >
              {isFinalSlide && nextTopicPreview ? (
                <>
                  <span>Up Next: {nextTopicPreview.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                  <span>{transitionCountdownSec}s</span>
                </>
              ) : (
                <span>Next slide in {transitionCountdownSec}s…</span>
              )}
            </motion.div>
          )}
        </div>

        <div
          className={`flex items-center justify-between gap-4 text-[11px] ${
            darkCinema ? 'text-cyan-100/70' : 'text-slate-500'
          }`}
        >
          <span className="truncate">
            General health awareness only — consult a qualified clinician for medical advice.
          </span>
          {topic.references[0] && (
            <span className="hidden sm:inline shrink-0 font-medium">
              Ref: {topic.references[0].organization}
            </span>
          )}
        </div>

        {showProgressBar && (
          <div
            className={`h-1.5 w-full overflow-hidden rounded-full ${
              darkCinema ? 'bg-white/15' : 'bg-slate-200/80'
            }`}
          >
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-teal-400 to-emerald-400"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.45 }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

function renderTemplateBody(params: {
  template: Exclude<SlideTemplateId, 'auto'>;
  slide: Slide;
  topic: HealthTopic;
  activeCue: AnimationCue | null;
  isPlayingAudio: boolean;
  darkCinema: boolean;
  revealedQuiz: boolean;
  selectedQuizIdx: number | null;
  onSelectQuizOption: (idx: number) => void;
  onToggleQuiz: () => void;
}): React.ReactNode {
  const {
    template,
    slide,
    topic,
    activeCue,
    isPlayingAudio,
    darkCinema,
    revealedQuiz,
    selectedQuizIdx,
    onSelectQuizOption,
    onToggleQuiz,
  } = params;

  const sceneSlot = (
    <CinematicStoryScene
      slide={slide}
      activeCue={activeCue}
      isPlaying={isPlayingAudio}
      darkCinema={darkCinema}
    />
  );

  // 1. AURORA HERO TEMPLATE (Cinematic Title Cover — Scene Left/Center, Content Right)
  if (template === 'aurora_hero') {
    return (
      <div className="h-full grid items-center gap-6 lg:grid-cols-12">
        <div className="hidden lg:flex lg:col-span-6 h-full max-h-[385px] items-center justify-center">
          <div className="relative h-full w-full rounded-3xl p-1.5 bg-gradient-to-br from-cyan-400/25 to-emerald-400/15 ring-1 ring-white/20">
            {sceneSlot}
          </div>
        </div>
        <div className="lg:col-span-6 space-y-3.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-200">
            <Sparkles className="h-3.5 w-3.5" />
            {slide.subtitle || 'Featured Awareness Presentation'}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.1]">
            {slide.title}
          </h1>
          <p className="text-sm sm:text-base text-cyan-100/90 leading-relaxed">
            {slide.summary}
          </p>
          <div className="grid gap-2.5 pt-1">
            {slide.keyPoints.slice(0, 3).map((pt, idx) => (
              <motion.div
                key={pt}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + idx * 0.1 }}
                className="flex items-start gap-2.5 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <span className="text-xs sm:text-sm text-white/95 leading-snug">{pt}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 2. SPOTLIGHT ORB TEMPLATE (Avatar Movie Bioluminescent Cinema)
  if (template === 'spotlight_orb') {
    return (
      <div className="h-full grid items-center gap-6 lg:grid-cols-12">
        <div className="hidden lg:flex lg:col-span-5 h-full max-h-[380px] items-center justify-center">
          <div className="h-full w-full rounded-3xl p-1.5 bg-gradient-to-tr from-cyan-400/25 via-teal-400/15 to-emerald-400/25 ring-1 ring-cyan-200/30 shadow-[0_0_50px_rgba(34,211,238,0.2)]">
            {sceneSlot}
          </div>
        </div>
        <div className="lg:col-span-7 space-y-3.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-200">
            <Lightbulb className="h-3.5 w-3.5" />
            {slide.layoutType === 'explainer' ? 'Smart Health Explainer' : 'Did You Know?'}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
            {slide.title}
          </h1>
          <p className="text-sm sm:text-base text-cyan-100/90 leading-relaxed">{slide.summary}</p>

          {slide.explainer && (
            <div className="rounded-2xl border border-cyan-300/25 bg-white/10 p-4 backdrop-blur-md">
              <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                {slide.explainer.complexTerm}
              </div>
              <div className="mt-1 text-sm sm:text-base font-semibold text-white">
                {slide.explainer.simpleMeaning}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-cyan-100/85">
                {slide.explainer.howItWorks}
              </div>
            </div>
          )}

          {slide.didYouKnow && (
            <div className="rounded-2xl border border-emerald-300/30 bg-emerald-400/15 p-4 backdrop-blur-md">
              <p className="text-sm sm:text-base font-semibold text-white">
                {slide.didYouKnow.fact}
              </p>
              <p className="mt-1 text-xs font-medium text-emerald-200">
                Source: {slide.didYouKnow.source}
              </p>
            </div>
          )}

          <div className="space-y-1.5">
            {slide.keyPoints.slice(0, 3).map((pt, idx) => (
              <motion.div
                key={pt}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.18 + idx * 0.1 }}
                className="flex items-center gap-2.5 text-xs sm:text-sm text-cyan-50"
              >
                <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]" />
                <span>{pt}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 3. BENTO GRID TEMPLATE (Modern PowerPoint Mosaic Cards)
  if (template === 'bento_grid') {
    return (
      <div className="h-full flex flex-col justify-center gap-3.5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="rounded-full bg-medical-100 px-3 py-1 text-xs font-bold text-medical-800">
              {slide.subtitle || 'Health Insights'}
            </span>
            <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {slide.title}
            </h1>
          </div>
          {slide.practicalTip && (
            <div className="max-w-md rounded-2xl border border-tealcare-200 bg-tealcare-50/90 px-4 py-2 text-xs font-semibold text-tealcare-900">
              Tip: {slide.practicalTip}
            </div>
          )}
        </div>

        <div className="grid flex-1 gap-3.5 lg:grid-cols-12">
          <div className="hidden lg:block lg:col-span-5 max-h-[300px]">{sceneSlot}</div>
          <div className="lg:col-span-7 grid gap-2.5 sm:grid-cols-2">
            <div className="sm:col-span-2 rounded-2xl border border-medical-200 bg-white/95 p-3.5 shadow-sm">
              <p className="text-sm font-semibold text-slate-800">{slide.summary}</p>
            </div>
            {slide.keyPoints.slice(0, 4).map((pt, idx) => (
              <motion.div
                key={pt}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.12 + idx * 0.08 }}
                className="rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-sm flex items-start gap-2.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-medical-600 to-tealcare-600 text-[11px] font-bold text-white">
                  0{idx + 1}
                </span>
                <p className="text-xs sm:text-[13px] font-medium text-slate-700 leading-snug">{pt}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 4. TIMELINE FLOW TEMPLATE (Connected PowerPoint Step Journey + Animated Scene)
  if (template === 'timeline_flow') {
    return (
      <div className="h-full grid items-center gap-5 lg:grid-cols-12">
        <div className="hidden lg:block lg:col-span-5 h-full max-h-[370px]">{sceneSlot}</div>
        <div className="lg:col-span-7 flex flex-col justify-center gap-3.5">
          <div>
            <span className="rounded-full bg-vital-100 px-3 py-1 text-xs font-bold text-vital-600">
              {slide.subtitle || 'Step-by-Step Routine'}
            </span>
            <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {slide.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{slide.summary}</p>
          </div>

          <div className="grid gap-2.5">
            {slide.keyPoints.slice(0, 3).map((pt, idx) => (
              <motion.div
                key={pt}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + idx * 0.12 }}
                className="flex items-center gap-3 rounded-2xl border border-medical-100 bg-white/95 p-3 shadow-sm"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-medical-600 text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <p className="text-xs sm:text-sm font-medium text-slate-800">{pt}</p>
              </motion.div>
            ))}
          </div>

          {slide.habitOfDay && (
            <div className="rounded-2xl border border-vital-200 bg-gradient-to-r from-vital-50 to-tealcare-50 px-4 py-2.5 flex items-center gap-2.5">
              <ThumbsUp className="h-4 w-4 shrink-0 text-vital-600" />
              <div className="text-xs text-slate-800">
                <strong className="text-vital-600">Healthy Habit: {slide.habitOfDay.title}</strong> —{' '}
                {slide.habitOfDay.step}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 5. COMPARISON DUEL TEMPLATE (PowerPoint Myth vs Fact + Story Scene)
  if (template === 'comparison_duel') {
    return (
      <div className="h-full grid items-center gap-5 lg:grid-cols-12">
        <div className="hidden lg:block lg:col-span-5 h-full max-h-[370px]">{sceneSlot}</div>
        <div className="lg:col-span-7 flex flex-col justify-center gap-3">
          <div>
            <span className="rounded-full bg-tealcare-100 px-3 py-1 text-xs font-bold text-tealcare-700">
              Myth vs Verified Medical Fact
            </span>
            <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {slide.title}
            </h1>
          </div>

          {slide.mythFact && (
            <div className="grid gap-3 sm:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                className="rounded-2xl border-2 border-rose-200 bg-gradient-to-br from-rose-50 to-white p-4 shadow-sm"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-rose-700">
                  <AlertCircle className="h-3.5 w-3.5" /> Myth
                </div>
                <p className="mt-2 text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                  {slide.mythFact.myth}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12 }}
                className="rounded-2xl border-2 border-vital-300 bg-gradient-to-br from-vital-50 to-white p-4 shadow-sm"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full bg-vital-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-vital-600">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Fact
                </div>
                <p className="mt-2 text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                  {slide.mythFact.fact}
                </p>
              </motion.div>
            </div>
          )}

          <div className="space-y-1.5">
            {slide.keyPoints.slice(0, 3).map((pt) => (
              <div
                key={pt}
                className="rounded-xl border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs text-slate-700"
              >
                ✓ {pt}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 6. CHECKLIST CARDS TEMPLATE (What Should You Do? + Story Scene)
  if (template === 'checklist_cards') {
    return (
      <div className="h-full grid items-center gap-6 lg:grid-cols-12">
        <div className="hidden lg:flex lg:col-span-5 h-full max-h-[370px]">{sceneSlot}</div>
        <div className="lg:col-span-7 space-y-3">
          <div>
            <span className="rounded-full bg-vital-100 px-3 py-1 text-xs font-bold text-vital-600">
              What Should You Do?
            </span>
            <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {slide.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{slide.summary}</p>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {slide.keyPoints.slice(0, 4).map((pt, idx) => (
              <motion.div
                key={pt}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + idx * 0.1 }}
                className="flex items-start gap-2.5 rounded-2xl border border-tealcare-100 bg-white/95 p-3 shadow-sm"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-vital-500 text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-slate-800 leading-snug">
                  {pt}
                </span>
              </motion.div>
            ))}
          </div>
          {slide.practicalTip && (
            <div className="rounded-2xl border border-medical-200 bg-medical-50/90 px-4 py-2 text-xs font-semibold text-medical-900">
              Daily Action: {slide.practicalTip}
            </div>
          )}
        </div>
      </div>
    );
  }

  // 7. QUIZ CINEMA TEMPLATE (Knowledge Check & References Finale + Scene)
  if (template === 'quiz_cinema') {
    return (
      <div className="h-full grid items-center gap-6 lg:grid-cols-12">
        <div className="hidden lg:flex lg:col-span-5 h-full max-h-[370px]">{sceneSlot}</div>
        <div className="lg:col-span-7 space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-medical-600 px-3 py-1 text-xs font-bold text-white">
            <HelpCircle className="h-3.5 w-3.5" />
            {slide.layoutType === 'references' ? 'Sources & Conclusion' : 'Knowledge Check & Review'}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            {slide.title}
          </h1>
          <p className="text-sm text-slate-600">{slide.summary}</p>

          {slide.knowledgeCheck && (
            <div className="rounded-2xl border border-medical-200 bg-white/95 p-3.5 shadow-card">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs sm:text-sm font-bold text-slate-900">
                  {slide.knowledgeCheck.question}
                </p>
                <button
                  type="button"
                  onClick={onToggleQuiz}
                  className="shrink-0 text-xs font-semibold text-tealcare-700 hover:underline"
                >
                  {revealedQuiz ? 'Hide' : 'Reveal'}
                </button>
              </div>
              <div className="mt-2 space-y-1">
                {slide.knowledgeCheck.options.map((opt, idx) => {
                  const isCorrect = idx === slide.knowledgeCheck?.correctIndex;
                  const isPicked = selectedQuizIdx === idx;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => onSelectQuizOption(idx)}
                      className={`w-full text-left rounded-xl border px-3 py-1.5 text-xs transition ${
                        revealedQuiz && isCorrect
                          ? 'border-vital-500 bg-vital-50 font-bold text-slate-900'
                          : revealedQuiz && isPicked && !isCorrect
                          ? 'border-rose-300 bg-rose-50 text-rose-800'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-medical-300 hover:bg-medical-50/40'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </button>
                  );
                })}
              </div>
              {revealedQuiz && (
                <p className="mt-1.5 text-xs font-semibold text-tealcare-700">
                  ✓ {slide.knowledgeCheck.explanation}
                </p>
              )}
            </div>
          )}

          {topic.references.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white/90 p-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                <BookOpen className="h-3.5 w-3.5 text-medical-600" /> Credible Medical Sources
              </div>
              <div className="mt-1 grid gap-1 sm:grid-cols-2 text-[11px] text-slate-600">
                {topic.references.slice(0, 4).map((ref) => (
                  <div key={ref.title} className="truncate">
                    <strong className="text-slate-800">{ref.organization}:</strong> {ref.title}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 8. SPLIT SHOWCASE TEMPLATE (Default Crisp PowerPoint Split + Story Scene)
  return (
    <div className="h-full grid items-center gap-6 lg:grid-cols-12">
      <div className="hidden lg:flex lg:col-span-5 h-full max-h-[370px]">{sceneSlot}</div>
      <div className="lg:col-span-7 space-y-3.5">
        {slide.subtitle && (
          <span className="inline-block rounded-full bg-medical-100 px-3 py-1 text-xs font-bold text-medical-800">
            {slide.subtitle}
          </span>
        )}
        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight">
          {slide.title}
        </h1>
        <p className="text-sm sm:text-base lg:text-lg font-medium text-slate-700 leading-relaxed">
          {slide.summary}
        </p>
        <ul className="space-y-2">
          {slide.keyPoints.slice(0, 4).map((pt, idx) => (
            <motion.li
              key={pt}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + idx * 0.08 }}
              className="flex items-start gap-2.5 text-xs sm:text-sm lg:text-[15px] text-slate-700"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tealcare-600" />
              <span>{pt}</span>
            </motion.li>
          ))}
        </ul>
        {slide.practicalTip && (
          <div className="inline-flex items-center gap-2 rounded-xl border border-tealcare-100 bg-tealcare-50/90 px-3.5 py-2 text-xs sm:text-sm font-medium text-tealcare-900">
            <Sparkles className="h-4 w-4 shrink-0 text-tealcare-600" />
            <span>
              <strong>Practical Tip:</strong> {slide.practicalTip}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
