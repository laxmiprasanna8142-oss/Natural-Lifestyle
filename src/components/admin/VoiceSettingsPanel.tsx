import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Globe,
  KeyRound,
  RefreshCw,
  Save,
  Sparkles,
  Volume2,
  Wand2,
} from 'lucide-react';
import { CURATED_VOICES, DEFAULT_VOICE_SETTINGS } from '../../data/categories';
import { selectPreferredBrowserVoice } from '../../lib/audioEngine';
import {
  checkAudioBackendHealth,
  designCustomElevenLabsVoice,
  fetchAvailableElevenLabsVoices,
  fetchSlideNarration,
} from '../../services/aiService';
import type { VoiceOption, VoiceSettings } from '../../types/health';

export const DEFAULT_SAMPLE_NARRATION =
  "Welcome to Natural Lifestyle. Today, let's explore a few simple habits that can help us live a healthier and happier life. Small changes in our daily routine can make a beautiful difference.";

interface VoiceSettingsPanelProps {
  voiceId: string;
  speed: number;
  voiceSettings?: VoiceSettings;
  onChangeVoiceId: (id: string) => void;
  onChangeSpeed: (speed: number) => void;
  onChangeVoiceSettings: (settings: VoiceSettings) => void;
  onSavePreferredGlobal?: () => Promise<void>;
  onApplyToAllTopics?: () => Promise<void>;
}

