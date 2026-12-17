import React from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';
import { usePresentationEngine } from '../../hooks/usePresentationEngine';
import type { Category, HealthTopic } from '../../types/health';
import { SlideStage } from '../presentation/SlideStage';

interface SlidePreviewModalProps {
  topic: HealthTopic;
  category?: Category;
  initialSlideIndex?: number;
  onClose: () => void;
}

export const SlidePreviewModal: React.FC<SlidePreviewModalProps> = ({
  topic,
  category,
  initialSlideIndex = 0,
  onClose,
}) => {
  const { settings } = useHealthData();
  const engine = usePresentationEngine({
    topics: [topic],
    initialTopicId: topic.id,
    settings: { ...settings, continuousMode: false },
    previewSlideIndex: initialSlideIndex,
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-6xl rounded-3xl border border-white/15 bg-slate-900 p-4 sm:p-6 shadow-tv">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-white">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-tealcare-300">
              Pre-Publish TV Preview
            </span>
            <h2 className="font-display text-lg font-bold">{topic.title}</h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={engine.prevSlide}
              className="rounded-xl bg-white/10 p-2 hover:bg-white/20"
              title="Previous Slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={engine.togglePlayPause}
              className="inline-flex items-center gap-1.5 rounded-xl bg-medical-600 px-3.5 py-1.5 text-xs font-semibold hover:bg-medical-500"
            >
              {engine.status === 'playing' ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" /> Play
                </>
              )}
            </button>
            <button
              type="button"
              onClick={engine.nextSlide}
              className="rounded-xl bg-white/10 p-2 hover:bg-white/20"
              title="Next Slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={engine.replayNarration}
              className="rounded-xl bg-white/10 p-2 hover:bg-white/20"
              title="Replay Narration"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={engine.toggleMute}
              className="rounded-xl bg-white/10 p-2 hover:bg-white/20"
              title="Mute / Unmute"
            >
              {engine.isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="ml-2 inline-flex items-center gap-1 rounded-xl bg-rose-600/90 px-3 py-1.5 text-xs font-semibold hover:bg-rose-600"
            >
              <X className="h-4 w-4" /> Close Preview
            </button>
          </div>
        </div>

        {engine.currentSlide && (
          <SlideStage
            topic={topic}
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
        )}
      </div>
    </div>
  );
};
