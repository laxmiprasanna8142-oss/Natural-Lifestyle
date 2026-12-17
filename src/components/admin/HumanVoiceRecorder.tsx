import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, Trash2, Upload, UserCheck } from 'lucide-react';
import { uploadHealthMedia } from '../../services/mediaService';
import type { TopicAttachment } from '../../types/health';

interface HumanVoiceRecorderProps {
  topicId: string;
  humanAudioUrl?: string;
  humanAudioLabel?: string;
  attachments?: TopicAttachment[];
  onAssignHumanAudio: (url: string | undefined, label?: string) => void;
  onAttachmentAdded?: (att: TopicAttachment) => void;
}

export const HumanVoiceRecorder: React.FC<HumanVoiceRecorderProps> = ({
  topicId,
  humanAudioUrl,
  humanAudioLabel,
  attachments = [],
  onAssignHumanAudio,
  onAttachmentAdded,
}) => {
  const [recording, setRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const startRecording = async () => {
    setErrorMsg(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setErrorMsg('Microphone recording is not supported in this browser. Upload an MP3/WAV file instead.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const chunks: BlobPart[] = [];
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
        const file = new File([blob], `human-voice-${Date.now()}.webm`, {
          type: blob.type,
        });
        setUploading(true);
        try {
          const att = await uploadHealthMedia(file, topicId);
          onAttachmentAdded?.(att);
          onAssignHumanAudio(att.url, `Recorded Human Voice (${elapsedSec}s)`);
        } catch (err) {
          setErrorMsg((err as Error).message || 'Failed to save recording.');
        } finally {
          setUploading(false);
        }
      };

      recorder.start();
      setRecording(true);
      setElapsedSec(0);
      timerRef.current = window.setInterval(() => {
        setElapsedSec((s) => s + 1);
      }, 1000);
    } catch {
      setErrorMsg('Microphone permission was denied. Please allow microphone access or upload an audio file.');
    }
  };

  const stopRecording = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRecording(false);
    recorderRef.current?.stop();
  };

  const handleAudioUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    setUploading(true);
    try {
      const att = await uploadHealthMedia(file, topicId);
      onAttachmentAdded?.(att);
      onAssignHumanAudio(att.url, file.name);
    } catch (err) {
      setErrorMsg((err as Error).message || 'Audio upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const audioAssets = attachments.filter((a) => a.type === 'audio');

  return (
    <div className="sm:col-span-2 rounded-2xl border border-vital-200 bg-vital-50/50 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <UserCheck className="h-4 w-4 text-vital-600" />
          <span className="text-xs font-bold uppercase tracking-wider text-vital-600">
            Real Human Voiceover (Overrides AI Voice on This Slide)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!recording ? (
            <button
              type="button"
              disabled={uploading}
              onClick={() => void startRecording()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
            >
              <Mic className="h-3.5 w-3.5" /> Record Human Voice
            </button>
          ) : (
            <button
              type="button"
              onClick={stopRecording}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white animate-pulse"
            >
              <Square className="h-3.5 w-3.5 fill-current text-rose-400" />
              Stop Recording ({elapsedSec}s)
            </button>
          )}

          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-vital-300 bg-white px-3 py-1.5 text-xs font-semibold text-vital-600 hover:bg-vital-50">
            <Upload className="h-3.5 w-3.5" />
            {uploading ? 'Saving…' : 'Upload MP3 / WAV'}
            <input
              type="file"
              accept="audio/*,.mp3,.wav,.m4a,.ogg"
              onChange={(e) => void handleAudioUpload(e)}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {humanAudioUrl ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-vital-200 bg-white px-3.5 py-2.5">
          <div className="min-w-0 flex-1 space-y-1">
            <div className="text-xs font-semibold text-slate-800 truncate">
              Active Human Recording: {humanAudioLabel || 'Custom Human Voiceover'}
            </div>
            <audio controls src={humanAudioUrl} className="h-8 w-full max-w-md" />
          </div>
          <button
            type="button"
            onClick={() => onAssignHumanAudio(undefined, undefined)}
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" /> Remove
          </button>
        </div>
      ) : (
        <p className="text-xs text-slate-600">
          No human voiceover attached to this slide yet. Record directly with your microphone or
          upload a natural human narration track (`.mp3`, `.wav`, `.m4a`).
        </p>
      )}

      {audioAssets.length > 0 && (
        <select
          defaultValue=""
          onChange={(e) => {
            const chosen = audioAssets.find((a) => a.url === e.target.value);
            if (chosen) onAssignHumanAudio(chosen.url, chosen.name);
          }}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs"
        >
          <option value="">Or reuse an uploaded human voice file from this topic…</option>
          {audioAssets.map((a) => (
            <option key={a.id} value={a.url}>
              {a.name}
            </option>
          ))}
        </select>
      )}

      {errorMsg && <p className="text-xs font-medium text-rose-600">{errorMsg}</p>}
    </div>
  );
};
