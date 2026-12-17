import type { SentenceTimestamp } from '../types/health';

export function splitIntoSentences(text: string): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  const parts = normalized.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  return parts ? parts.map((s) => s.trim()).filter(Boolean) : [normalized];
}

export function buildProportionalTimings(
  sentences: string[],
  totalDurationSec: number
): SentenceTimestamp[] {
  if (sentences.length === 0 || totalDurationSec <= 0) return [];
  const weights = sentences.map((s) => Math.max(1, s.length));
  const totalWeight = weights.reduce((acc, w) => acc + w, 0);

  let cursor = 0;
  return sentences.map((sentence, idx) => {
    const slice = (weights[idx] / totalWeight) * totalDurationSec;
    const startSec = cursor;
    const endSec = idx === sentences.length - 1 ? totalDurationSec : cursor + slice;
    cursor = endSec;
    return { sentence, startSec, endSec };
  });
}

export function findActiveSentenceIndex(
  currentTimeSec: number,
  timings: SentenceTimestamp[]
): number {
  if (timings.length === 0) return -1;
  for (let i = 0; i < timings.length; i += 1) {
    if (currentTimeSec >= timings[i].startSec && currentTimeSec <= timings[i].endSec) {
      return i;
    }
  }
  if (currentTimeSec > timings[timings.length - 1].endSec) {
    return timings.length - 1;
  }
  return 0;
}

/**
 * Selects the most natural, human-sounding English voice available in the browser
 * (preferring Online Neural/Natural voices and avoiding legacy robotic SAPI voices).
 */
export function selectPreferredBrowserVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const english = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const pool = english.length ? english : voices;

  // 1. Best: Neural / Online Natural voices (Edge / Chrome cloud natural voices)
  const onlineNatural = pool.find((v) => /natural|neural|online/i.test(v.name));
  if (onlineNatural) return onlineNatural;

  // 2. Next: High-quality macOS/Google voices (explicitly excluding legacy robotic Zira/David)
  const modernVoice = pool.find(
    (v) =>
      !/zira|david|mark|george|hazel/i.test(v.name) &&
      /ava|emma|aria|jenny|sonia|samantha|serena|google us english|google uk english female/i.test(
        v.name
      )
  );
  if (modernVoice) return modernVoice;

  const nonRobotic = pool.find((v) => !/zira|david/i.test(v.name));
  return nonRobotic || pool[0];
}

/**
 * Plays a barely-there, serene harmonic wellness chime during slide transitions.
 */
export function playSoftWellnessChime(ctx?: AudioContext | null): void {
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const audioCtx = ctx || new Ctx();
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume().catch(() => undefined);
    }

    const now = audioCtx.currentTime;
    const notes = [523.25, 659.25, 783.99]; // C5 - E5 - G5 soft major triad

    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.018, now + idx * 0.08 + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 1.35);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 1.4);
    });
  } catch {
    // Ignore audio context autoplay blocks silently
  }
}
