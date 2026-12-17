import cors from 'cors';
import express from 'express';
import * as admin from 'firebase-admin';
import { defineSecret } from 'firebase-functions/params';
import { onRequest } from 'firebase-functions/v2/https';
import { synthesizeSlideNarration } from './elevenlabs';
import { organizeWithGemini } from './gemini';
import { getHiggsfieldVideoStatus, submitHiggsfieldVideoJob } from './higgsfield';

if (!admin.apps.length) {
  admin.initializeApp();
}

const elevenLabsApiKey = defineSecret('ELEVENLABS_API_KEY');
const geminiApiKey = defineSecret('GEMINI_API_KEY');
const higgsfieldCredentials = defineSecret('HF_CREDENTIALS');

const app = express();
app.use(cors({ origin: true }));
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (_req, res) => {
  const hasElevenLabs = Boolean(elevenLabsApiKey.value() || process.env.ELEVENLABS_API_KEY);
  const hasHiggsfield = Boolean(higgsfieldCredentials.value() || process.env.HF_CREDENTIALS);
  res.json({
    ok: true,
    service: 'natural-lifestyle-api',
    elevenLabsConfigured: hasElevenLabs,
    higgsfieldConfigured: hasHiggsfield,
  });
});

app.get('/api/voices', async (_req, res) => {
  const key = elevenLabsApiKey.value() || process.env.ELEVENLABS_API_KEY;
  if (!key) {
    res.status(503).json({ error: 'ELEVENLABS_API_KEY secret is not configured.' });
    return;
  }
  try {
    const r = await fetch('https://api.elevenlabs.io/v1/voices', {
      headers: { 'xi-api-key': key },
    });
    if (!r.ok) {
      res.status(r.status).json({ error: 'Unable to fetch ElevenLabs voices.' });
      return;
    }
    const json = (await r.json()) as {
      voices?: Array<{ voice_id: string; name: string; labels?: Record<string, string> }>;
    };
    res.json({ voices: json.voices || [] });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message || 'Failed to load voices.' });
  }
});

app.post('/api/tts', async (req, res) => {
  try {
    const { text, voiceId, speed, voiceSettings, forceRegenerate } = req.body as {
      text?: string;
      voiceId?: string;
      speed?: number;
      forceRegenerate?: boolean;
      voiceSettings?: {
        stability?: number;
        similarityBoost?: number;
        style?: number;
      };
    };

    if (!text || !text.trim()) {
      res.status(400).json({ error: 'Missing narration text.' });
      return;
    }

    const key = elevenLabsApiKey.value() || process.env.ELEVENLABS_API_KEY;
    if (!key) {
      res.status(503).json({ error: 'ELEVENLABS_API_KEY secret is not configured.' });
      return;
    }

    const result = await synthesizeSlideNarration({
      text,
      voiceId: voiceId || 'cgSgspJ2msm6clMCkdW9',
      speed: Number(speed) || 0.94,
      voiceSettings,
      forceRegenerate: Boolean(forceRegenerate),
      apiKey: key,
    });

    res.json(result);
  } catch (err) {
    console.error('TTS error:', err);
    res.status(500).json({ error: (err as Error).message || 'Narration synthesis failed.' });
  }
});

