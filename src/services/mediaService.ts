import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { isFirebaseConfigured, storage } from '../lib/firebase';
import type { TopicAttachment } from '../types/health';

const MAX_FILE_SIZE_BYTES = 40 * 1024 * 1024; // 40 MB (supports short animation loops)

export async function uploadHealthMedia(
  file: File,
  topicId: string
): Promise<TopicAttachment> {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error('File exceeds the 40 MB upload limit.');
  }

  const isImage = file.type.startsWith('image/');
  const isAudio =
    file.type.startsWith('audio/') || /\.(mp3|wav|m4a|ogg|aac)$/i.test(file.name);
  const isVideo =
    !isAudio && (file.type.startsWith('video/') || /\.(mp4|webm|mov)$/i.test(file.name));
  const isLottie =
    file.type === 'application/json' || /\.json$/i.test(file.name);

  const type: TopicAttachment['type'] = isAudio
    ? 'audio'
    : isVideo
    ? 'video'
    : isLottie
    ? 'lottie'
    : isImage
    ? 'image'
    : 'document';

  const id = `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  let extractedText: string | undefined;
  if (type === 'document' && (file.type === 'text/plain' || /\.(txt|md|csv)$/i.test(file.name))) {
    extractedText = (await file.text()).slice(0, 12000);
  }

  if (isFirebaseConfigured && storage) {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storagePath = `media/${topicId}/${id}_${safeName}`;
    const fileRef = ref(storage, storagePath);
    await uploadBytes(fileRef, file, { contentType: file.type || 'application/octet-stream' });
    const url = await getDownloadURL(fileRef);

    return {
      id,
      name: file.name,
      type,
      url,
      uploadedAt: new Date().toISOString(),
      extractedText,
    };
  }

  // Local browser mode: convert small media or create object URL for videos
  const url =
    isVideo && file.size > 2 * 1024 * 1024
      ? URL.createObjectURL(file)
      : await fileToDataUrl(file);

  return {
    id,
    name: file.name,
    type,
    url,
    uploadedAt: new Date().toISOString(),
    extractedText,
  };
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read uploaded file.'));
    reader.readAsDataURL(file);
  });
}
