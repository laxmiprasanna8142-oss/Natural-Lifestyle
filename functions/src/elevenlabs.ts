import crypto from 'node:crypto';
import * as admin from 'firebase-admin';

export interface SentenceTimestamp {
  sentence: string;
  startSec: number;
  endSec: number;
}

interface ElevenLabsAlignment {
  characters: string[];
  character_start_times_seconds: number[];
  character_end_times_seconds: number[];
}

interface ElevenLabsTimestampResponse {
  audio_base64: string;
  alignment?: ElevenLabsAlignment;
}

export function splitSentences(text: string): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  const parts = normalized.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  return parts ? parts.map((s) => s.trim()).filter(Boolean) : [normalized];
}

export function mapAlignmentToSentences(
  text: string,
  alignment?: ElevenLabsAlignment
): SentenceTimestamp[] {
  const sentences = splitSentences(text);
  if (!alignment || !alignment.characters?.length || sentences.length === 0) {
    return [];
  }

  const joined = alignment.characters.join('');
  const timings: SentenceTimestamp[] = [];
  let searchFrom = 0;

  for (const sentence of sentences) {
    const idx = joined.indexOf(sentence, searchFrom);
    if (idx === -1) {
      // Fallback: proportional slice if whitespace differed
      continue;
    }
    const startIdx = idx;
    const endIdx = Math.min(alignment.characters.length - 1, idx + sentence.length - 1);
    const startSec = alignment.character_start_times_seconds[startIdx] ?? 0;
    const endSec = alignment.character_end_times_seconds[endIdx] ?? startSec + 1;
    timings.push({ sentence, startSec, endSec });
    searchFrom = endIdx + 1;
  }

  return timings;
}

export interface VoiceSettingsPayload {
  stability?: number;
  similarityBoost?: number;
  style?: number;
}

export async function synthesizeSlideNarration(params: {
  text: string;
  voiceId: string;
  speed: number;
  voiceSettings?: VoiceSettingsPayload;
  forceRegenerate?: boolean;
  apiKey: string;
}): Promise<{
  audioUrl?: string;
  audioBase64?: string;
  mimeType: string;
  sentenceTimings: SentenceTimestamp[];
}> {
  const cleanText = params.text.replace(/\s+/g, ' ').trim();
  const safeSpeed = Math.min(1.2, Math.max(0.7, params.speed || 0.94));
  const stability = Math.min(1, Math.max(0, params.voiceSettings?.stability ?? 0.5));
  const similarityBoost = Math.min(1, Math.max(0, params.voiceSettings?.similarityBoost ?? 0.78));
  const style = Math.min(1, Math.max(0, params.voiceSettings?.style ?? 0.18));

  const hash = crypto
    .createHash('sha256')
    .update(
      `${params.voiceId}|${safeSpeed.toFixed(2)}|${stability.toFixed(2)}|${similarityBoost.toFixed(
        2
      )}|${style.toFixed(2)}|${cleanText}`
    )
    .digest('hex')
    .slice(0, 24);

  const audioPath = `narration-cache/${hash}.mp3`;
  const metaPath = `narration-cache/${hash}.json`;

  // 1. Try Firebase Storage cache first unless regeneration requested
  if (!params.forceRegenerate) {
    try {
      const bucket = admin.storage().bucket();
      const audioFile = bucket.file(audioPath);
      const [exists] = await audioFile.exists();
      if (exists) {
        let sentenceTimings: SentenceTimestamp[] = [];
        const metaFile = bucket.file(metaPath);
        const [metaExists] = await metaFile.exists();
        if (metaExists) {
          const [rawMeta] = await metaFile.download();
          sentenceTimings = JSON.parse(rawMeta.toString('utf8')) as SentenceTimestamp[];
        }
        const [signedUrl] = await audioFile.getSignedUrl({
          action: 'read',
          expires: Date.now() + 1000 * 60 * 60 * 24,
        });
        return {
          audioUrl: signedUrl,
          mimeType: 'audio/mpeg',
          sentenceTimings,
        };
      }
    } catch {
      // Storage cache optional in local/emulator environments
    }
  }

  // 2. Call ElevenLabs Text-to-Speech API with character timestamps
  const endpoint = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(
    params.voiceId
  )}/with-timestamps`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'xi-api-key': params.apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text: cleanText,
      model_id: 'eleven_multilingual_v2',
      voice_settings: {
        stability,
        similarity_boost: similarityBoost,
        style,
        use_speaker_boost: true,
        speed: safeSpeed,
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => 'Unknown ElevenLabs error');
    throw new Error(`ElevenLabs API error (${response.status}): ${errText}`);
  }

  const data = (await response.json()) as ElevenLabsTimestampResponse;
  const sentenceTimings = mapAlignmentToSentences(cleanText, data.alignment);

  // 3. Persist to Firebase Storage cache asynchronously if available
  try {
    const bucket = admin.storage().bucket();
    const buffer = Buffer.from(data.audio_base64, 'base64');
    await bucket.file(audioPath).save(buffer, {
      contentType: 'audio/mpeg',
      resumable: false,
    });
    await bucket.file(metaPath).save(JSON.stringify(sentenceTimings), {
      contentType: 'application/json',
      resumable: false,
    });
  } catch {
    // Non-fatal if Storage isn't configured
  }

  return {
    audioBase64: data.audio_base64,
    mimeType: 'audio/mpeg',
    sentenceTimings,
  };
}
