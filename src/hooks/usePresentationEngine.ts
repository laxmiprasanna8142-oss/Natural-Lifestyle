import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  buildProportionalTimings,
  findActiveSentenceIndex,
  playSoftWellnessChime,
  selectPreferredBrowserVoice,
  splitIntoSentences,
} from '../lib/audioEngine';
import { fetchSlideNarration, preloadSlideNarration } from '../services/aiService';
import type { GlobalPresentationSettings, HealthTopic, SentenceTimestamp } from '../types/health';

export type EngineStatus =
  | 'loading_audio'
  | 'playing'
  | 'paused'
  | 'transitioning'
  | 'audio_unavailable'
  | 'completed';

interface UsePresentationEngineOptions {
  topics: HealthTopic[];
  initialTopicId?: string;
  settings: GlobalPresentationSettings;
  previewSlideIndex?: number;
}

export function usePresentationEngine({
  topics,
  initialTopicId,
  settings,
  previewSlideIndex,
}: UsePresentationEngineOptions) {
  const [topicIndex, setTopicIndex] = useState(() => {
    if (!initialTopicId) return 0;
    const found = topics.findIndex((t) => t.id === initialTopicId);
    return found >= 0 ? found : 0;
  });

  const [slideIndex, setSlideIndex] = useState(previewSlideIndex ?? 0);
  const [status, setStatus] = useState<EngineStatus>('loading_audio');
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(settings.defaultSpeed || 0.96);
  const [selectedVoiceId, setSelectedVoiceId] = useState<string | null>(null);
  const [continuousMode, setContinuousMode] = useState(settings.continuousMode);

  useEffect(() => {
    setContinuousMode(settings.continuousMode);
  }, [settings.continuousMode]);
  const [activeSentenceIndex, setActiveSentenceIndex] = useState(0);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [audioLevels, setAudioLevels] = useState<number[]>([]);
  const [audioSource, setAudioSource] = useState<
    'human_recording' | 'elevenlabs' | 'speech_synthesis' | 'none'
  >('none');
  const [audioError, setAudioError] = useState<string | null>(null);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [transitionCountdownSec, setTransitionCountdownSec] = useState<number | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const countdownIntervalRef = useRef<number | null>(null);
  const speechRunIdRef = useRef(0);
  const timingsRef = useRef<SentenceTimestamp[]>([]);
  const isPausedRef = useRef(false);

  const currentTopic = topics[topicIndex] || topics[0];
  const nextTopicPreview = useMemo(() => {
    if (!continuousMode || topics.length <= 1) return null;
    if (topicIndex + 1 < topics.length) return topics[topicIndex + 1];
    return settings.loopAllTopics ? topics[0] : null;
  }, [continuousMode, settings.loopAllTopics, topicIndex, topics]);
  const currentSlides = useMemo(
    () => (currentTopic ? [...currentTopic.slides].sort((a, b) => a.order - b.order) : []),
    [currentTopic]
  );
  const currentSlide = currentSlides[slideIndex] || currentSlides[0];
  const sentences = useMemo(
    () => (currentSlide ? splitIntoSentences(currentSlide.narrationScript) : []),
    [currentSlide]
  );

  // Resolve active animation cue from timestamp or matched spoken sentence
  const activeCue = useMemo(() => {
    const cues = currentSlide?.storyScene?.cues;
    if (!cues || cues.length === 0) return null;
    const activeSentence = (sentences[activeSentenceIndex] || '').toLowerCase();

    // Prioritize explicit trigger phrase match on current sentence
    const phraseMatch = cues.find(
      (c) => c.triggerPhrase && activeSentence.includes(c.triggerPhrase.toLowerCase())
    );
    if (phraseMatch) return phraseMatch;

    // Otherwise find latest cue whose timestamp has passed
    const timePassed = cues
      .filter((c) => typeof c.atSec === 'number' && currentTimeSec >= c.atSec)
      .sort((a, b) => (b.atSec || 0) - (a.atSec || 0));
    return timePassed[0] || cues[0];
  }, [activeSentenceIndex, currentSlide?.storyScene?.cues, currentTimeSec, sentences]);

  const lastInitializedKeyRef = useRef<string | null>(null);

  // Sync topic/slide index ONLY when initialTopicId or previewSlideIndex actually changes
  useEffect(() => {
    if (!initialTopicId) return;
    const found = topics.findIndex((t) => t.id === initialTopicId);
    if (found < 0) return;
    const key = `${initialTopicId}:${previewSlideIndex ?? 'auto'}`;
    if (lastInitializedKeyRef.current === key) return;
    lastInitializedKeyRef.current = key;
    setTopicIndex(found);
    setSlideIndex(previewSlideIndex ?? 0);
  }, [initialTopicId, topics, previewSlideIndex]);

  const stopAllTimersAndAudio = useCallback(() => {
    speechRunIdRef.current += 1;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (countdownIntervalRef.current !== null) {
      window.clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    setTransitionCountdownSec(null);

    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.ontimeupdate = null;
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const advanceAfterSlide = useCallback(() => {
    if (!currentTopic) return;
    const hasNextSlide = slideIndex + 1 < currentSlides.length;

    if (hasNextSlide) {
      setSlideIndex((idx) => idx + 1);
      return;
    }

    // Final slide of current topic reached
    if (continuousMode && topics.length > 0) {
      const hasNextTopic = topicIndex + 1 < topics.length;
      if (hasNextTopic) {
        setTopicIndex((idx) => idx + 1);
        setSlideIndex(0);
        return;
      }
      if (settings.loopAllTopics) {
        setTopicIndex(0);
        setSlideIndex(0);
        return;
      }
    }

    setStatus('completed');
  }, [
    continuousMode,
    currentSlides.length,
    currentTopic,
    settings.loopAllTopics,
    slideIndex,
    topicIndex,
    topics.length,
  ]);

  const beginTransitionDelay = useCallback(() => {
    const delaySec = Math.max(0, currentTopic?.transitionDelaySec ?? settings.defaultTransitionDelaySec ?? 2);
    if (!isMuted && settings.ambientChime !== false) {
      playSoftWellnessChime(audioCtxRef.current);
    }
    if (delaySec === 0) {
      advanceAfterSlide();
      return;
    }

    setStatus('transitioning');
    setTransitionCountdownSec(delaySec);

    let remaining = delaySec;
    countdownIntervalRef.current = window.setInterval(() => {
      remaining -= 1;
      if (remaining > 0) {
        setTransitionCountdownSec(remaining);
      } else if (countdownIntervalRef.current !== null) {
        window.clearInterval(countdownIntervalRef.current);
        countdownIntervalRef.current = null;
      }
    }, 1000);

    transitionTimerRef.current = window.setTimeout(() => {
      setTransitionCountdownSec(null);
      advanceAfterSlide();
    }, delaySec * 1000);
  }, [advanceAfterSlide, currentTopic?.transitionDelaySec, settings.defaultTransitionDelaySec]);

  const startBrowserSpeechNarration = useCallback(
    (scriptSentences: string[], rate: number, muted: boolean) => {
      if (
        typeof window === 'undefined' ||
        !('speechSynthesis' in window) ||
        !settings.enableSpeechFallback ||
        scriptSentences.length === 0
      ) {
        setAudioSource('none');
        setStatus('audio_unavailable');
        setAudioError(
          'AI narration audio unavailable. Use Next Slide to continue or configure ElevenLabs backend.'
        );
        return;
      }

      const runId = ++speechRunIdRef.current;
      const startedAt = performance.now();
      const targetVolume = currentTopic?.voiceSettings?.volume ?? settings.defaultVoiceSettings?.volume ?? 0.92;
      setAudioSource('speech_synthesis');
      setAudioError(null);
      setStatus('playing');
      isPausedRef.current = false;

      const speakSentenceAt = (idx: number) => {
        if (speechRunIdRef.current !== runId) return;
        if (idx >= scriptSentences.length) {
          setAudioLevels([]);
          beginTransitionDelay();
          return;
        }

        setActiveSentenceIndex(idx);
        const utter = new SpeechSynthesisUtterance(scriptSentences[idx]);
        const voices = window.speechSynthesis.getVoices();
        const english = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
        const pool = english.length ? english : voices;
        const preferred = selectPreferredBrowserVoice(voices);
        const activeVoice = selectedVoiceId || currentTopic?.voiceId || settings.defaultVoiceId;
        // Differentiate voice selection across available browser voices when ElevenLabs key is absent
        const voiceHash = activeVoice.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
        const altVoice = pool.length > 1 ? pool[voiceHash % pool.length] : preferred;
        if (altVoice && !/zira|david/i.test(altVoice.name)) {
          utter.voice = altVoice;
        } else if (preferred) {
          utter.voice = preferred;
        }
        utter.rate = Math.min(1.2, Math.max(0.75, rate * 0.96));
        utter.pitch = 0.95 + ((voiceHash % 5) * 0.02);
        utter.volume = muted ? 0 : Math.min(1, Math.max(0.1, targetVolume));

        utter.onend = () => {
          if (speechRunIdRef.current !== runId) return;
          speakSentenceAt(idx + 1);
        };
        utter.onerror = () => {
          if (speechRunIdRef.current !== runId) return;
          setAudioSource('none');
          setStatus('audio_unavailable');
          setAudioError('Voice playback was interrupted. Click Next Slide to proceed.');
        };

        window.speechSynthesis.speak(utter);
      };

      // Pulse synthetic bars & elapsed time during browser speech synthesis
      const pulse = () => {
        if (speechRunIdRef.current !== runId) return;
        if (!isPausedRef.current) {
          const now = performance.now();
          setCurrentTimeSec((now - startedAt) / 1000);
          const t = now / 160;
          setAudioLevels(
            Array.from({ length: 10 }, (_, i) => 0.35 + 0.5 * Math.abs(Math.sin(t + i * 0.6)))
          );
        }
        rafRef.current = requestAnimationFrame(pulse);
      };
      rafRef.current = requestAnimationFrame(pulse);

      speakSentenceAt(0);
    },
    [beginTransitionDelay, settings.enableSpeechFallback]
  );

  const loadAndPlayCurrentSlide = useCallback(
    async (abortSignal: AbortSignal) => {
      if (!currentTopic || !currentSlide) return;

      stopAllTimersAndAudio();
      setActiveSentenceIndex(0);
      setCurrentTimeSec(0);
      setAudioError(null);
      setAutoplayBlocked(false);
      setStatus('loading_audio');
      isPausedRef.current = false;

      const effectiveSpeed = playbackSpeed || currentTopic.narrationSpeed || 0.92;
      const effectiveVoiceId =
        selectedVoiceId || currentTopic.voiceId || settings.defaultVoiceId;
      const effectiveVoiceSettings =
        currentTopic.voiceSettings || settings.defaultVoiceSettings;

      // Preload next slide narration smoothly in background
      const nextSlide = currentSlides[slideIndex + 1];
      if (nextSlide) {
        preloadSlideNarration({
          topicId: currentTopic.id,
          slideId: nextSlide.id,
          text: nextSlide.narrationScript,
          voiceId: effectiveVoiceId,
          speed: effectiveSpeed,
          voiceSettings: effectiveVoiceSettings,
        });
      }

      let payload: {
        source: 'human_recording' | 'elevenlabs' | 'speech_synthesis' | 'none';
        audioUrl?: string;
        sentenceTimings?: SentenceTimestamp[];
        error?: string;
      };

      // Priority 1: Genuine human voice recording / uploaded voiceover attached to the slide
      if (currentSlide.humanAudioUrl) {
        payload = {
          source: 'human_recording',
          audioUrl: currentSlide.humanAudioUrl,
        };
      } else {
        try {
          payload = await fetchSlideNarration(
            {
              topicId: currentTopic.id,
              slideId: currentSlide.id,
              text: currentSlide.narrationScript,
              voiceId: effectiveVoiceId,
              speed: effectiveSpeed,
              voiceSettings: effectiveVoiceSettings,
            },
            abortSignal
          );
        } catch (err) {
          if ((err as Error)?.name === 'AbortError') return;
          payload = { source: 'none' as const, error: 'Failed to load narration.' };
        }
      }

      if (abortSignal.aborted) return;

      if ((payload.source === 'human_recording' || payload.source === 'elevenlabs') && payload.audioUrl) {
        const audio = new Audio();
        audio.crossOrigin = 'anonymous';
        audio.src = payload.audioUrl;
        audio.muted = isMuted;
        audio.volume = Math.min(1, Math.max(0.05, effectiveVoiceSettings?.volume ?? 0.95));
        // Human recordings respect playbackSpeed; ElevenLabs renders speed server-side
        audio.playbackRate = payload.source === 'human_recording' ? effectiveSpeed : 1.0;
        audioRef.current = audio;

        const setupTimings = () => {
          if (payload.sentenceTimings && payload.sentenceTimings.length > 0) {
            timingsRef.current = payload.sentenceTimings;
          } else if (Number.isFinite(audio.duration) && audio.duration > 0) {
            timingsRef.current = buildProportionalTimings(sentences, audio.duration);
          }
        };

        audio.addEventListener('loadedmetadata', setupTimings);

        audio.ontimeupdate = () => {
          setCurrentTimeSec(audio.currentTime);
          if (timingsRef.current.length > 0) {
            const idx = findActiveSentenceIndex(audio.currentTime, timingsRef.current);
            if (idx >= 0) setActiveSentenceIndex(idx);
          }
        };

        // Detect actual audio completion event (never fixed blind timer)
        audio.onended = () => {
          if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
          setAudioLevels([]);
          setActiveSentenceIndex(Math.max(0, sentences.length - 1));
          beginTransitionDelay();
        };

        audio.onerror = () => {
          startBrowserSpeechNarration(sentences, effectiveSpeed, isMuted);
        };

        // Wire Web Audio API AnalyserNode for live waveform visualization
        try {
          const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          if (Ctx) {
            if (!audioCtxRef.current) {
              audioCtxRef.current = new Ctx();
            }
            const ctx = audioCtxRef.current;
            if (ctx.state === 'suspended') {
              await ctx.resume().catch(() => undefined);
            }
            const sourceNode = ctx.createMediaElementSource(audio);
            const analyser = ctx.createAnalyser();
            analyser.fftSize = 32;
            sourceNode.connect(analyser);
            analyser.connect(ctx.destination);
            analyserRef.current = analyser;

            const freqData = new Uint8Array(analyser.frequencyBinCount);
            const sampleLevels = () => {
              if (!audioRef.current || audioRef.current.paused) return;
              analyser.getByteFrequencyData(freqData);
              const bars = Array.from(freqData.slice(0, 10)).map((v) => Math.max(0.18, v / 255));
              setAudioLevels(bars);
              rafRef.current = requestAnimationFrame(sampleLevels);
            };
            audio.addEventListener('play', () => {
              rafRef.current = requestAnimationFrame(sampleLevels);
            });
          }
        } catch {
          // Graceful fallback if Web Audio node cannot attach (e.g., CORS restriction)
        }

        try {
          setAudioSource(payload.source);
          await audio.play();
          setupTimings();
          setStatus('playing');
        } catch (playErr) {
          if ((playErr as Error)?.name === 'NotAllowedError') {
            setAutoplayBlocked(true);
            setStatus('paused');
            isPausedRef.current = true;
          } else {
            startBrowserSpeechNarration(sentences, effectiveSpeed, isMuted);
          }
        }
        return;
      }

      // ElevenLabs backend unavailable -> graceful fallback to SpeechSynthesis or manual advance
      startBrowserSpeechNarration(sentences, effectiveSpeed, isMuted);
    },
    [
      beginTransitionDelay,
      currentSlide,
      currentTopic,
      isMuted,
      playbackSpeed,
      selectedVoiceId,
      sentences,
      settings.defaultVoiceId,
      startBrowserSpeechNarration,
      stopAllTimersAndAudio,
    ]
  );

  // Trigger slide narration automatically whenever slide, topic, voice, or speed changes
  useEffect(() => {
    const controller = new AbortController();
    void loadAndPlayCurrentSlide(controller.signal);

    return () => {
      controller.abort();
      stopAllTimersAndAudio();
    };
  }, [currentTopic?.id, currentSlide?.id, selectedVoiceId, playbackSpeed]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keep mute synced on active HTMLAudioElement AND SpeechSynthesis
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    } else if (audioSource === 'speech_synthesis' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (isMuted) {
        window.speechSynthesis.cancel();
      } else {
        const controller = new AbortController();
        void loadAndPlayCurrentSlide(controller.signal);
      }
    }
  }, [isMuted]); // eslint-disable-line react-hooks/exhaustive-deps

  const pause = useCallback(() => {
    isPausedRef.current = true;
    setStatus('paused');
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (countdownIntervalRef.current !== null) {
      window.clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    setTransitionCountdownSec(null);

    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
    }
  }, []);

  const resume = useCallback(async () => {
    isPausedRef.current = false;
    setAutoplayBlocked(false);

    if (audioRef.current) {
      try {
        if (audioCtxRef.current?.state === 'suspended') {
          await audioCtxRef.current.resume();
        }
        await audioRef.current.play();
        setStatus('playing');
      } catch {
        const controller = new AbortController();
        void loadAndPlayCurrentSlide(controller.signal);
      }
      return;
    }

    if (
      audioSource === 'speech_synthesis' &&
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      window.speechSynthesis.paused
    ) {
      window.speechSynthesis.resume();
      setStatus('playing');
      return;
    }

    const controller = new AbortController();
    void loadAndPlayCurrentSlide(controller.signal);
  }, [audioSource, loadAndPlayCurrentSlide]);

  const togglePlayPause = useCallback(() => {
    if (status === 'playing' || status === 'transitioning') {
      pause();
    } else {
      void resume();
    }
  }, [pause, resume, status]);

  const nextSlide = useCallback(() => {
    stopAllTimersAndAudio();
    advanceAfterSlide();
  }, [advanceAfterSlide, stopAllTimersAndAudio]);

  const prevSlide = useCallback(() => {
    stopAllTimersAndAudio();
    if (slideIndex > 0) {
      setSlideIndex((idx) => idx - 1);
      return;
    }
    if (continuousMode && topicIndex > 0) {
      const prevTopic = topics[topicIndex - 1];
      setTopicIndex((idx) => idx - 1);
      setSlideIndex(Math.max(0, prevTopic.slides.length - 1));
    }
  }, [continuousMode, slideIndex, stopAllTimersAndAudio, topicIndex, topics]);

  const restartPresentation = useCallback(() => {
    stopAllTimersAndAudio();
    setSlideIndex(0);
    const controller = new AbortController();
    void loadAndPlayCurrentSlide(controller.signal);
  }, [loadAndPlayCurrentSlide, stopAllTimersAndAudio]);

  const replayNarration = useCallback(() => {
    const controller = new AbortController();
    void loadAndPlayCurrentSlide(controller.signal);
  }, [loadAndPlayCurrentSlide]);

  const selectTopic = useCallback(
    (id: string) => {
      const idx = topics.findIndex((t) => t.id === id);
      if (idx >= 0) {
        stopAllTimersAndAudio();
        setTopicIndex(idx);
        setSlideIndex(0);
      }
    },
    [stopAllTimersAndAudio, topics]
  );

  const goToSlide = useCallback(
    (idx: number) => {
      if (idx >= 0 && idx < currentSlides.length) {
        stopAllTimersAndAudio();
        setSlideIndex(idx);
      }
    },
    [currentSlides.length, stopAllTimersAndAudio]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((m) => !m);
  }, []);

  return {
    currentTopic,
    nextTopicPreview,
    currentSlides,
    currentSlide,
    topicIndex,
    slideIndex,
    sentences,
    activeSentenceIndex,
    activeCue,
    currentTimeSec,
    status,
    isMuted,
    playbackSpeed,
    activeVoiceId: selectedVoiceId || currentTopic?.voiceId || settings.defaultVoiceId,
    continuousMode,
    audioLevels,
    audioSource,
    audioError,
    autoplayBlocked,
    transitionCountdownSec,
    togglePlayPause,
    pause,
    resume,
    nextSlide,
    prevSlide,
    restartPresentation,
    replayNarration,
    selectTopic,
    goToSlide,
    toggleMute,
    setPlaybackSpeed,
    setSelectedVoiceId,
    setContinuousMode,
  };
}
