import React, { useEffect, useRef, useState } from 'react';
import { Clapperboard, Eye, Film, Plus, Sparkles, Trash2 } from 'lucide-react';
import {
  checkAudioBackendHealth,
  generateHiggsfieldScene,
  pollHiggsfieldSceneStatus,
} from '../../services/aiService';
import type {
  AnimationCue,
  AnimationStyle,
  StorySceneConfig,
  StoryScenePreset,
  TopicAttachment,
} from '../../types/health';

interface SceneAnimationEditorProps {
  scene?: StorySceneConfig;
  attachments?: TopicAttachment[];
  onChangeScene: (next: StorySceneConfig) => void;
  onPreviewScene: () => void;
}

const SCENE_PRESETS: { value: StoryScenePreset; label: string }[] = [
  { value: 'sleep_woman_laptop', label: 'Sleep: Woman Working on Laptop Late Night' },
  { value: 'sleep_late_phone', label: 'Sleep: Checking Phone on Bed' },
  { value: 'sleep_clock_struggle', label: 'Sleep: Clock & Morning Sunlight Sync' },
  { value: 'sleep_caffeine_meal', label: 'Sleep: Evening Drink Swap & Adenosine' },
  { value: 'sleep_phone_lights_off', label: 'Sleep: Putting Phone Away & Lights Off' },
  { value: 'sleep_relax_breathing', label: 'Sleep: 4-6 Calming Breathing' },
  { value: 'sleep_peaceful_bedroom', label: 'Sleep: Cool, Dark, Quiet Bedroom' },
  { value: 'sleep_brain_recovery', label: 'Sleep: Deep Sleep Neural Cutaway' },
  { value: 'sleep_wake_refreshed', label: 'Sleep: Waking Up Refreshed' },
  { value: 'sleep_posture_ranking', label: 'Sleep: Spinal Alignment & Position Ranking' },
  { value: 'stomach_discomfort', label: 'Digestive: Stomach Discomfort Scenario' },
  { value: 'liver_it_office', label: 'Liver: IT Office & Metabolic Health' },
  { value: 'medical_doctor_guidance', label: 'Clinic: Doctor Guidance' },
  { value: 'generic_wellness', label: 'General Wellness Illustration' },
];

const ANIMATION_STYLES: { value: AnimationStyle; label: string }[] = [
  { value: 'cinematic_gsap', label: 'GSAP Choreographed Story Scene' },
  { value: 'medical_cutaway', label: 'Animated Medical Cutaway' },
  { value: 'video_loop', label: 'Higgsfield / Uploaded Video (MP4/WebM)' },
  { value: 'lottie_motion', label: 'Lottie Motion JSON' },
];

const HIGGSFIELD_MODELS = [
  { id: 'bytedance/seedance-2.5/text-to-video', label: 'Seedance 2.5 (Cinematic 16:9)' },
  { id: 'bytedance/seedance-2.0/text-to-video', label: 'Seedance 2.0 (Fast Story)' },
  { id: 'kwaivgi/kling-2.1-standard/text-to-video', label: 'Kling 2.1 (Realistic Characters)' },
];

const CUE_ACTIONS = [
  { value: 'camera_zoom_in', label: 'Camera Zoom In' },
  { value: 'clock_sweep', label: 'Clock Hands Sweep' },
  { value: 'sun_rise', label: 'Morning Sunrise Reveal' },
  { value: 'put_phone_away', label: 'Put Phone Away' },
  { value: 'lights_off', label: 'Dim Bedroom Lights' },
  { value: 'swap_drink', label: 'Swap Coffee for Herbal Tea' },
  { value: 'deep_breath', label: 'Relax Shoulders & Breathe' },
];

