import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Tv,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SiteNavbar } from '../components/layout/SiteNavbar';
import { ReflectionQuestionnaire } from '../components/learning/ReflectionQuestionnaire';
import { TopicQuizCard } from '../components/learning/TopicQuizCard';
import { SlideStage } from '../components/presentation/SlideStage';
import { useHealthData } from '../context/HealthDataContext';
import { usePresentationEngine } from '../hooks/usePresentationEngine';

export const PresentPage: React.FC = () => {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  const {
    publishedTopics,
    categories,
    settings,
    videos,
    learningState,
    markTopicProgress,
    saveReflectionAnswers,
    saveQuizAttempt,
  } = useHealthData();

  const stageWrapRef = useRef<HTMLDivElement | null>(null);
  const reflectionRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const singleTopicPlaylist = useMemo(() => {
    const found =
      publishedTopics.find((t) => t.id === topicId || t.slug === topicId) ?? publishedTopics[0];
    return found ? [found] : [];
  }, [publishedTopics, topicId]);

  const engineSettings = useMemo(
    () => ({ ...settings, loopAllTopics: false }),
    [settings]
  );

  const engine = usePresentationEngine({
    topics: singleTopicPlaylist,
    initialTopicId: singleTopicPlaylist[0]?.id,
    settings: engineSettings,
  });

  const topic = engine.currentTopic;
  const category = categories.find((c) => c.id === topic?.categoryId);

  const relatedVideos = useMemo(
    () =>
      topic
        ? videos.filter(
            (v) => v.relatedTopicId === topic.id || v.categoryId === topic.categoryId
          )
        : [],
    [topic, videos]
  );

  // Track slide progress and completion cleanly
  useEffect(() => {
    if (!topic || engine.currentSlides.length === 0) return;
    const pct = Math.round(((engine.slideIndex + 1) / engine.currentSlides.length) * 100);
    const reachedEnd = engine.slideIndex + 1 >= engine.currentSlides.length;
    void markTopicProgress(topic.id, pct, reachedEnd);
  }, [topic?.id, engine.slideIndex, engine.currentSlides.length]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && stageWrapRef.current) {
        await stageWrapRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen restriction
    }
  };

  if (!topic || !engine.currentSlide) {
    return (
      <div className="min-h-screen bg-[#F6F7F2] text-slate-900">
        <SiteNavbar />
        <main className="mx-auto max-w-3xl px-4 py-16 text-center">
          <h1 className="font-display text-2xl font-bold">Topic Not Found</h1>
          <p className="mt-2 text-sm text-slate-600">
            The requested educational presentation could not be found.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Dashboard
          </Link>
        </main>
      </div>
    );
  }

  const existingReflection = learningState.reflections[topic.id];
  const isCompleted = learningState.completedTopicIds.includes(topic.id);

  return (
    <div className="min-h-screen app-canvas text-slate-900 dark:text-slate-100">
      <SiteNavbar />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-8">
        {/* Top breadcrumb & quick mode switch */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to={topic.domain === 'study' ? '/study' : '/health'}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-emerald-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {topic.domain === 'study' ? 'Study Smart Library' : 'Health & Wellness Library'}
            </Link>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                topic.domain === 'study'
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-teal-100 text-teal-900'
              }`}
            >
              {topic.domain === 'study' ? 'Study & Productivity' : 'Health & Wellness'} •{' '}
              {category?.name}
            </span>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-700 px-2.5 py-0.5 text-[11px] font-bold text-white">
                <CheckCircle2 className="h-3 w-3" /> Completed
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                reflectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
            >
              Jump to Reflection
            </button>
            <Link
              to={`/display/${topic.id}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Tv className="h-3.5 w-3.5 text-emerald-700" />
              Full TV Cinema Mode
            </Link>
          </div>
        </div>

        {/* 16:9 Interactive Presentation Theater */}
        <section ref={stageWrapRef} className="space-y-3 rounded-3xl bg-[#F6F7F2]">
          <SlideStage
            topic={topic}
            nextTopicPreview={null}
            category={category}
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
          />

          {/* Interactive Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-900/10 bg-white px-4 py-3 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={engine.prevSlide}
                disabled={engine.slideIndex === 0}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </button>

              <button
                type="button"
                onClick={engine.togglePlayPause}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-1.5 text-xs font-bold text-white hover:bg-emerald-800 transition"
              >
                {engine.status === 'playing' ? (
                  <>
                    <Pause className="h-4 w-4" /> Pause Narration
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" /> Play Narration
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={engine.nextSlide}
                disabled={engine.slideIndex + 1 >= engine.currentSlides.length}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={engine.replayNarration}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Replay
              </button>

              <button
                type="button"
                onClick={engine.toggleMute}
                aria-label={engine.isMuted ? 'Unmute audio' : 'Mute audio'}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                {engine.isMuted ? (
                  <VolumeX className="h-4 w-4 text-rose-600" />
                ) : (
                  <Volume2 className="h-4 w-4 text-emerald-700" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto py-0.5">
              {engine.currentSlides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => engine.goToSlide(idx)}
                  title={`Slide ${idx + 1}: ${s.title}`}
                  className={`h-7 min-w-[28px] rounded-lg px-2 text-xs font-bold transition ${
                    idx === engine.slideIndex
                      ? 'bg-emerald-700 text-white'
                      : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
              <button
                type="button"
                onClick={() => void toggleFullscreen()}
                aria-label="Toggle Fullscreen"
                className="ml-1 rounded-xl border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </section>

        {/* End-of-lesson multiple-choice quiz + compulsory interactive reflection */}
        <TopicQuizCard
          topic={topic}
          existingAttempt={learningState.quizAttempts?.[topic.id]}
          onSaveScore={saveQuizAttempt}
        />

        <div ref={reflectionRef}>
          <ReflectionQuestionnaire
            topic={topic}
            existing={existingReflection}
            onSave={(answers) => saveReflectionAnswers(topic, answers)}
            onOpenJournal={() =>
              navigate(`/journal?topicId=${encodeURIComponent(topic.id)}`)
            }
          />
        </div>

        {/* Related Expert Videos + Credible Sources & Medical Notice */}
        <div className="grid gap-6 lg:grid-cols-12">
          {relatedVideos.length > 0 && (
            <section className="lg:col-span-7 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Related Expert Discussions
                </h2>
                <Link
                  to="/experts"
                  className="text-xs font-semibold text-emerald-700 hover:underline"
                >
                  View all videos
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {relatedVideos.slice(0, 2).map((vid) => (
                  <div
                    key={vid.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF9F5]"
                  >
                    <div className="aspect-video w-full bg-slate-900">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${vid.youtubeId}`}
                        title={vid.title}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    </div>
                    <div className="p-3">
                      <div className="text-[11px] font-bold text-emerald-700">
                        {vid.creatorName}
                      </div>
                      <div className="text-xs font-bold text-slate-900 line-clamp-2">
                        {vid.title}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section
            className={`${
              relatedVideos.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12'
            } rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4`}
          >
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <BookOpen className="h-4 w-4 text-emerald-700" />
              References & Responsible Guidance
            </div>

            <div className="space-y-2">
              {topic.references.map((ref) => (
                <a
                  key={ref.url + ref.title}
                  href={ref.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-xl border border-slate-100 bg-[#FAF9F5] p-3 text-xs hover:border-emerald-300 transition"
                >
                  <div className="font-bold text-slate-800">{ref.organization}</div>
                  <div className="text-slate-600">{ref.title}</div>
                </a>
              ))}
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">
              <ShieldAlert className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" />
              <div>
                <strong>Educational Disclaimer:</strong> {topic.disclaimer}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