app.post('/api/voices/design', async (req, res) => {
  const key = elevenLabsApiKey.value() || process.env.ELEVENLABS_API_KEY;
  if (!key) {
    res.status(503).json({ error: 'ELEVENLABS_API_KEY secret is not configured.' });
    return;
  }

  try {
    const { voiceName, voiceDescription, sampleText } = req.body as {
      voiceName?: string;
      voiceDescription?: string;
      sampleText?: string;
    };

    const previewRes = await fetch('https://api.elevenlabs.io/v1/text-to-voice/create-previews', {
      method: 'POST',
      headers: {
        'xi-api-key': key,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        voice_description:
          voiceDescription ||
          'A very soft, soothing, warm, slightly breathy English female wellness educator with sweet, gentle, natural storytelling warmth.',
        text:
          sampleText ||
          'Welcome to Natural Lifestyle. Take a slow, gentle breath as we explore simple habits for deep and peaceful sleep tonight.',
      }),
    });

    if (!previewRes.ok) {
      const errTxt = await previewRes.text().catch(() => '');
      res.status(previewRes.status).json({ error: errTxt || 'Voice Design preview failed.' });
      return;
    }

    const previewData = (await previewRes.json()) as {
      previews?: Array<{ generated_voice_id: string; audio_base_64: string }>;
    };
    const first = previewData.previews?.[0];
    if (!first) {
      res.status(500).json({ error: 'No generated voice preview returned.' });
      return;
    }

    const saveRes = await fetch('https://api.elevenlabs.io/v1/text-to-voice/create', {
      method: 'POST',
      headers: {
        'xi-api-key': key,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        voice_name: voiceName || 'Natural Lifestyle Soft Storyteller',
        voice_description:
          voiceDescription || 'Soothing, warm female health educator voice',
        generated_voice_id: first.generated_voice_id,
      }),
    });

    if (!saveRes.ok) {
      res.json({
        voiceId: first.generated_voice_id,
        previewAudioBase64: first.audio_base_64,
      });
      return;
    }

    const created = (await saveRes.json()) as { voice_id?: string };
    res.json({
      voiceId: created.voice_id || first.generated_voice_id,
      previewAudioBase64: first.audio_base_64,
    });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message || 'Voice Design failed.' });
  }
});

app.post('/api/ai/organize', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Administrator authentication required.' });
      return;
    }

    const idToken = authHeader.slice(7);
    const decoded = await admin.auth().verifyIdToken(idToken);
    if (!decoded?.uid) {
      res.status(403).json({ error: 'Invalid administrator credentials.' });
      return;
    }

    const { title, rawContent, categoryName } = req.body as {
      title?: string;
      rawContent?: string;
      categoryName?: string;
    };

    if (!rawContent?.trim()) {
      res.status(400).json({ error: 'Provide health content text to organize.' });
      return;
    }

    const key = geminiApiKey.value() || process.env.GEMINI_API_KEY;
    if (!key) {
      res.status(503).json({ error: 'GEMINI_API_KEY secret is not configured.' });
      return;
    }

    const slides = await organizeWithGemini({
      title: title || 'Health Awareness Topic',
      rawContent,
      categoryName: categoryName || 'Healthy Lifestyle',
      apiKey: key,
    });

    res.json({ slides });
  } catch (err) {
    console.error('Gemini organize error:', err);
    res.status(500).json({ error: (err as Error).message || 'Failed to structure content.' });
  }
});

app.post('/api/animation/higgsfield/generate', async (req, res) => {
  const creds = higgsfieldCredentials.value() || process.env.HF_CREDENTIALS;
  if (!creds) {
    res.status(503).json({ error: 'HF_CREDENTIALS secret is not configured.' });
    return;
  }

  try {
    const { prompt, modelId, duration, resolution, aspectRatio } = req.body as {
      prompt?: string;
      modelId?: string;
      duration?: number;
      resolution?: '720p' | '1080p';
      aspectRatio?: '16:9' | '9:16' | '1:1';
    };

    if (!prompt?.trim()) {
      res.status(400).json({ error: 'Provide a scene animation prompt.' });
      return;
    }

    const result = await submitHiggsfieldVideoJob({
      prompt: prompt.trim(),
      modelId,
      duration,
      resolution,
      aspectRatio,
      credentials: creds,
    });
    res.json(result);
  } catch (err) {
    console.error('Higgsfield generate error:', err);
    res.status(500).json({ error: (err as Error).message || 'Higgsfield generation failed.' });
  }
});

app.get('/api/animation/higgsfield/status/:requestId', async (req, res) => {
  const creds = higgsfieldCredentials.value() || process.env.HF_CREDENTIALS;
  if (!creds) {
    res.status(503).json({ error: 'HF_CREDENTIALS secret is not configured.' });
    return;
  }

  try {
    const status = await getHiggsfieldVideoStatus({
      requestId: req.params.requestId,
      credentials: creds,
    });
    res.json(status);
  } catch (err) {
    console.error('Higgsfield status error:', err);
    res.status(500).json({ error: (err as Error).message || 'Status lookup failed.' });
  }
});

export const api = onRequest(
  {
    region: 'us-central1',
    secrets: [elevenLabsApiKey, geminiApiKey, higgsfieldCredentials],
    timeoutSeconds: 60,
  },
  app
);