export const VoiceSettingsPanel: React.FC<VoiceSettingsPanelProps> = ({
  voiceId,
  speed,
  voiceSettings = DEFAULT_VOICE_SETTINGS,
  onChangeVoiceId,
  onChangeSpeed,
  onChangeVoiceSettings,
  onSavePreferredGlobal,
  onApplyToAllTopics,
}) => {
  const [libraryVoices, setLibraryVoices] = useState<VoiceOption[]>([]);
  const [customVoices, setCustomVoices] = useState<VoiceOption[]>([]);
  const [elevenLabsReady, setElevenLabsReady] = useState<boolean | null>(null);

  const [sampleText, setSampleText] = useState(DEFAULT_SAMPLE_NARRATION);
  const [previewAudioUrl, setPreviewAudioUrl] = useState<string | null>(null);
  const [previewing, setPreviewing] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const [showDesigner, setShowDesigner] = useState(false);
  const [designName, setDesignName] = useState('Natural Lifestyle Soft Female Narrator');
  const [designPrompt, setDesignPrompt] = useState(
    'A sweet, warm, slightly breathy, soothing young English-speaking female wellness presenter with soft melodious conversational cadence, calm natural pauses, and comforting tone.'
  );
  const [designing, setDesigning] = useState(false);
  const [applyingAll, setApplyingAll] = useState(false);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let active = true;
    void checkAudioBackendHealth().then((h) => {
      if (active) setElevenLabsReady(h.elevenLabsConfigured);
    });
    void fetchAvailableElevenLabsVoices().then((res) => {
      if (!active || !res.available || !res.voices.length) return;
      const mapped: VoiceOption[] = res.voices
        .filter((v) => !v.labels?.gender || v.labels.gender.toLowerCase() === 'female')
        .map((v) => ({
          id: v.voice_id,
          name: `${v.name}${v.labels?.accent ? ` (${v.labels.accent})` : ''}`,
          accent: v.labels?.accent || 'English',
          tone: v.labels?.description || v.labels?.use_case || 'ElevenLabs Voice Library',
          description: v.description || 'Licensed ElevenLabs female narrator',
        }));
      setLibraryVoices(mapped);
    });
    return () => {
      active = false;
    };
  }, []);

  // Merge live ElevenLabs library voices + curated voices + newly designed voices without duplicates
  const allVoices = React.useMemo(() => {
    const map = new Map<string, VoiceOption>();
    for (const v of [...customVoices, ...libraryVoices, ...CURATED_VOICES]) {
      if (!map.has(v.id)) map.set(v.id, v);
    }
    return Array.from(map.values());
  }, [customVoices, libraryVoices]);

  const runPreview = async (forceRegenerate = false) => {
    if (previewAudioRef.current) {
      previewAudioRef.current.pause();
      previewAudioRef.current = null;
    }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();

    setPreviewing(true);
    setStatusMsg(null);

    try {
      const res = await fetchSlideNarration({
        topicId: 'voice-studio-preview',
        slideId: 'preview',
        text: sampleText,
        voiceId,
        speed,
        voiceSettings,
        forceRegenerate,
      });

      if (res.source === 'elevenlabs' && res.audioUrl) {
        setPreviewAudioUrl(res.audioUrl);
        const audio = new Audio(res.audioUrl);
        audio.volume = Math.min(1, Math.max(0.05, voiceSettings.volume));
        previewAudioRef.current = audio;
        audio.onended = () => setPreviewing(false);
        await audio.play();
        setStatusMsg(
          forceRegenerate
            ? 'Regenerated fresh ElevenLabs studio narration and playing preview.'
            : 'Playing ElevenLabs female narrator preview.'
        );
        return;
      }

      if ('speechSynthesis' in window) {
        const utter = new SpeechSynthesisUtterance(sampleText);
        const preferred = selectPreferredBrowserVoice(window.speechSynthesis.getVoices());
        if (preferred) utter.voice = preferred;
        utter.rate = Math.min(1.15, Math.max(0.75, speed * 0.94));
        utter.pitch = 0.96;
        utter.volume = voiceSettings.volume;
        utter.onend = () => setPreviewing(false);
        window.speechSynthesis.speak(utter);
        setStatusMsg(
          'ELEVENLABS_API_KEY is not configured yet — playing device voice fallback. Add your key in .env.local or record a real human voice per slide.'
        );
      } else {
        setPreviewing(false);
        setStatusMsg(res.error || 'Voice preview unavailable.');
      }
    } catch {
      setPreviewing(false);
      setStatusMsg('Unable to play preview.');
    }
  };

  const handleDesignCustomVoice = async () => {
    setDesigning(true);
    setStatusMsg(null);
    try {
      const res = await designCustomElevenLabsVoice({
        voiceName: designName,
        voiceDescription: designPrompt,
        sampleText,
      });
      if (res.error || !res.voiceId) {
        setStatusMsg(res.error || 'Voice Design requires ELEVENLABS_API_KEY in backend.');
        return;
      }
      const created: VoiceOption = {
        id: res.voiceId,
        name: `${designName} (Custom Design)`,
        accent: 'English',
        tone: 'Custom ElevenLabs Voice Design',
        description: designPrompt,
      };
      setCustomVoices((prev) => [created, ...prev]);
      onChangeVoiceId(res.voiceId);
      setShowDesigner(false);
      setStatusMsg(`Generated original voice "${designName}" and selected it!`);
      if (res.previewAudioBase64) {
        const url = `data:audio/mpeg;base64,${res.previewAudioBase64}`;
        setPreviewAudioUrl(url);
        const audio = new Audio(url);
        audio.volume = voiceSettings.volume;
        void audio.play();
      }
    } finally {
      setDesigning(false);
    }
  };

  const updateField = (key: keyof VoiceSettings, value: number) => {
    onChangeVoiceSettings({ ...voiceSettings, [key]: value });
  };

  return (
    <div className="rounded-2xl border border-medical-100 bg-medical-50/40 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-medical-800">
            Female Narrator & ElevenLabs Voice Studio
          </span>
          {elevenLabsReady !== null && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                elevenLabsReady
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {elevenLabsReady ? (
                <>
                  <CheckCircle2 className="h-3 w-3" /> ElevenLabs Connected
                </>
              ) : (
                <>
                  <KeyRound className="h-3 w-3" /> API Key Required (.env.local)
                </>
              )}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowDesigner((v) => !v)}
            className="inline-flex items-center gap-1 rounded-xl border border-tealcare-200 bg-white px-3 py-1.5 text-xs font-semibold text-tealcare-700 hover:bg-tealcare-50"
          >
            <Wand2 className="h-3.5 w-3.5" /> Voice Design
          </button>
          <button
            type="button"
            disabled={previewing}
            onClick={() => void runPreview(true)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            title="Bypass cache and regenerate audio"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Regenerate
          </button>
          <button
            type="button"
            disabled={previewing}
            onClick={() => void runPreview(false)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-medical-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-medical-700 disabled:opacity-60"
          >
            <Volume2 className="h-3.5 w-3.5" />
            {previewing ? 'Playing…' : 'Preview Voice'}
          </button>
        </div>
      </div>

      {elevenLabsReady === false && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-900">
          <strong>Credential Setup:</strong> To hear ElevenLabs&apos; sweet natural female voices
          instead of your device&apos;s fallback voice, add{' '}
          <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">
            ELEVENLABS_API_KEY=your_key
          </code>{' '}
          to <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">.env.local</code> (or set
          it via <code className="font-mono">firebase functions:secrets:set ELEVENLABS_API_KEY</code>{' '}
          for production). You can also record or upload a real human voiceover per slide below.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-xs font-semibold text-slate-600">
            Female Narrator ({libraryVoices.length > 0 ? 'Live ElevenLabs Library' : 'Curated Presets'})
          </label>
          <select
            value={voiceId}
            onChange={(e) => onChangeVoiceId(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
          >
            {allVoices.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} — {v.tone}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="flex justify-between text-xs font-semibold text-slate-600">
            <span>Speaking Speed (Medium-Slow Recommended)</span>
            <span className="text-medical-700">{speed.toFixed(2)}x</span>
          </label>
          <input
            type="range"
            min={0.75}
            max={1.2}
            step={0.01}
            value={speed}
            onChange={(e) => onChangeSpeed(Number(e.target.value))}
            className="mt-2.5 w-full accent-medical-600"
          />
        </div>

        <div>
          <label className="flex justify-between text-xs font-semibold text-slate-600">
            <span>Stability (Natural Expression vs Smoothness)</span>
            <span className="text-medical-700">{voiceSettings.stability.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={voiceSettings.stability}
            onChange={(e) => updateField('stability', Number(e.target.value))}
            className="mt-2 w-full accent-medical-600"
          />
        </div>

        <div>
          <label className="flex justify-between text-xs font-semibold text-slate-600">
            <span>Similarity Clarity</span>
            <span className="text-medical-700">{voiceSettings.similarityBoost.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={voiceSettings.similarityBoost}
            onChange={(e) => updateField('similarityBoost', Number(e.target.value))}
            className="mt-2 w-full accent-medical-600"
          />
        </div>

        <div>
          <label className="flex justify-between text-xs font-semibold text-slate-600">
            <span>Style / Gentle Warmth</span>
            <span className="text-medical-700">{voiceSettings.style.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={voiceSettings.style}
            onChange={(e) => updateField('style', Number(e.target.value))}
            className="mt-2 w-full accent-tealcare-600"
          />
        </div>

        <div>
          <label className="flex justify-between text-xs font-semibold text-slate-600">
            <span>Narration Volume</span>
            <span className="text-medical-700">{Math.round(voiceSettings.volume * 100)}%</span>
          </label>
          <input
            type="range"
            min={0.1}
            max={1}
            step={0.05}
            value={voiceSettings.volume}
            onChange={(e) => updateField('volume', Number(e.target.value))}
            className="mt-2 w-full accent-tealcare-600"
          />
        </div>
      </div>

      {/* Sample Narration Text & Audio Playback */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-600">
          Sample Preview Narration Script
        </label>
        <textarea
          rows={2}
          value={sampleText}
          onChange={(e) => setSampleText(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs leading-relaxed"
        />
        {previewAudioUrl && (
          <audio controls src={previewAudioUrl} className="h-9 w-full max-w-lg" />
        )}
      </div>

      {(onSavePreferredGlobal || onApplyToAllTopics) && (
        <div className="flex flex-wrap items-center gap-2.5 border-t border-medical-100 pt-3">
          {onSavePreferredGlobal && (
            <button
              type="button"
              onClick={() => void onSavePreferredGlobal().then(() => setStatusMsg('Saved as default preferred narrator.'))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-medical-200 bg-white px-3.5 py-2 text-xs font-semibold text-medical-700 hover:bg-medical-50"
            >
              <Save className="h-3.5 w-3.5" /> Save Preferred Voice
            </button>
          )}
          {onApplyToAllTopics && (
            <button
              type="button"
              disabled={applyingAll}
              onClick={() => {
                setApplyingAll(true);
                void onApplyToAllTopics()
                  .then(() => setStatusMsg('Applied this voice and settings across all health topics.'))
                  .finally(() => setApplyingAll(false));
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-tealcare-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-tealcare-700 disabled:opacity-60"
            >
              <Globe className="h-3.5 w-3.5" />
              {applyingAll ? 'Applying…' : 'Apply Same Voice Across All Topics'}
            </button>
          )}
        </div>
      )}

      {showDesigner && (
        <div className="rounded-xl border border-tealcare-200 bg-white p-3.5 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-tealcare-800">
            <Sparkles className="h-3.5 w-3.5" /> Create Original Female Narrator via ElevenLabs Voice Design
          </div>
          <input
            type="text"
            value={designName}
            onChange={(e) => setDesignName(e.target.value)}
            placeholder="Custom voice name"
            className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
          />
          <textarea
            rows={2}
            value={designPrompt}
            onChange={(e) => setDesignPrompt(e.target.value)}
            placeholder="Describe desired soft female conversational tone..."
            className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
          />
          <button
            type="button"
            disabled={designing}
            onClick={() => void handleDesignCustomVoice()}
            className="rounded-xl bg-tealcare-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-tealcare-700 disabled:opacity-50"
          >
            {designing ? 'Generating Voice…' : 'Generate & Select Original Voice'}
          </button>
        </div>
      )}

      {statusMsg && <p className="text-xs font-medium text-tealcare-800">{statusMsg}</p>}
    </div>
  );
};