export const SceneAnimationEditor: React.FC<SceneAnimationEditorProps> = ({
  scene,
  attachments = [],
  onChangeScene,
  onPreviewScene,
}) => {
  const current: StorySceneConfig = scene || {
    preset: 'generic_wellness',
    animationStyle: 'cinematic_gsap',
    sceneTitle: 'Health Awareness Scene',
    sceneDescription: 'Visual story accompanying slide narration.',
    characters: ['Health educator'],
    environment: 'Calm wellness setting',
    cameraMotion: 'zoom_in',
    cues: [],
  };

  const [hfConfigured, setHfConfigured] = useState<boolean | null>(null);
  const [hfModel, setHfModel] = useState(HIGGSFIELD_MODELS[0].id);
  const [hfDuration, setHfDuration] = useState(5);
  const [hfResolution, setHfResolution] = useState<'720p' | '1080p'>('720p');
  const [hfPrompt, setHfPrompt] = useState(
    `Cinematic 16:9 healthcare educational scene, soft calm lighting, realistic natural human motion, no text overlay: ${current.sceneDescription}`
  );
  const [hfBusy, setHfBusy] = useState(false);
  const [hfStatus, setHfStatus] = useState<string | null>(null);
  const pollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    void checkAudioBackendHealth().then((h) => {
      if (active) setHfConfigured(Boolean(h.higgsfieldConfigured));
    });
    return () => {
      active = false;
      if (pollTimerRef.current !== null) window.clearTimeout(pollTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setHfPrompt(
      `Cinematic 16:9 healthcare educational scene, soft calm lighting, realistic natural human motion, no text overlay: ${current.sceneDescription}`
    );
  }, [current.sceneTitle, current.sceneDescription]);

  const patch = (partial: Partial<StorySceneConfig>) => {
    onChangeScene({ ...current, ...partial });
  };

  const handleGenerateHiggsfield = async () => {
    if (!hfPrompt.trim()) return;
    if (pollTimerRef.current !== null) window.clearTimeout(pollTimerRef.current);
    setHfBusy(true);
    setHfStatus('Submitting scene to Higgsfield AI…');

    const submitted = await generateHiggsfieldScene({
      prompt: hfPrompt.trim(),
      modelId: hfModel,
      duration: hfDuration,
      resolution: hfResolution,
      aspectRatio: '16:9',
    });

    if (submitted.available === false || !submitted.requestId) {
      setHfBusy(false);
      setHfStatus(
        submitted.error || 'Add HF_CREDENTIALS=KEY_ID:KEY_SECRET in .env.local to generate videos.'
      );
      return;
    }

    const requestId = submitted.requestId;
    setHfStatus(`Rendering Higgsfield scene (${submitted.status || 'queued'})…`);

    const poll = async () => {
      const st = await pollHiggsfieldSceneStatus(requestId);
      if (st.status === 'completed' && st.videoUrl) {
        patch({
          animationStyle: 'video_loop',
          videoUrl: st.videoUrl,
        });
        setHfBusy(false);
        setHfStatus('Higgsfield cinematic video generated and assigned to this slide!');
        return;
      }
      if (st.status === 'failed' || st.status === 'canceled' || st.status === 'nsfw') {
        setHfBusy(false);
        setHfStatus(st.error || `Higgsfield generation ended with status: ${st.status}`);
        return;
      }
      setHfStatus(`Rendering Higgsfield scene (${st.status})…`);
      pollTimerRef.current = window.setTimeout(() => void poll(), 3000);
    };

    pollTimerRef.current = window.setTimeout(() => void poll(), 2500);
  };

  const addCue = () => {
    const nextCue: AnimationCue = {
      id: `cue-${Date.now()}`,
      atSec: 3,
      triggerPhrase: '',
      action: 'camera_zoom_in',
      label: 'Camera Emphasis',
    };
    patch({ cues: [...(current.cues || []), nextCue] });
  };

  const updateCue = (idx: number, partial: Partial<AnimationCue>) => {
    const next = (current.cues || []).map((c, i) => (i === idx ? { ...c, ...partial } : c));
    patch({ cues: next });
  };

  const removeCue = (idx: number) => {
    patch({ cues: (current.cues || []).filter((_, i) => i !== idx) });
  };

  const videoAssets = attachments.filter((a) => a.type === 'video');
  const lottieAssets = attachments.filter((a) => a.type === 'lottie');
  const imageAssets = attachments.filter((a) => a.type === 'image');

  return (
    <div className="sm:col-span-2 rounded-2xl border border-tealcare-200 bg-tealcare-50/40 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-tealcare-800">
          <Clapperboard className="h-4 w-4" /> Animated Story Scene & Synchronization
        </div>
        <button
          type="button"
          onClick={onPreviewScene}
          className="inline-flex items-center gap-1.5 rounded-xl bg-tealcare-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-tealcare-700"
        >
          <Eye className="h-3.5 w-3.5" /> Preview Scene
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label className="text-xs font-semibold text-slate-600">
            Scene Preset (Reuse Existing)
          </label>
          <select
            value={current.preset}
            onChange={(e) => patch({ preset: e.target.value as StoryScenePreset })}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs"
          >
            {SCENE_PRESETS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Animation Style</label>
          <select
            value={current.animationStyle}
            onChange={(e) => patch({ animationStyle: e.target.value as AnimationStyle })}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs"
          >
            {ANIMATION_STYLES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Camera Motion</label>
          <select
            value={current.cameraMotion || 'zoom_in'}
            onChange={(e) =>
              patch({
                cameraMotion: e.target.value as StorySceneConfig['cameraMotion'],
              })
            }
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs"
          >
            <option value="zoom_in">Slow Zoom In</option>
            <option value="zoom_out">Slow Zoom Out</option>
            <option value="pan_right">Smooth Camera Pan</option>
            <option value="gentle_float">Gentle Float</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">Scene Title</label>
          <input
            type="text"
            value={current.sceneTitle}
            onChange={(e) => patch({ sceneTitle: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-600">Scene Description</label>
          <input
            type="text"
            value={current.sceneDescription}
            onChange={(e) => patch({ sceneDescription: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">
            Animation Video URL (MP4/WebM)
          </label>
          <input
            type="url"
            value={current.videoUrl || ''}
            onChange={(e) => patch({ videoUrl: e.target.value })}
            placeholder="https://... or upload video"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
          />
          {videoAssets.length > 0 && (
            <select
              onChange={(e) => e.target.value && patch({ videoUrl: e.target.value, animationStyle: 'video_loop' })}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px]"
              defaultValue=""
            >
              <option value="">Assign uploaded video…</option>
              {videoAssets.map((v) => (
                <option key={v.id} value={v.url}>
                  {v.name}
                </option>
              ))}
            </select>
          )}
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">
            Lottie Animation JSON URL
          </label>
          <input
            type="url"
            value={current.lottieUrl || ''}
            onChange={(e) => patch({ lottieUrl: e.target.value })}
            placeholder="https://...json"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
          />
          {lottieAssets.length > 0 && (
            <select
              onChange={(e) => e.target.value && patch({ lottieUrl: e.target.value, animationStyle: 'lottie_motion' })}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px]"
              defaultValue=""
            >
              <option value="">Assign uploaded Lottie…</option>
              {lottieAssets.map((l) => (
                <option key={l.id} value={l.url}>
                  {l.name}
                </option>
              ))}
            </select>
          )}
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600">
            Background / Character Image URL
          </label>
          <input
            type="url"
            value={current.backgroundImageUrl || ''}
            onChange={(e) => patch({ backgroundImageUrl: e.target.value })}
            placeholder="Background image URL"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
          />
          {imageAssets.length > 0 && (
            <select
              onChange={(e) => e.target.value && patch({ backgroundImageUrl: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px]"
              defaultValue=""
            >
              <option value="">Assign uploaded background…</option>
              {imageAssets.map((img) => (
                <option key={img.id} value={img.url}>
                  {img.name}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Higgsfield AI Cinematic Video Scene Generator */}
      <div className="rounded-xl border border-cyan-200 bg-white/95 p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Film className="h-4 w-4 text-medical-600" />
            <span className="text-xs font-bold text-slate-900">
              Higgsfield AI Cinematic Video Generator
            </span>
            {hfConfigured !== null && (
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  hfConfigured
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {hfConfigured ? 'Higgsfield Ready' : 'HF_CREDENTIALS Needed'}
              </span>
            )}
          </div>
          <button
            type="button"
            disabled={hfBusy}
            onClick={() => void handleGenerateHiggsfield()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-medical-600 to-tealcare-600 px-3 py-1.5 text-xs font-semibold text-white hover:brightness-105 disabled:opacity-50"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {hfBusy ? 'Generating…' : 'Generate with Higgsfield AI'}
          </button>
        </div>

        <div className="grid gap-2 sm:grid-cols-3">
          <select
            value={hfModel}
            onChange={(e) => setHfModel(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px]"
          >
            {HIGGSFIELD_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
          <select
            value={hfDuration}
            onChange={(e) => setHfDuration(Number(e.target.value))}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px]"
          >
            <option value={5}>5s Seamless Loop</option>
            <option value={10}>10s Extended Scene</option>
          </select>
          <select
            value={hfResolution}
            onChange={(e) => setHfResolution(e.target.value as '720p' | '1080p')}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px]"
          >
            <option value="720p">720p HD (16:9)</option>
            <option value="1080p">1080p Full HD (16:9)</option>
          </select>
        </div>

        <textarea
          rows={2}
          value={hfPrompt}
          onChange={(e) => setHfPrompt(e.target.value)}
          placeholder="Describe the medical storytelling scene for Higgsfield AI..."
          className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs"
        />

        {hfStatus && <p className="text-[11px] font-medium text-medical-700">{hfStatus}</p>}
      </div>

      {/* Timestamped & Phrase-Triggered Animation Cues */}
      <div className="border-t border-tealcare-200/70 pt-3 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Narration-Synced Animation Cues ({current.cues?.length || 0})
          </span>
          <button
            type="button"
            onClick={addCue}
            className="inline-flex items-center gap-1 text-xs font-semibold text-tealcare-700 hover:underline"
          >
            <Plus className="h-3.5 w-3.5" /> Add Cue
          </button>
        </div>

        {(current.cues || []).map((cue, idx) => (
          <div key={cue.id} className="grid gap-2 sm:grid-cols-12 items-center">
            <input
              type="number"
              min={0}
              step={0.5}
              value={cue.atSec ?? 0}
              onChange={(e) => updateCue(idx, { atSec: Number(e.target.value) })}
              title="Timestamp (seconds)"
              placeholder="Sec"
              className="sm:col-span-2 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs"
            />
            <input
              type="text"
              value={cue.triggerPhrase || ''}
              onChange={(e) => updateCue(idx, { triggerPhrase: e.target.value })}
              placeholder="Trigger phrase in script"
              className="sm:col-span-4 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs"
            />
            <select
              value={cue.action}
              onChange={(e) => updateCue(idx, { action: e.target.value })}
              className="sm:col-span-3 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs"
            >
              {CUE_ACTIONS.map((a) => (
                <option key={a.value} value={a.value}>
                  {a.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={cue.label}
              onChange={(e) => updateCue(idx, { label: e.target.value })}
              placeholder="Cue badge label"
              className="sm:col-span-2 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs"
            />
            <button
              type="button"
              onClick={() => removeCue(idx)}
              className="sm:col-span-1 flex justify-center rounded-lg p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
