import * as admin from 'firebase-admin';

const HIGGSFIELD_PLATFORM_BASE = 'https://platform.higgsfield.ai';

export interface HiggsfieldSubmitParams {
  prompt: string;
  modelId?: string;
  duration?: number;
  resolution?: '720p' | '1080p';
  aspectRatio?: '16:9' | '9:16' | '1:1';
  credentials: string;
}

export async function submitHiggsfieldVideoJob(params: HiggsfieldSubmitParams): Promise<{
  requestId: string;
  statusUrl?: string;
  status: string;
}> {
  const modelId = params.modelId || 'bytedance/seedance-2.5/text-to-video';
  const endpoint = `${HIGGSFIELD_PLATFORM_BASE}/${modelId}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Key ${params.credentials}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt: params.prompt,
      duration: params.duration || 5,
      resolution: params.resolution || '720p',
      aspect_ratio: params.aspectRatio || '16:9',
      output_format: 'mp4',
      generate_audio: false,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => 'Higgsfield submission failed.');
    throw new Error(`Higgsfield API error (${response.status}): ${errText}`);
  }

  const json = (await response.json()) as {
    request_id?: string;
    status_url?: string;
    status?: string;
  };

  if (!json.request_id) {
    throw new Error('Higgsfield API did not return a request_id.');
  }

  return {
    requestId: json.request_id,
    statusUrl: json.status_url,
    status: json.status || 'queued',
  };
}

export async function getHiggsfieldVideoStatus(params: {
  requestId: string;
  credentials: string;
}): Promise<{
  status: string;
  videoUrl?: string;
  error?: string;
}> {
  const endpoint = `${HIGGSFIELD_PLATFORM_BASE}/requests/${encodeURIComponent(
    params.requestId
  )}/status`;

  const response = await fetch(endpoint, {
    headers: {
      Authorization: `Key ${params.credentials}`,
    },
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => 'Unable to check status.');
    throw new Error(`Higgsfield status error (${response.status}): ${errText}`);
  }

  const data = (await response.json()) as {
    status?: string;
    video?: { url?: string };
    output?: { video?: { url?: string }; url?: string };
    result?: { video?: { url?: string } };
    error?: string;
  };

  const rawVideoUrl =
    data.video?.url || data.output?.video?.url || data.output?.url || data.result?.video?.url;

  // Persist completed Higgsfield MP4 into Firebase Storage when available (Higgsfield URLs expire)
  let persistedUrl = rawVideoUrl;
  if (data.status === 'completed' && rawVideoUrl) {
    try {
      const bucket = admin.storage().bucket();
      const targetPath = `media/higgsfield/${params.requestId}.mp4`;
      const file = bucket.file(targetPath);
      const [exists] = await file.exists();
      if (!exists) {
        const dl = await fetch(rawVideoUrl);
        if (dl.ok) {
          const buf = Buffer.from(await dl.arrayBuffer());
          await file.save(buf, { contentType: 'video/mp4', resumable: false });
        }
      }
      const [signedUrl] = await file.getSignedUrl({
        action: 'read',
        expires: Date.now() + 1000 * 60 * 60 * 24 * 30,
      });
      persistedUrl = signedUrl;
    } catch {
      // Fall back to direct Higgsfield URL if Storage isn't initialized
    }
  }

  return {
    status: data.status || 'processing',
    videoUrl: persistedUrl,
    error: data.error,
  };
}
