import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  BookOpen,
  Captions,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Film,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  PlaySquare,
  RotateCcw,
  Share2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';
import { getStoryScenesForFact, getVideosForIndianFact } from '../../data/indianStoriesData';
import { checkAudioBackendHealth, fetchSlideNarration } from '../../services/aiService';
import type { IndianFact } from '../../types/health';
import { AnimatedIndianStoryCanvas } from './AnimatedIndianStoryCanvas';

interface IndianStoryPlayerProps {
  fact: IndianFact;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onShare: () => void;
  onClose?: () => void;
}

export const IndianStoryPlayer: React.FC<IndianStoryPlayerProps> = ({
  fact,
  isFavorite,
  onToggleFavorite,
  onShare,
  onClose,
}) => {
  const { settings, reducedMotion } = useHealthData();
  const scenes = useMemo(() => getStoryScenesForFact(fact), [fact]);
  const videos = useMemo(() => getVideosForIndianFact(fact), [fact]);

  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [showDetailedText, setShowDetailedText] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [elevenLabsAvailable, setElevenLabsAvailable] = useState<boolean | null>(null);
  const [detectedAspect, setDetectedAspect] = useState<'portrait' | 'landscape'>(
    fact.featuredVideoAspect === 'landscape' ? 'landscape' : 'portrait'
  );
  const hasFeaturedVideo = Boolean(fact.featuredVideoUrl);
  const isLandscapeVideo =
    fact.featuredVideoAspect === 'landscape' ||
    (fact.featuredVideoAspect !== 'portrait' && detectedAspect === 'landscape');

  const stageShellRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const advanceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    void checkAudioBackendHealth().then((res) =>
      setElevenLabsAvailable(res.elevenLabsConfigured)
    );
  }, []);

  const activeScene = scenes[sceneIdx] || scenes[0];

  const stopNarration = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  // Reset to Video/Scene 1 whenever the chosen fact changes
  useEffect(() => {
    stopNarration();
    setSceneIdx(0);
    setIsPlaying(true);
    setDetectedAspect(fact.featuredVideoAspect === 'landscape' ? 'landscape' : 'portrait');
  }, [fact.id, fact.featuredVideoUrl, fact.featuredVideoAspect, stopNarration]);

  // Synchronized voice narration + auto-advance across scenes (only when no featured MP4 is active)
  useEffect(() => {
    stopNarration();
    if (hasFeaturedVideo || !isPlaying || !activeScene) return undefined;

    const controller = new AbortController();

    const scheduleFallbackAdvance = (sec: number) => {
      advanceTimerRef.current = window.setTimeout(() => {
        setSceneIdx((curr) => (curr + 1 < scenes.length ? curr + 1 : 0));
      }, sec * 1000);
    };

    const run = async () => {
      try {
        if (isMuted) {
          scheduleFallbackAdvance(activeScene.durationSec || 8);
          return;
        }

        // Only query ElevenLabs endpoint when backend reports ELEVENLABS_API_KEY configured
        if (elevenLabsAvailable) {
          const payload = await fetchSlideNarration(
            {
              topicId: fact.id,
              slideId: activeScene.id,
              text: activeScene.narrationText,
              voiceId: settings.defaultVoiceId,
              speed: settings.defaultSpeed || 0.94,
              voiceSettings: settings.defaultVoiceSettings,
            },
            controller.signal
          );

          if (controller.signal.aborted) return;

          if (payload.source === 'elevenlabs' && payload.audioUrl) {
            const audio = new Audio(payload.audioUrl);
            audioRef.current = audio;
            audio.onended = () => {
              setSceneIdx((curr) => (curr + 1 < scenes.length ? curr + 1 : 0));
            };
            try {
              await audio.play();
              return;
            } catch {
              // fall through cleanly
            }
          }
        }

        if (controller.signal.aborted) return;

        // Graceful Web Speech synthesis fallback (natural voice or timed scene progression)
        if (
          settings.enableSpeechFallback &&
          typeof window !== 'undefined' &&
          'speechSynthesis' in window
        ) {
          const utter = new SpeechSynthesisUtterance(activeScene.narrationText);
          const voices = window.speechSynthesis.getVoices();
          const englishPreferred =
            voices.find(
              (v) =>
                v.lang.toLowerCase().startsWith('en') &&
                /aria|jenny|sonia|samantha|libby|google/i.test(v.name)
            ) || voices.find((v) => v.lang.toLowerCase().startsWith('en'));
          if (englishPreferred) utter.voice = englishPreferred;
          utter.rate = 0.96;
          utter.onend = () => {
            if (!controller.signal.aborted) {
              setSceneIdx((curr) => (curr + 1 < scenes.length ? curr + 1 : 0));
            }
          };
          utter.onerror = () => {
            if (!controller.signal.aborted) {
              scheduleFallbackAdvance(activeScene.durationSec || 8);
            }
          };
          window.speechSynthesis.speak(utter);
        } else {
          scheduleFallbackAdvance(activeScene.durationSec || 8);
        }
      } catch {
        // Ignore expected AbortError cleanly during scene navigation
      }
    };

    void run().catch(() => undefined);

    return () => {
      controller.abort();
      stopNarration();
    };
  }, [
    fact.id,
    hasFeaturedVideo,
    activeScene,
    isPlaying,
    isMuted,
    elevenLabsAvailable,
    scenes.length,
    settings.defaultSpeed,
    settings.defaultVoiceId,
    settings.defaultVoiceSettings,
    settings.enableSpeechFallback,
    stopNarration,
  ]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && stageShellRef.current) {
        await stageShellRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // ignore
    }
  };

  const replayStory = () => {
    stopNarration();
    setSceneIdx(0);
    setIsPlaying(true);
  };

  return (
    <section
      aria-label={`Animated story for ${fact.questionHeading}`}
      className="mac-glass rounded-3xl p-5 sm:p-7 shadow-mac space-y-6"
    >
      {/* Top Story Title & Header Controls */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200/70 dark:border-slate-800 pb-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-1 text-xs font-bold text-emerald-900 dark:text-emerald-200">
              <Film className="h-3.5 w-3.5" />
              Animated Story Documentary
            </span>
            <span className="rounded-full bg-amber-100 dark:bg-amber-950/70 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:text-amber-200">
              {fact.evidenceClassification}
            </span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
            {fact.questionHeading}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleFavorite}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
              isFavorite
                ? 'border-rose-300 bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-200'
                : 'border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 hover:border-emerald-400'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5 fill-current" />
            <span>{isFavorite ? 'Saved' : 'Save'}</span>
          </button>
          <button
            type="button"
            onClick={onShare}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 px-3 py-2 text-xs font-bold hover:border-emerald-400"
          >
            <Share2 className="h-3.5 w-3.5" /> Share
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close story player"
              className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Animated Story Header when an HD Animated Story Video replaces legacy slides */}
      {fact.featuredVideoUrl && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-300/60 dark:border-amber-700/50 bg-amber-50/70 dark:bg-amber-950/30 px-4 py-2.5">
          <span className="text-xs font-bold text-amber-950 dark:text-amber-200">
            ✨ Animated Story Feature: {fact.featuredVideoTitle || fact.questionHeading}
          </span>
          <span className="rounded-full bg-emerald-700 px-3 py-1 text-[11px] font-bold text-white shadow-sm">
            HD Animated Story
          </span>
        </div>
      )}

      {/* Gorgeous Cinema Player for Featured Animated MP4 + 3 Layers & Verdict */}
      {fact.featuredVideoUrl ? (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Sleek Widescreen (16:9) or Portrait (9:16) Cinema Theater */}
          <div
            className={`${
              isLandscapeVideo ? 'lg:col-span-12' : 'lg:col-span-5'
            } flex flex-col items-center justify-center rounded-3xl border border-amber-400/35 bg-gradient-to-b from-[#091C2A] via-[#0F2A26] to-[#08151E] p-4 shadow-tv`}
          >
            <div
              className={
                isLandscapeVideo
                  ? 'relative w-full aspect-video max-h-[460px] overflow-hidden rounded-2xl border border-emerald-400/30 bg-black shadow-2xl'
                  : 'relative w-full max-w-[300px] aspect-[9/16] overflow-hidden rounded-2xl border border-emerald-400/30 bg-black shadow-2xl'
              }
            >
              <video
                src={fact.featuredVideoUrl}
                controls
                playsInline
                preload="metadata"
                onLoadedMetadata={(e) => {
                  const vid = e.currentTarget;
                  if (vid.videoWidth && vid.videoHeight) {
                    setDetectedAspect(vid.videoWidth > vid.videoHeight ? 'landscape' : 'portrait');
                  }
                }}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="mt-3 text-center text-[11px] font-semibold text-emerald-200/90">
              {fact.featuredVideoTitle
                ? `Turn sound on — ${fact.featuredVideoTitle}`
                : 'Turn sound on for the narrated animated documentary'}
            </div>
          </div>

          {/* 3-Layer Visual Story Breakdown + Verdict Scorecard */}
          <div
            className={
              isLandscapeVideo
                ? 'lg:col-span-12 grid gap-4 lg:grid-cols-12 items-start'
                : 'lg:col-span-7 space-y-4'
            }
          >
            {fact.threeLayers && fact.threeLayers.length > 0 && (
              <div className={`${isLandscapeVideo ? 'lg:col-span-7' : ''} space-y-2.5`}>
                <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  Three Layers Covered in This Story
                </h3>
                <div className="grid gap-2.5">
                  {fact.threeLayers.map((layerObj, idx) => (
                    <div
                      key={layerObj.layer}
                      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 p-3.5 shadow-sm"
                    >
                      <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-700 text-[10px] text-white">
                          {idx + 1}
                        </span>
                        <span>{layerObj.layer}</span>
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                        {layerObj.highlights.map((h) => (
                          <li key={h}>• {h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {fact.verdictBreakdown && fact.verdictBreakdown.length > 0 && (
              <div
                className={`${
                  isLandscapeVideo ? 'lg:col-span-5' : ''
                } rounded-2xl border border-emerald-300/70 dark:border-emerald-800 bg-gradient-to-br from-emerald-50/90 via-white to-amber-50/70 dark:from-slate-900 dark:to-emerald-950/40 p-4 space-y-2.5 shadow-sm`}
              >
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
                  Evidence Classification — The Verdict
                </div>
                <div className="space-y-2">
                  {fact.verdictBreakdown.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-2 rounded-xl bg-white/80 dark:bg-slate-950/70 px-3 py-1.5 text-xs"
                    >
                      <span className="font-medium text-slate-800 dark:text-slate-200">
                        {row.label}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          row.tone === 'emerald'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                            : row.tone === 'teal'
                            ? 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-200'
                            : row.tone === 'amber'
                            ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200'
                        }`}
                      >
                        {row.rating}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Fullscreen-Capable Interactive Scene Stage + Control Bar */
        <div ref={stageShellRef} className="space-y-3 rounded-3xl">
        <div className="overflow-hidden rounded-3xl bg-slate-950">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${fact.id}-${activeScene.id}`}
              initial={reducedMotion ? false : { opacity: 0.72 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0.72 }}
              transition={{ duration: 0.25 }}
            >
              <AnimatedIndianStoryCanvas
                fact={fact}
                scene={activeScene}
                isPlaying={isPlaying}
                reducedMotion={reducedMotion}
                showSubtitles={showSubtitles}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Playback & Scene Stepper Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/85 dark:bg-slate-900/85 px-4 py-3 shadow-sm">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSceneIdx((i) => Math.max(0, i - 1))}
              disabled={sceneIdx === 0}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" /> Prev Scene
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-1.5 text-xs font-bold text-white hover:bg-emerald-800"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" /> Play Story
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setSceneIdx((i) => Math.min(scenes.length - 1, i + 1))}
              disabled={sceneIdx + 1 >= scenes.length}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold disabled:opacity-40"
            >
              Next Scene <ChevronRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={replayStory}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Replay
            </button>

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'Unmute story narration' : 'Mute story narration'}
              className="rounded-xl border border-slate-200 dark:border-slate-700 p-1.5"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4 text-rose-500" />
              ) : (
                <Volume2 className="h-4 w-4 text-emerald-600" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowSubtitles((s) => !s)}
              title="Toggle Subtitles"
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold ${
                showSubtitles
                  ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200'
                  : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              <Captions className="h-3.5 w-3.5" /> Subtitles
            </button>

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              aria-label="Toggle story fullscreen"
              className="rounded-xl border border-slate-200 dark:border-slate-700 p-1.5"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Interactive Scene Progress Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {scenes.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setSceneIdx(idx)}
                title={sc.heading}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  idx === sceneIdx
                    ? 'bg-emerald-700 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-emerald-100'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
      )}

      {/* Side-by-Side Honest Evidence Summary & Toggle for Detailed Explanation */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-amber-300/60 dark:border-amber-700/50 bg-amber-50/70 dark:bg-amber-950/30 p-4 text-xs">
          <strong className="block uppercase tracking-wider text-amber-900 dark:text-amber-200 mb-1">
            Traditional Belief
          </strong>
          <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
            {fact.traditionalBelief}
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-300/60 dark:border-emerald-700/50 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 text-xs">
          <strong className="block uppercase tracking-wider text-emerald-900 dark:text-emerald-200 mb-1">
            Verified Evidence
          </strong>
          <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
            {fact.verifiedEvidence}
          </p>
        </div>
      </div>

      {/* Key Takeaway Banner */}
      <div className="rounded-2xl bg-slate-900 dark:bg-emerald-950 p-4 text-white text-xs sm:text-sm">
        <strong className="text-emerald-300 uppercase tracking-wider mr-2">
          Key Takeaway:
        </strong>
        {fact.takeaway}
      </div>

      {/* Optional Detailed Explanation Toggle */}
      <div className="border-t border-slate-200/70 dark:border-slate-800 pt-4">
        <button
          type="button"
          onClick={() => setShowDetailedText((d) => !d)}
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-white/85 dark:bg-slate-900/85 px-4 py-2 text-xs font-bold text-emerald-900 dark:text-emerald-200 hover:bg-emerald-50 dark:hover:bg-emerald-950"
        >
          <FileText className="h-4 w-4" />
          {showDetailedText ? 'Hide Detailed Explanation' : 'Read Detailed Explanation & Sources'}
        </button>

        {showDetailedText && (
          <div className="mt-4 space-y-3 rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/75 dark:bg-slate-900/75 p-4 text-xs sm:text-sm">
            <div>
              <strong className="block text-emerald-700 dark:text-emerald-300 mb-1">
                Detailed Explanation
              </strong>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                {fact.detailedExplanation}
              </p>
            </div>
            <div>
              <strong className="block text-sky-700 dark:text-sky-300 mb-1">
                Historical & Cultural Background
              </strong>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                {fact.backgroundContext}
              </p>
            </div>
            {fact.references.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <BookOpen className="h-3.5 w-3.5 text-emerald-600" /> Reference Sources
                </div>
                {fact.references.map((ref) => (
                  <a
                    key={ref.title}
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs hover:border-emerald-400"
                  >
                    <span>
                      <strong>{ref.organization}:</strong> {ref.title}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Dedicated Section 5: "Watch and Explore" Verified Videos */}
      <div className="border-t border-slate-200/70 dark:border-slate-800 pt-5 space-y-3">
        <div className="flex items-center gap-2">
          <PlaySquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Watch and Explore — Verified Educational Videos
          </h3>
        </div>

        {videos.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {videos.map((v) => (
              <div
                key={v.youtubeId + v.title}
                className="overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 shadow-sm"
              >
                <div className="relative z-0 aspect-video w-full overflow-hidden isolate bg-slate-950">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>
                <div className="p-3.5 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      {v.creatorName}
                    </span>
                    <a
                      href={v.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-emerald-600"
                    >
                      YouTube <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {v.title}
                  </div>
                  {v.note && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{v.note}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-emerald-300/70 dark:border-emerald-800 bg-white/60 dark:bg-slate-900/60 p-5 text-center space-y-1.5">
            <PlaySquare className="mx-auto h-6 w-6 text-emerald-600 opacity-80" />
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
              Verified Educator Video Curations Pending for This Topic
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
              We never display unverified clips. Watch the multi-scene animated story above or open the credible institutional reference sources listed in Detailed Explanation.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
