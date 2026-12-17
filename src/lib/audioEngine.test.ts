import { describe, expect, it } from 'vitest';
import {
  buildProportionalTimings,
  findActiveSentenceIndex,
  splitIntoSentences,
} from './audioEngine';
import { deterministicOrganizeContent } from '../services/aiService';

describe('audioEngine synchronization helpers', () => {
  it('splits narration scripts into clean sentences', () => {
    const sentences = splitIntoSentences(
      'Welcome to Natural Lifestyle. Tonight we explore healthy sleep! Are you ready?'
    );
    expect(sentences).toEqual([
      'Welcome to Natural Lifestyle.',
      'Tonight we explore healthy sleep!',
      'Are you ready?',
    ]);
  });

  it('builds contiguous proportional sentence timings covering total audio duration', () => {
    const sentences = ['First short sentence.', 'Second longer health awareness sentence.'];
    const timings = buildProportionalTimings(sentences, 12);
    expect(timings).toHaveLength(2);
    expect(timings[0].startSec).toBe(0);
    expect(timings[0].endSec).toBeCloseTo(timings[1].startSec, 5);
    expect(timings[1].endSec).toBe(12);
  });

  it('finds the active sentence for current audio playback timestamp', () => {
    const timings = [
      { sentence: 'One.', startSec: 0, endSec: 4 },
      { sentence: 'Two.', startSec: 4, endSec: 9 },
      { sentence: 'Three.', startSec: 9, endSec: 15 },
    ];
    expect(findActiveSentenceIndex(1.5, timings)).toBe(0);
    expect(findActiveSentenceIndex(6.2, timings)).toBe(1);
    expect(findActiveSentenceIndex(14.8, timings)).toBe(2);
  });
});

describe('deterministicOrganizeContent', () => {
  it('organizes health paragraphs into structured slides without inventing data', () => {
    const raw = `Introduction to Hydration\nWater supports body temperature regulation. Drink water steadily through the day.\n\nPractical Steps\nKeep a reusable bottle nearby. Choose water over sugary drinks.`;
    const slides = deterministicOrganizeContent('Daily Hydration', raw);
    expect(slides).toHaveLength(2);
    expect(slides[0].layoutType).toBe('intro');
    expect(slides[0].title).toBe('Introduction to Hydration');
    expect(slides[1].layoutType).toBe('action');
    expect(slides[1].title).toBe('Practical Steps');
  });
});
