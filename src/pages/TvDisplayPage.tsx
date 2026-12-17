import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ListVideo,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SlideStage } from '../components/presentation/SlideStage';
import { useHealthData } from '../context/HealthDataContext';
import { CURATED_VOICES } from '../data/categories';
import { usePresentationEngine } from '../hooks/usePresentationEngine';
import type {
  SlideTemplateId,
  SlideTransitionEffect,
  StoryScenePreset,
} from '../types/health';

export const TvDisplayPage: React.FC = () => {
  const { topicId } = useParams<{ topicId?: string }>();
  const navigate = useNavigate();
  const { publishedTopics, categories, settings } = useHealthData();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showHud, setShowHud] = useState(true);
  const [showTopicDrawer, setShowTopicDrawer] = useState(false);
  const [showEffectsDrawer, setShowEffectsDrawer] = useState(false);
  const [templateOverride, setTemplateOverride] = useState<SlideTemplateId>('auto');
  const [transitionOverride, setTransitionOverride] = useState<SlideTransitionEffect>('auto');
  const [scenePresetOverride, setScenePresetOverride] = useState<StoryScenePreset | 'auto'>('auto');
  const hideHudTimerRef = useRef<number | null>(null);

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );

  const engine = usePresentationEngine({
    topics: publishedTopics,
    initialTopicId: topicId,
    settings,
  });

  // Auto-hide controls after inactivity for clean signage viewing
  const bumpHudVisibility = () => {
    setShowHud(true);
    if (hideHudTimerRef.current !== null) {
      window.clearTimeout(hideHudTimerRef.current);
    }
    hideHudTimerRef.current = window.setTimeout(() => {
      if (!showTopicDrawer) setShowHud(false);
    }, 4500);
  };

  useEffect(() => {
    bumpHudVisibility();
    return () => {
      if (hideHudTimerRef.current !== null) window.clearTimeout(hideHudTimerRef.current);
    };
  }, [showTopicDrawer]); // eslint-disable-line react-hooks/exhaustive-deps

  // Track browser fullscreen state
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if browser restricts programmatic fullscreen without direct gesture
    }
  };

  // Remote-friendly keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      bumpHudVisibility();
      switch (e.key) {
        case ' ':
        case 'Enter':
          e.preventDefault();
          engine.togglePlayPause();
          break;
        case 'ArrowRight':
          e.preventDefault();
          engine.nextSlide();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          engine.prevSlide();
          break;
        case 'm':
        case 'M':
          engine.toggleMute();
          break;
        case 'r':
        case 'R':
          engine.replayNarration();
          break;
        case 'f':
        case 'F':
          void toggleFullscreen();
          break;
        case 't':
        case 'T':
          setShowTopicDrawer((v) => !v);
          break;
        case 'Escape':
          if (showTopicDrawer) setShowTopicDrawer(false);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [engine, showTopicDrawer]); // eslint-disable-line react-hooks/exhaustive-deps

  if (publishedTopics.length === 0 || !engine.currentTopic || !engine.currentSlide) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
        <h1 className="font-display text-2xl font-bold">No Published Presentations Available</h1>
        <p className="mt-2 max-w-md text-sm text-slate-300">
          Publish at least one health topic from the Admin Dashboard to run TV Display Mode.
        </p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-6 rounded-xl bg-medical-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-medical-700"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={bumpHudVisibility}
      onTouchStart={bumpHudVisibility}
      className="relative flex min-h-screen w-full flex-col items-center justify-center bg-slate-950 px-3 pt-3 pb-24 sm:px-5 sm:pt-4 lg:px-8 select-none overflow-hidden"
    >
      {/* 16:9 Presentation Stage */}
      <div className="w-full max-w-[1260px]">
        <SlideStage
          topic={engine.currentTopic}
          nextTopicPreview={engine.nextTopicPreview}
          category={categoryMap.get(engine.currentTopic.categoryId)}
          slide={engine.currentSlide}
          slideIndex={engine.slideIndex}
          totalSlides={engine.currentSlides.length}
          sentences={engine.sentences}
          activeSentenceIndex={engine.activeSentenceIndex}
          activeCue={engine.activeCue}
          isPlayingAudio={engine.status === 'playing'}
          isMuted={engine.isMuted}
          audioLevels={engine.audioLevels}
          showSentenceHighlight={settings.showSentenceHighlight}
          showProgressBar={settings.showProgressBar}
          transitionCountdownSec={engine.transitionCountdownSec}
          templateOverride={templateOverride}
          transitionOverride={transitionOverride}
          scenePresetOverride={scenePresetOverride}
        />
      </div>

      {/* Browser Autoplay Prompt Overlay (only if browser blocked unmuted start) */}
      {engine.autoplayBlocked && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => void engine.resume()}
            className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-medical-600 to-tealcare-600 px-8 py-4 text-lg font-bold text-white shadow-tv transition hover:scale-105"
          >
            <Play className="h-6 w-6 fill-current" />
            Click or Press Space to Start Voice Narration
          </button>
        </div>
      )}

      {/* Graceful Audio Fallback Banner + Manual Next Option */}
      {engine.audioError && (
        <div className="fixed top-4 right-4 z-40 flex max-w-md items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50/95 px-4 py-3 text-xs text-amber-900 shadow-lg backdrop-blur">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
          <div className="flex-1">{engine.audioError}</div>
          <button
            type="button"
            onClick={engine.nextSlide}
            className="shrink-0 rounded-lg bg-amber-600 px-3 py-1.5 font-semibold text-white hover:bg-amber-700"
          >
            Next Slide
          </button>
        </div>
      )}

      {/* Presentation Complete Banner (if continuous mode is off) */}
      {engine.status === 'completed' && (
        <div className="fixed bottom-24 z-40 flex items-center gap-4 rounded-2xl border border-medical-200 bg-white/95 px-5 py-3 shadow-tv">
          <span className="text-sm font-semibold text-slate-800">
            Presentation concluded.
          </span>
          <button
            type="button"
            onClick={engine.restartPresentation}
            className="rounded-xl bg-medical-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-medical-700"
          >
            Restart Topic
          </button>
        </div>
      )}

      {/* Auto-Hiding Remote-Friendly Bottom HUD */}
      <div
        className={`fixed bottom-4 left-1/2 z-30 -translate-x-1/2 transition-all duration-300 ${
          showHud ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 rounded-2xl border border-white/15 bg-slate-900/90 px-3 py-2 text-white shadow-tv backdrop-blur-md">
          <button
            type="button"
            onClick={() => navigate('/')}
            title="Exit Display Mode"
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Exit</span>
          </button>

          <div className="h-5 w-px bg-white/15" />

          <button
            type="button"
            onClick={engine.prevSlide}
            title="Previous Slide (Left Arrow)"
            className="rounded-xl p-2 hover:bg-white/10"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={engine.togglePlayPause}
            title="Play / Pause (Space)"
            className="inline-flex items-center gap-1.5 rounded-xl bg-medical-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-medical-500"
          >
            {engine.status === 'playing' || engine.status === 'transitioning' ? (
              <>
                <Pause className="h-4 w-4" /> Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" /> Play
              </>
            )}
          </button>

          <button
            type="button"
            onClick={engine.nextSlide}
            title="Next Slide (Right Arrow)"
            className="rounded-xl p-2 hover:bg-white/10"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={engine.replayNarration}
            title="Replay Narration (R)"
            className="rounded-xl p-2 hover:bg-white/10"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={engine.toggleMute}
            title="Mute / Unmute (M)"
            className="rounded-xl p-2 hover:bg-white/10"
          >
            {engine.isMuted ? (
              <VolumeX className="h-4 w-4 text-rose-400" />
            ) : (
              <Volume2 className="h-4 w-4 text-tealcare-400" />
            )}
          </button>

          {/* Sweet ElevenLabs Voice Selector */}
          <select
            aria-label="ElevenLabs AI Voice"
            value={engine.activeVoiceId}
            onChange={(e) => engine.setSelectedVoiceId(e.target.value)}
            className="hidden sm:block max-w-[165px] rounded-xl border border-white/15 bg-slate-800 px-2 py-1 text-xs font-semibold text-tealcare-200 focus:outline-none"
            title="Select ElevenLabs Voice"
          >
            {CURATED_VOICES.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>

          <span
            className={`hidden lg:inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-[11px] font-semibold ${
              engine.audioSource === 'human_recording'
                ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40'
                : engine.audioSource === 'elevenlabs'
                ? 'bg-tealcare-500/20 text-tealcare-200 border border-tealcare-400/35'
                : 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
            }`}
            title={
              engine.audioSource === 'human_recording'
                ? 'Playing real human voiceover recording'
                : engine.audioSource === 'elevenlabs'
                ? 'Playing ElevenLabs natural studio voice'
                : 'Device voice fallback — record/upload a real human voice in Admin or add ELEVENLABS_API_KEY in .env.local'
            }
          >
            {engine.audioSource === 'human_recording'
              ? 'Human Voice'
              : engine.audioSource === 'elevenlabs'
              ? 'ElevenLabs Live'
              : 'Device Fallback'}
          </span>

          {/* Narration Speed Selector */}
          <select
            aria-label="Narration Speed"
            value={engine.playbackSpeed}
            onChange={(e) => engine.setPlaybackSpeed(Number(e.target.value))}
            className="rounded-xl border border-white/15 bg-slate-800 px-2 py-1 text-xs font-semibold text-slate-200 focus:outline-none"
          >
            <option value={0.85}>0.85x Slow</option>
            <option value={0.92}>0.92x Soft</option>
            <option value={0.96}>0.96x Natural</option>
            <option value={1}>1.0x Normal</option>
            <option value={1.15}>1.15x Brisk</option>
            <option value={1.25}>1.25x Fast</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setShowEffectsDrawer((v) => !v);
              setShowTopicDrawer(false);
            }}
            title="Live PPT Templates, Transitions & Scenes"
            className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
              showEffectsDrawer
                ? 'bg-medical-600 text-white'
                : 'text-cyan-200 hover:bg-white/10'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Animations</span>
          </button>

          <button
            type="button"
            onClick={() => engine.setContinuousMode(!engine.continuousMode)}
            title="Toggle Continuous Multi-Topic Loop"
            className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
              engine.continuousMode
                ? 'bg-tealcare-600/30 text-tealcare-300 border border-tealcare-500/40'
                : 'text-slate-400 hover:bg-white/10'
            }`}
          >
            <Repeat className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Continuous</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTopicDrawer((v) => !v)}
            title="Select Presentation Topic (T)"
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
          >
            <ListVideo className="h-4 w-4" />
            <span className="hidden md:inline">Topics</span>
          </button>

          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            title="Toggle Fullscreen (F)"
            className="rounded-xl p-2 hover:bg-white/10"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Live PPT Templates, Transitions & Story Scene Drawer */}
      {showEffectsDrawer && (
        <div className="fixed bottom-16 right-4 z-40 w-80 max-w-[92vw] rounded-3xl border border-white/15 bg-slate-900/95 p-5 text-white shadow-tv backdrop-blur-md space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <h2 className="font-display text-sm font-bold text-cyan-200">
              Live Presentation Style & Animation
            </h2>
            <button
              type="button"
              onClick={() => setShowEffectsDrawer(false)}
              className="rounded-lg px-2 py-1 text-xs text-slate-400 hover:bg-white/10 hover:text-white"
            >
              Close
            </button>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-300">PPT Slide Template</label>
              <select
                value={templateOverride}
                onChange={(e) => setTemplateOverride(e.target.value as SlideTemplateId)}
                className="mt-1 w-full rounded-xl border border-white/15 bg-slate-800 px-3 py-2 text-xs text-white"
              >
                <option value="auto">Auto (Slide Default)</option>
                <option value="aurora_hero">Aurora Cinema Cover</option>
                <option value="spotlight_orb">Bioluminescent Spotlight</option>
                <option value="bento_grid">Modern Bento Mosaic</option>
                <option value="timeline_flow">Step-by-Step Timeline</option>
                <option value="comparison_duel">Myth vs Fact Comparison</option>
                <option value="checklist_cards">Action Checklist Cards</option>
                <option value="quiz_cinema">Interactive Quiz Cinema</option>
                <option value="split_showcase">Classic Split Showcase</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300">Slide Transition Effect</label>
              <select
                value={transitionOverride}
                onChange={(e) => setTransitionOverride(e.target.value as SlideTransitionEffect)}
                className="mt-1 w-full rounded-xl border border-white/15 bg-slate-800 px-3 py-2 text-xs text-white"
              >
                <option value="auto">Auto Rotate Effects</option>
                <option value="zoom">Cinematic Zoom</option>
                <option value="cube">3D Morph Turn</option>
                <option value={ 'curtain' }>Curtain Reveal</option>
                <option value="parallax">Parallax Glide</option>
                <option value="push">Slide Push</option>
                <option value="dissolve">Soft Dissolve</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300">Animated Story Scene</label>
              <select
                value={scenePresetOverride}
                onChange={(e) =>
                  setScenePresetOverride(e.target.value as StoryScenePreset | 'auto')
                }
                className="mt-1 w-full rounded-xl border border-white/15 bg-slate-800 px-3 py-2 text-xs text-white"
              >
                <option value="auto">Auto (Story Default)</option>
                <option value="sleep_woman_laptop">Sleep: Woman on Laptop Late Night</option>
                <option value="sleep_late_phone">Sleep: Checking Phone on Bed</option>
                <option value="sleep_clock_struggle">Sleep: Clock & Sunrise Sync</option>
                <option value="sleep_caffeine_meal">Sleep: Herbal Tea Swap</option>
                <option value="sleep_phone_lights_off">Sleep: Phone Away & Lights Off</option>
                <option value="sleep_relax_breathing">Sleep: 4-6 Calming Breathing</option>
                <option value="sleep_peaceful_bedroom">Sleep: Peaceful Bedroom</option>
                <option value="sleep_brain_recovery">Sleep: Brain Restoration Cutaway</option>
                <option value="sleep_wake_refreshed">Sleep: Waking Up Refreshed</option>
                <option value="sleep_posture_ranking">Posture: Spine Alignment</option>
                <option value="liver_it_office">Liver: IT Office & Steatosis</option>
                <option value="medical_doctor_guidance">Clinic: Doctor Guidance</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Topic Switcher Drawer (for remote or kiosk operator selection) */}
      {showTopicDrawer && (
        <div className="fixed inset-y-4 right-4 z-40 w-80 max-w-[90vw] rounded-3xl border border-white/15 bg-slate-900/95 p-5 text-white shadow-tv backdrop-blur-md flex flex-col">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="font-display text-base font-bold">Published Topics</h2>
            <button
              type="button"
              onClick={() => setShowTopicDrawer(false)}
              className="rounded-lg px-2 py-1 text-xs text-slate-400 hover:bg-white/10 hover:text-white"
            >
              Close
            </button>
          </div>
          <div className="mt-3 flex-1 space-y-2 overflow-y-auto pr-1">
            {publishedTopics.map((topic) => {
              const active = topic.id === engine.currentTopic?.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => {
                    engine.selectTopic(topic.id);
                    setShowTopicDrawer(false);
                  }}
                  className={`w-full rounded-2xl border p-3 text-left transition ${
                    active
                      ? 'border-tealcare-500 bg-tealcare-600/20'
                      : 'border-white/10 bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-tealcare-300">
                    {categoryMap.get(topic.categoryId)?.name || 'Health Topic'}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-white">{topic.title}</div>
                  <div className="mt-1 text-xs text-slate-400">{topic.slides.length} slides</div>
                </button>
              );
            })}
          </div>
          <div className="mt-3 border-t border-white/10 pt-3 text-[11px] text-slate-400">
            Shortcuts: Space (Play/Pause) • ←/→ (Slides) • M (Mute) • R (Replay) • F (Fullscreen)
          </div>
        </div>
      )}
    </div>
  );
};
