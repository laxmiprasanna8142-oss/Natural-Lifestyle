import { auth, FUNCTIONS_BASE_URL } from '../lib/firebase';
import type { NarrationPayload, Slide, VoiceSettings } from '../types/health';

export interface GenerateNarrationRequest {
  topicId: string;
  slideId: string;
  text: string;
  voiceId: string;
  speed: number;
  voiceSettings?: Partial<VoiceSettings>;
  forceRegenerate?: boolean;
}

const narrationMemoryCache = new Map<string, NarrationPayload>();

function makeCacheKey(req: GenerateNarrationRequest): string {
  const st = req.voiceSettings?.stability ?? 0.5;
  const sim = req.voiceSettings?.similarityBoost ?? 0.78;
  const sty = req.voiceSettings?.style ?? 0.18;
  return `${req.voiceId}|${req.speed.toFixed(2)}|${st.toFixed(2)}|${sim.toFixed(2)}|${sty.toFixed(2)}|${req.text.trim()}`;
}

export async function fetchSlideNarration(
  req: GenerateNarrationRequest,
  signal?: AbortSignal
): Promise<NarrationPayload> {
  if (!req.text.trim()) {
    return { source: 'none', error: 'No narration script provided for this slide.' };
  }

  const cacheKey = makeCacheKey(req);
  if (!req.forceRegenerate) {
    const cached = narrationMemoryCache.get(cacheKey);
    if (cached) {
      return cached;
    }
  }

  try {
    const response = await fetch(`${FUNCTIONS_BASE_URL}/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req),
      signal,
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      return {
        source: 'none',
        error: detail || `Voice service unavailable (HTTP ${response.status}).`,
      };
    }

    const data = (await response.json()) as {
      audioUrl?: string;
      audioBase64?: string;
      mimeType?: string;
      durationSec?: number;
      sentenceTimings?: NarrationPayload['sentenceTimings'];
    };

    let resolvedUrl = data.audioUrl;
    if (!resolvedUrl && data.audioBase64) {
      resolvedUrl = `data:${data.mimeType || 'audio/mpeg'};base64,${data.audioBase64}`;
    }

    if (!resolvedUrl) {
      return { source: 'none', error: 'Narration endpoint returned no audio stream.' };
    }

    const payload: NarrationPayload = {
      source: 'elevenlabs',
      audioUrl: resolvedUrl,
      durationSec: data.durationSec,
      sentenceTimings: data.sentenceTimings,
    };
    narrationMemoryCache.set(cacheKey, payload);
    return payload;
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') {
      throw err;
    }
    return {
      source: 'none',
      error: 'ElevenLabs backend unreachable. Using graceful fallback mode.',
    };
  }
}

export function preloadSlideNarration(req: GenerateNarrationRequest): void {
  const key = makeCacheKey(req);
  if (narrationMemoryCache.has(key) || !req.text.trim()) return;
  void fetchSlideNarration(req).catch(() => undefined);
}

export interface ElevenLabsLibraryVoice {
  voice_id: string;
  name: string;
  labels?: Record<string, string>;
  preview_url?: string;
  description?: string;
}

export async function checkAudioBackendHealth(): Promise<{
  ok: boolean;
  elevenLabsConfigured: boolean;
  higgsfieldConfigured?: boolean;
}> {
  try {
    const r = await fetch(`${FUNCTIONS_BASE_URL}/health`);
    if (!r.ok) return { ok: false, elevenLabsConfigured: false, higgsfieldConfigured: false };
    return (await r.json()) as {
      ok: boolean;
      elevenLabsConfigured: boolean;
      higgsfieldConfigured?: boolean;
    };
  } catch {
    return { ok: false, elevenLabsConfigured: false, higgsfieldConfigured: false };
  }
}

export async function generateHiggsfieldScene(params: {
  prompt: string;
  modelId?: string;
  duration?: number;
  resolution?: '720p' | '1080p';
  aspectRatio?: '16:9' | '9:16' | '1:1';
}): Promise<{ available?: boolean; requestId?: string; status?: string; error?: string }> {
  try {
    const res = await fetch(`${FUNCTIONS_BASE_URL}/animation/higgsfield/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = (await res.json()) as {
      available?: boolean;
      requestId?: string;
      status?: string;
      error?: string;
    };
    if (!res.ok) {
      return { error: data.error || `Higgsfield API error (HTTP ${res.status}).` };
    }
    return data;
  } catch {
    return { error: 'Higgsfield backend unreachable.' };
  }
}

export async function pollHiggsfieldSceneStatus(requestId: string): Promise<{
  status: string;
  videoUrl?: string;
  error?: string;
}> {
  try {
    const res = await fetch(
      `${FUNCTIONS_BASE_URL}/animation/higgsfield/status/${encodeURIComponent(requestId)}`
    );
    return (await res.json()) as { status: string; videoUrl?: string; error?: string };
  } catch {
    return { status: 'failed', error: 'Unable to reach Higgsfield status endpoint.' };
  }
}

export async function fetchAvailableElevenLabsVoices(): Promise<{
  available: boolean;
  voices: ElevenLabsLibraryVoice[];
}> {
  try {
    const r = await fetch(`${FUNCTIONS_BASE_URL}/voices`);
    if (!r.ok) return { available: false, voices: [] };
    return (await r.json()) as { available: boolean; voices: ElevenLabsLibraryVoice[] };
  } catch {
    return { available: false, voices: [] };
  }
}

export async function designCustomElevenLabsVoice(params: {
  voiceName: string;
  voiceDescription: string;
  sampleText: string;
}): Promise<{ voiceId?: string; previewAudioBase64?: string; error?: string }> {
  try {
    const res = await fetch(`${FUNCTIONS_BASE_URL}/voices/design`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = (await res.json()) as {
      voiceId?: string;
      previewAudioBase64?: string;
      error?: string;
    };
    if (!res.ok) {
      return { error: data.error || `Voice Design unavailable (HTTP ${res.status}).` };
    }
    return data;
  } catch {
    return { error: 'Voice Design endpoint unreachable.' };
  }
}

export interface OrganizeContentResponse {
  slides: Slide[];
  usedAi: boolean;
  notice?: string;
}

export async function organizeContentIntoSlides(params: {
  title: string;
  rawContent: string;
  categoryName: string;
}): Promise<OrganizeContentResponse> {
  const token = auth?.currentUser ? await auth.currentUser.getIdToken() : undefined;

  try {
    const response = await fetch(`${FUNCTIONS_BASE_URL}/ai/organize`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(params),
    });

    if (response.ok) {
      const payload = (await response.json()) as { slides?: Slide[] };
      if (Array.isArray(payload.slides) && payload.slides.length > 0) {
        return { slides: payload.slides, usedAi: true };
      }
    }
  } catch {
    // Fall through to deterministic medical-faithful structuring engine
  }

  return {
    slides: deterministicOrganizeContent(params.title, params.rawContent),
    usedAi: false,
    notice:
      'Structured locally using Natural Lifestyle smart sectioning (preserving your exact wording without inventing statistics). Configure GEMINI_API_KEY in Cloud Functions for AI-assisted refinement.',
  };
}

/**
 * Deterministic fallback organizer that splits administrator-provided health text
 * into concise, readable TV slides without fabricating claims or statistics.
 */
export function deterministicOrganizeContent(title: string, rawContent: string): Slide[] {
  const cleaned = rawContent.replace(/\r\n/g, '\n').trim();
  const paragraphs = cleaned
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) {
    return [
      {
        id: `slide-${Date.now()}-1`,
        order: 1,
        layoutType: 'intro',
        title: title || 'Introduction',
        subtitle: 'Health Awareness Presentation',
        summary: 'Add concise educational points and a natural narration script for display.',
        keyPoints: ['Keep slide bullet points short and easy to read from a distance.'],
        narrationScript: `Welcome to Natural Lifestyle. Today we explore ${title || 'this health topic'}.`,
        durationFallbackSec: 15,
        illustrationKey: 'lifestyle',
      },
    ];
  }

  return paragraphs.map((block, index) => {
    const lines = block
      .split('\n')
      .map((l) => l.replace(/^[-•*\d.)\s]+/, '').trim())
      .filter(Boolean);

    const firstLine = lines[0] || `Section ${index + 1}`;
    const hasHeading = lines.length > 1 && firstLine.length < 70;
    const slideTitle = hasHeading
      ? firstLine
      : index === 0
      ? `Introduction: ${title}`
      : index === paragraphs.length - 1
      ? 'Final Recommendations'
      : `Key Insight ${index + 1}`;

    const bodyText = hasHeading ? lines.slice(1).join(' ') : lines.join(' ');
    const sentences = bodyText
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const summary = sentences[0] || bodyText.slice(0, 140);
    const keyPoints = (sentences.length > 1 ? sentences.slice(1, 4) : [summary]).map((s) =>
      s.length > 130 ? `${s.slice(0, 127)}...` : s
    );

    const layoutType: Slide['layoutType'] =
      index === 0
        ? 'intro'
        : index === paragraphs.length - 1
        ? 'action'
        : 'educational';

    return {
      id: `slide-${Date.now()}-${index + 1}`,
      order: index + 1,
      layoutType,
      title: slideTitle,
      subtitle: index === 0 ? title : `Part ${index + 1} of ${paragraphs.length}`,
      summary,
      keyPoints,
      practicalTip: 'Review this recommendation with a healthcare professional for personal guidance.',
      illustrationKey: index === 0 ? 'preventive' : 'lifestyle',
      narrationScript: bodyText,
      durationFallbackSec: Math.max(12, Math.min(35, Math.round(bodyText.split(/\s+/).length * 0.45))),
    };
  });
}
