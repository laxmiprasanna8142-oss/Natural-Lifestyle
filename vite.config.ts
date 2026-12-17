import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

interface AlignmentData {
  characters: string[];
  character_start_times_seconds: number[];
  character_end_times_seconds: number[];
}

function splitSentences(text: string): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  const parts = normalized.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  return parts ? parts.map((s) => s.trim()).filter(Boolean) : [normalized];
}

function mapAlignmentToSentences(text: string, alignment?: AlignmentData) {
  const sentences = splitSentences(text);
  if (!alignment?.characters?.length || sentences.length === 0) return [];
  const joined = alignment.characters.join('');
  const timings: Array<{ sentence: string; startSec: number; endSec: number }> = [];
  let cursor = 0;

  for (const sentence of sentences) {
    const idx = joined.indexOf(sentence, cursor);
    if (idx === -1) continue;
    const endIdx = Math.min(alignment.characters.length - 1, idx + sentence.length - 1);
    const startSec = alignment.character_start_times_seconds[idx] ?? 0;
    const endSec = alignment.character_end_times_seconds[endIdx] ?? startSec + 1;
    timings.push({ sentence, startSec, endSec });
    cursor = endIdx + 1;
  }
  return timings;
}

function localElevenLabsMiddleware(): Plugin {
  return {
    name: 'natural-lifestyle-local-tts-api',
    configureServer(server) {
      server.middlewares.use('/videos', (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          next();
          return;
        }
        const rawPath = (req.url || '').split('?')[0];
        const safeName = path.basename(decodeURIComponent(rawPath.replace(/^\/+/, '')));
        const videosDir = path.resolve(process.cwd(), 'public', 'videos');
        const videoFile = path.resolve(videosDir, safeName);
        if (
          !safeName ||
          !videoFile.startsWith(videosDir + path.sep) ||
          !fs.existsSync(videoFile) ||
          !fs.statSync(videoFile).isFile()
        ) {
          next();
          return;
        }
        const total = fs.statSync(videoFile).size;
        const range = req.headers.range;
        res.setHeader('Content-Type', 'video/mp4');
        res.setHeader('Accept-Ranges', 'bytes');
        if (range) {
          const parts = range.replace(/bytes=/, '').split('-');
          const start = Number.parseInt(parts[0] || '0', 10);
          const end = parts[1] ? Number.parseInt(parts[1], 10) : total - 1;
          const safeEnd = Math.min(Number.isNaN(end) ? total - 1 : end, total - 1);
          if (Number.isNaN(start) || start < 0 || start >= total || start > safeEnd) {
            res.statusCode = 416;
            res.setHeader('Content-Range', `bytes */${total}`);
            res.end();
            return;
          }
          res.statusCode = 206;
          res.setHeader('Content-Range', `bytes ${start}-${safeEnd}/${total}`);
          res.setHeader('Content-Length', String(safeEnd - start + 1));
          if (req.method === 'HEAD') {
            res.end();
            return;
          }
          fs.createReadStream(videoFile, { start, end: safeEnd }).pipe(res);
          return;
        }
        res.statusCode = 200;
        res.setHeader('Content-Length', String(total));
        if (req.method === 'HEAD') {
          res.end();
          return;
        }
        fs.createReadStream(videoFile).pipe(res);
      });

      server.middlewares.use('/api', async (req, res, next) => {
        // Reload env dynamically so adding ELEVENLABS_API_KEY to .env.local works without restarting Vite
        const env = loadEnv(server.config.mode, process.cwd(), '');
        const elevenLabsKey = env.ELEVENLABS_API_KEY || process.env.ELEVENLABS_API_KEY;
        const hfCredentials = env.HF_CREDENTIALS || process.env.HF_CREDENTIALS;
        const geminiApiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY;

        const urlPath = (req.url || '').split('?')[0];

        if (req.method === 'POST' && urlPath === '/companion/chat') {
          let rawBody = '';
          for await (const chunk of req) rawBody += chunk;
          const parsed = JSON.parse(rawBody || '{}') as {
            message?: string;
            contextSummary?: string;
          };
          const userMsg = (parsed.message || '').trim();
          if (!geminiApiKey || !userMsg) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ available: false }));
            return;
          }
          try {
            const gRes = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
                geminiApiKey
              )}`,
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  systemInstruction: {
                    parts: [
                      {
                        text:
                          'You are "Lifestyle Companion" inside the Natural Lifestyle platform. Help learners understand health wellness, evidence-based study habits (Pomodoro, active recall, spaced repetition), Indian cultural/scientific facts (distinguishing tradition from scientific evidence), study schedules, and quiz concepts. NEVER diagnose medical conditions or prescribe treatments; clearly recommend licensed healthcare professionals for symptoms or medical advice. Keep responses concise, warm, structured, and factual.\nPlatform Context:\n' +
                          (parsed.contextSummary || ''),
                      },
                    ],
                  },
                  contents: [{ role: 'user', parts: [{ text: userMsg }] }],
                }),
              }
            );
            if (!gRes.ok) {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ available: false }));
              return;
            }
            const gJson = (await gRes.json()) as {
              candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
            };
            const reply = gJson.candidates?.[0]?.content?.parts?.[0]?.text;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ available: Boolean(reply), reply }));
          } catch {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ available: false }));
          }
          return;
        }

        if (req.method === 'GET' && urlPath === '/health') {
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              ok: true,
              service: 'natural-lifestyle-local-api',
              elevenLabsConfigured: Boolean(elevenLabsKey),
              higgsfieldConfigured: Boolean(hfCredentials),
            })
          );
          return;
        }

        if (req.method === 'GET' && urlPath === '/voices') {
          if (!elevenLabsKey) {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ available: false, voices: [] }));
            return;
          }
          try {
            const vRes = await fetch('https://api.elevenlabs.io/v1/voices', {
              headers: { 'xi-api-key': elevenLabsKey },
            });
            if (!vRes.ok) {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ available: false, voices: [] }));
              return;
            }
            const vJson = (await vRes.json()) as {
              voices?: Array<{
                voice_id: string;
                name: string;
                labels?: Record<string, string>;
                preview_url?: string;
                description?: string;
              }>;
            };
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ available: true, voices: vJson.voices || [] }));
          } catch {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ available: false, voices: [] }));
          }
          return;
        }

        if (req.method === 'POST' && urlPath === '/tts') {
          if (!elevenLabsKey) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                available: false,
                reason: 'ELEVENLABS_API_KEY is not configured in .env.local yet.',
              })
            );
            return;
          }

          let rawBody = '';
          for await (const chunk of req) {
            rawBody += chunk;
          }

          try {
            const parsed = JSON.parse(rawBody || '{}') as {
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
            const cleanText = (parsed.text || '').replace(/\s+/g, ' ').trim();
            if (!cleanText) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Missing narration text.' }));
              return;
            }

            const voiceId = parsed.voiceId || 'cgSgspJ2msm6clMCkdW9';
            const safeSpeed = Math.min(1.2, Math.max(0.7, Number(parsed.speed) || 0.94));
            const stability = Math.min(1, Math.max(0, parsed.voiceSettings?.stability ?? 0.5));
            const similarityBoost = Math.min(
              1,
              Math.max(0, parsed.voiceSettings?.similarityBoost ?? 0.78)
            );
            const style = Math.min(1, Math.max(0, parsed.voiceSettings?.style ?? 0.18));

            const hash = crypto
              .createHash('sha256')
              .update(
                `${voiceId}|${safeSpeed.toFixed(2)}|${stability.toFixed(2)}|${similarityBoost.toFixed(
                  2
                )}|${style.toFixed(2)}|${cleanText}`
              )
              .digest('hex')
              .slice(0, 24);

            const cacheDir = path.resolve(process.cwd(), '.tts-cache');
            const cacheFile = path.join(cacheDir, `${hash}.json`);

            if (!parsed.forceRegenerate && fs.existsSync(cacheFile)) {
              res.setHeader('Content-Type', 'application/json');
              res.end(fs.readFileSync(cacheFile, 'utf8'));
              return;
            }

            const apiRes = await fetch(
              `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}/with-timestamps`,
              {
                method: 'POST',
                headers: {
                  'xi-api-key': elevenLabsKey,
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
              }
            );

            if (!apiRes.ok) {
              const detail = await apiRes.text().catch(() => '');
              res.statusCode = apiRes.status;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: detail || 'ElevenLabs API request failed.' }));
              return;
            }

            const data = (await apiRes.json()) as {
              audio_base64: string;
              alignment?: AlignmentData;
            };
            const sentenceTimings = mapAlignmentToSentences(cleanText, data.alignment);
            const payload = JSON.stringify({
              audioBase64: data.audio_base64,
              mimeType: 'audio/mpeg',
              sentenceTimings,
            });

            fs.mkdirSync(cacheDir, { recursive: true });
            fs.writeFileSync(cacheFile, payload, 'utf8');

            res.setHeader('Content-Type', 'application/json');
            res.end(payload);
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: (err as Error).message || 'Local TTS failed.' }));
          }
          return;
        }

        if (req.method === 'POST' && urlPath === '/voices/design') {
          if (!elevenLabsKey) {
            res.statusCode = 503;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'ELEVENLABS_API_KEY is not configured in .env.local.' }));
            return;
          }

          let rawBody = '';
          for await (const chunk of req) rawBody += chunk;
          try {
            const { voiceName, voiceDescription, sampleText } = JSON.parse(rawBody || '{}') as {
              voiceName?: string;
              voiceDescription?: string;
              sampleText?: string;
            };
            const previewRes = await fetch(
              'https://api.elevenlabs.io/v1/text-to-voice/create-previews',
              {
                method: 'POST',
                headers: {
                  'xi-api-key': elevenLabsKey,
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  voice_description:
                    voiceDescription ||
                    'A very soft, soothing, warm, slightly breathy English female wellness educator with gentle conversational warmth.',
                  text:
                    sampleText ||
                    'Welcome to Natural Lifestyle. Take a calm breath as we explore simple habits for deep and peaceful sleep.',
                }),
              }
            );
            if (!previewRes.ok) {
              res.statusCode = previewRes.status;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: await previewRes.text() }));
              return;
            }
            const previewData = (await previewRes.json()) as {
              previews?: Array<{ generated_voice_id: string; audio_base_64: string }>;
            };
            const first = previewData.previews?.[0];
            if (!first) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: 'No generated preview returned.' }));
              return;
            }
            const saveRes = await fetch('https://api.elevenlabs.io/v1/text-to-voice/create', {
              method: 'POST',
              headers: {
                'xi-api-key': elevenLabsKey,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                voice_name: voiceName || 'Natural Lifestyle Soft Storyteller',
                voice_description: voiceDescription || 'Soothing female health narrator',
                generated_voice_id: first.generated_voice_id,
              }),
            });
            const created = saveRes.ok
              ? ((await saveRes.json()) as { voice_id?: string })
              : {};
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                voiceId: created.voice_id || first.generated_voice_id,
                previewAudioBase64: first.audio_base_64,
              })
            );
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: (err as Error).message || 'Voice Design failed.' }));
          }
          return;
        }

        if (req.method === 'POST' && urlPath === '/animation/higgsfield/generate') {
          if (!hfCredentials) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                available: false,
                error: 'HF_CREDENTIALS (KEY_ID:KEY_SECRET) is not configured in .env.local yet.',
              })
            );
            return;
          }

          let rawBody = '';
          for await (const chunk of req) rawBody += chunk;
          try {
            const { prompt, modelId, duration, resolution, aspectRatio } = JSON.parse(
              rawBody || '{}'
            ) as {
              prompt?: string;
              modelId?: string;
              duration?: number;
              resolution?: string;
              aspectRatio?: string;
            };
            const targetModel = modelId || 'bytedance/seedance-2.5/text-to-video';
            const hfRes = await fetch(`https://platform.higgsfield.ai/${targetModel}`, {
              method: 'POST',
              headers: {
                Authorization: `Key ${hfCredentials}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                prompt,
                duration: duration || 5,
                resolution: resolution || '720p',
                aspect_ratio: aspectRatio || '16:9',
                output_format: 'mp4',
                generate_audio: false,
              }),
            });

            if (!hfRes.ok) {
              res.statusCode = hfRes.status;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: await hfRes.text() }));
              return;
            }
            const hfData = (await hfRes.json()) as {
              request_id?: string;
              status_url?: string;
              status?: string;
            };
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                available: true,
                requestId: hfData.request_id,
                statusUrl: hfData.status_url,
                status: hfData.status || 'queued',
              })
            );
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: (err as Error).message || 'Higgsfield failed.' }));
          }
          return;
        }

        if (req.method === 'GET' && urlPath.startsWith('/animation/higgsfield/status/')) {
          const requestId = decodeURIComponent(
            urlPath.replace('/animation/higgsfield/status/', '')
          );
          if (!hfCredentials) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ status: 'unavailable', error: 'HF_CREDENTIALS not configured.' }));
            return;
          }
          try {
            const stRes = await fetch(
              `https://platform.higgsfield.ai/requests/${encodeURIComponent(requestId)}/status`,
              { headers: { Authorization: `Key ${hfCredentials}` } }
            );
            const data = (await stRes.json()) as {
              status?: string;
              video?: { url?: string };
              output?: { video?: { url?: string }; url?: string };
              result?: { video?: { url?: string } };
              error?: string;
            };
            const videoUrl =
              data.video?.url ||
              data.output?.video?.url ||
              data.output?.url ||
              data.result?.video?.url;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                status: data.status || 'processing',
                videoUrl,
                error: data.error,
              })
            );
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: (err as Error).message || 'Status lookup failed.' }));
          }
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localElevenLabsMiddleware()],
  server: {
    port: 5173,
    host: true,
    watch: {
      ignored: ['**/public/videos/**'],
    },
  },
});
