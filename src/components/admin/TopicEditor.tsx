import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Copy,
  Eye,
  FileText,
  Image as ImageIcon,
  Plus,
  Save,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { STANDARD_MEDICAL_DISCLAIMER } from '../../data/categories';
import { organizeContentIntoSlides } from '../../services/aiService';
import { uploadHealthMedia } from '../../services/mediaService';
import { HumanVoiceRecorder } from './HumanVoiceRecorder';
import { SceneAnimationEditor } from './SceneAnimationEditor';
import { VoiceSettingsPanel } from './VoiceSettingsPanel';
import type {
  Category,
  HealthTopic,
  IllustrationKey,
  LearningDomain,
  ReflectionQuestion,
  Slide,
  SlideLayoutType,
  SlideTemplateId,
  SlideTransitionEffect,
} from '../../types/health';

interface TopicEditorProps {
  initialTopic: HealthTopic;
  categories: Category[];
  onSave: (topic: HealthTopic) => Promise<void>;
  onPreview: (topic: HealthTopic, slideIndex: number) => void;
  onCancel: () => void;
}

const LAYOUT_OPTIONS: { value: SlideLayoutType; label: string }[] = [
  { value: 'intro', label: 'Introduction' },
  { value: 'educational', label: 'Educational Insight' },
  { value: 'explainer', label: 'Smart Health Explainer' },
  { value: 'action', label: 'What Should You Do?' },
  { value: 'myth_fact', label: 'Myth vs Fact' },
  { value: 'did_you_know', label: 'Did You Know?' },
  { value: 'habit', label: 'Healthy Habit of the Day' },
  { value: 'knowledge_check', label: 'Interactive Knowledge Check' },
  { value: 'references', label: 'Sources & References' },
];

const TEMPLATE_OPTIONS: { value: SlideTemplateId; label: string }[] = [
  { value: 'auto', label: 'Auto Match Layout' },
  { value: 'aurora_hero', label: 'Aurora Cinema Cover' },
  { value: 'spotlight_orb', label: 'Bioluminescent Spotlight (Avatar Theme)' },
  { value: 'bento_grid', label: 'Modern Bento Mosaic' },
  { value: 'timeline_flow', label: 'Step-by-Step Timeline' },
  { value: 'comparison_duel', label: 'Myth vs Fact Comparison' },
  { value: 'checklist_cards', label: 'Action Checklist Cards' },
  { value: 'split_showcase', label: 'Classic Split Showcase' },
  { value: 'quiz_cinema', label: 'Interactive Quiz & Credits' },
];

const TRANSITION_OPTIONS: { value: SlideTransitionEffect; label: string }[] = [
  { value: 'auto', label: 'Auto Rotate Effects' },
  { value: 'zoom', label: 'Cinematic Zoom' },
  { value: 'cube', label: '3D Morph Turn' },
  { value: 'curtain', label: 'Curtain Reveal' },
  { value: 'parallax', label: 'Parallax Glide' },
  { value: 'push', label: 'Slide Push' },
  { value: 'dissolve', label: 'Soft Dissolve' },
];

const ILLUSTRATION_OPTIONS: IllustrationKey[] = [
  'sleep',
  'schedule',
  'caffeine',
  'screen',
  'relaxation',
  'environment',
  'vitality',
  'heart',
  'liver',
  'nutrition',
  'mental',
  'fitness',
  'lifestyle',
  'women',
  'preventive',
  'workplace',
];

export const TopicEditor: React.FC<TopicEditorProps> = ({
  initialTopic,
  categories,
  onSave,
  onPreview,
  onCancel,
}) => {
  const [topic, setTopic] = useState<HealthTopic>(initialTopic);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [rawContentInput, setRawContentInput] = useState('');
  const [organizing, setOrganizing] = useState(false);
  const [organizeNotice, setOrganizeNotice] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const slides = [...topic.slides].sort((a, b) => a.order - b.order);
  const activeSlide = slides[activeSlideIdx] || slides[0];

  const updateSlideAt = (index: number, patch: Partial<Slide>) => {
    const nextSlides = slides.map((s, idx) => (idx === index ? { ...s, ...patch } : s));
    setTopic((prev) => ({ ...prev, slides: nextSlides }));
  };

  const addSlide = () => {
    const newSlide: Slide = {
      id: `slide-${Date.now()}`,
      order: slides.length + 1,
      layoutType: 'educational',
      title: 'New Health Education Slide',
      subtitle: 'Key clinical takeaway',
      summary: 'Summarize the core concept in one clear, readable sentence.',
      keyPoints: ['Keep bullet points concise for TV screens.'],
      practicalTip: 'Share a practical daily action viewers can try.',
      illustrationKey: 'lifestyle',
      narrationScript: 'Explain this health point clearly in warm, everyday language.',
      durationFallbackSec: 18,
    };
    const next = [...slides, newSlide];
    setTopic((prev) => ({ ...prev, slides: next }));
    setActiveSlideIdx(next.length - 1);
  };

  const duplicateSlide = (index: number) => {
    const source = slides[index];
    if (!source) return;
    const copy: Slide = {
      ...source,
      id: `slide-${Date.now()}`,
      title: `${source.title} (Copy)`,
    };
    const next = [...slides.slice(0, index + 1), copy, ...slides.slice(index + 1)].map((s, i) => ({
      ...s,
      order: i + 1,
    }));
    setTopic((prev) => ({ ...prev, slides: next }));
    setActiveSlideIdx(index + 1);
  };

  const moveSlide = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= slides.length) return;
    const next = [...slides];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    const reindexed = next.map((s, i) => ({ ...s, order: i + 1 }));
    setTopic((prev) => ({ ...prev, slides: reindexed }));
    setActiveSlideIdx(target);
  };

  const removeSlide = (index: number) => {
    if (slides.length <= 1) return;
    const next = slides
      .filter((_, i) => i !== index)
      .map((s, i) => ({ ...s, order: i + 1 }));
    setTopic((prev) => ({ ...prev, slides: next }));
    setActiveSlideIdx(Math.max(0, index - 1));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const attachment = await uploadHealthMedia(file, topic.id);
      setTopic((prev) => ({
        ...prev,
        attachments: [...(prev.attachments || []), attachment],
      }));
      if (attachment.type === 'image' && activeSlide) {
        updateSlideAt(activeSlideIdx, { imageUrl: attachment.url });
      } else if (attachment.type === 'video' && activeSlide) {
        updateSlideAt(activeSlideIdx, {
          storyScene: {
            ...(activeSlide.storyScene || {
              preset: 'generic_wellness',
              animationStyle: 'video_loop',
              sceneTitle: activeSlide.title,
              sceneDescription: activeSlide.summary,
              characters: [],
              environment: 'Uploaded video scene',
            }),
            animationStyle: 'video_loop',
            videoUrl: attachment.url,
          },
        });
      } else if (attachment.type === 'lottie' && activeSlide) {
        updateSlideAt(activeSlideIdx, {
          storyScene: {
            ...(activeSlide.storyScene || {
              preset: 'generic_wellness',
              animationStyle: 'lottie_motion',
              sceneTitle: activeSlide.title,
              sceneDescription: activeSlide.summary,
              characters: [],
              environment: 'Lottie motion graphic',
            }),
            animationStyle: 'lottie_motion',
            lottieUrl: attachment.url,
          },
        });
      } else if (attachment.type === 'audio' && activeSlide) {
        updateSlideAt(activeSlideIdx, {
          humanAudioUrl: attachment.url,
          humanAudioLabel: attachment.name,
        });
      } else if (attachment.extractedText) {
        setRawContentInput((prev) =>
          prev ? `${prev}\n\n${attachment.extractedText}` : attachment.extractedText || ''
        );
      }
    } catch (err) {
      setOrganizeNotice((err as Error).message || 'Upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleOrganizeContent = async () => {
    if (!rawContentInput.trim()) return;
    setOrganizing(true);
    setOrganizeNotice(null);
    try {
      const catName =
        categories.find((c) => c.id === topic.categoryId)?.name || 'Health Education';
      const result = await organizeContentIntoSlides({
        title: topic.title,
        rawContent: rawContentInput,
        categoryName: catName,
      });
      setTopic((prev) => ({ ...prev, slides: result.slides }));
      setActiveSlideIdx(0);
      setOrganizeNotice(
        result.notice ||
          'Slides organized with Gemini AI. Please review every slide for medical accuracy before publishing.'
      );
    } finally {
      setOrganizing(false);
    }
  };

  const handleSaveSubmit = async (publishStatus?: 'published' | 'draft') => {
    setSaving(true);
    try {
      const slug =
        topic.slug ||
        topic.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
      await onSave({
        ...topic,
        slug,
        status: publishStatus || topic.status,
        disclaimer: topic.disclaimer || STANDARD_MEDICAL_DISCLAIMER,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-medical-700">
            Presentation Builder
          </span>
          <h2 className="font-display text-xl font-bold text-slate-900">
            {topic.title || 'Untitled Health Topic'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <X className="h-4 w-4" /> Cancel
          </button>
          <button
            type="button"
            onClick={() => onPreview(topic, 0)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-medical-200 bg-medical-50 px-4 py-2 text-sm font-semibold text-medical-700 hover:bg-medical-100"
          >
            <Eye className="h-4 w-4" /> Preview Full Presentation
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSaveSubmit('draft')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <Save className="h-4 w-4" /> Save Draft
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSaveSubmit('published')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-medical-600 to-tealcare-600 px-5 py-2 text-sm font-semibold text-white shadow-card hover:brightness-105"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving…' : 'Save & Publish'}
          </button>
        </div>
      </div>

      {/* Topic Metadata & Narration Voice Settings */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h3 className="font-display text-base font-bold text-slate-900">
            Topic Details & Voice Configuration
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-600">Presentation Title</label>
              <input
                type="text"
                value={topic.title}
                onChange={(e) => setTopic({ ...topic, title: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-semibold"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-600">Subtitle / Overview</label>
              <input
                type="text"
                value={topic.subtitle}
                onChange={(e) => setTopic({ ...topic, subtitle: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600">Learning Domain</label>
              <select
                value={topic.domain || 'health'}
                onChange={(e) => {
                  const nextDomain = e.target.value as LearningDomain;
                  const firstMatchingCat = categories.find((c) => c.domain === nextDomain);
                  setTopic({
                    ...topic,
                    domain: nextDomain,
                    categoryId: firstMatchingCat ? firstMatchingCat.id : topic.categoryId,
                  });
                }}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                <option value="health">Health & Wellness</option>
                <option value="study">Study & Productivity</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600">Category</label>
              <select
                value={topic.categoryId}
                onChange={(e) => setTopic({ ...topic, categoryId: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                {categories
                  .filter((c) => !topic.domain || c.domain === topic.domain)
                  .map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
              </select>
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center gap-4 rounded-2xl border border-amber-200/70 bg-amber-50/40 p-3">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(topic.flaggedForReview)}
                  onChange={(e) =>
                    setTopic({ ...topic, flaggedForReview: e.target.checked })
                  }
                  className="rounded text-amber-600"
                />
                Flag for Clinical / Accuracy Review
              </label>
              <input
                type="text"
                placeholder="Editorial review notes (optional)"
                value={topic.reviewNotes || ''}
                onChange={(e) => setTopic({ ...topic, reviewNotes: e.target.value })}
                className="flex-1 min-w-[200px] rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600">
                Post-Narration Transition Delay (seconds)
              </label>
              <input
                type="number"
                min={0}
                max={15}
                value={topic.transitionDelaySec}
                onChange={(e) =>
                  setTopic({ ...topic, transitionDelaySec: Math.max(0, Number(e.target.value)) })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600">Clinical Reviewer</label>
              <input
                type="text"
                value={topic.reviewedBy || ''}
                onChange={(e) => setTopic({ ...topic, reviewedBy: e.target.value })}
                placeholder="e.g. Dr. A. Patel / Clinical Education Team"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>

            <div className="flex items-end gap-4 pb-1">
              <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={topic.featured}
                  onChange={(e) => setTopic({ ...topic, featured: e.target.checked })}
                  className="h-4 w-4 rounded border-slate-300 text-medical-600"
                />
                Feature on Homepage
              </label>
            </div>

            <div className="sm:col-span-2">
              <VoiceSettingsPanel
                voiceId={topic.voiceId}
                speed={topic.narrationSpeed}
                voiceSettings={topic.voiceSettings}
                onChangeVoiceId={(id) => setTopic({ ...topic, voiceId: id })}
                onChangeSpeed={(spd) => setTopic({ ...topic, narrationSpeed: spd })}
                onChangeVoiceSettings={(vs) => setTopic({ ...topic, voiceSettings: vs })}
              />
            </div>
          </div>
        </div>

        {/* Media Upload & Smart Content Organizer */}
        <div className="lg:col-span-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-slate-900">
              Documents & Smart Organizer
            </h3>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-tealcare-50 px-3 py-1.5 text-xs font-semibold text-tealcare-700 hover:bg-tealcare-100">
              <Upload className="h-3.5 w-3.5" />
              {uploading ? 'Uploading…' : 'Upload File'}
              <input
                type="file"
                accept="image/*,audio/*,video/mp4,video/webm,.json,.txt,.md,.csv,.pdf"
                onChange={(e) => void handleFileUpload(e)}
                className="hidden"
              />
            </label>
          </div>

          <p className="text-xs text-slate-500">
            Upload images (automatically attached to the active slide) or paste health article text
            below to structure it into TV-ready slides.
          </p>

          <textarea
            rows={5}
            value={rawContentInput}
            onChange={(e) => setRawContentInput(e.target.value)}
            placeholder="Paste educational health content here (paragraphs separated by blank lines)..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-xs leading-relaxed focus:border-medical-500 focus:bg-white focus:outline-none"
          />

          <button
            type="button"
            disabled={organizing || !rawContentInput.trim()}
            onClick={() => void handleOrganizeContent()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4 text-tealcare-400" />
            {organizing ? 'Structuring Slides…' : 'Auto-Organize Into Slides'}
          </button>

          {organizeNotice && (
            <div className="rounded-xl border border-medical-200 bg-medical-50 p-3 text-[11px] leading-relaxed text-medical-900">
              {organizeNotice}
            </div>
          )}

          {topic.attachments && topic.attachments.length > 0 && (
            <div className="space-y-1.5 border-t border-slate-100 pt-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Uploaded Assets ({topic.attachments.length})
              </div>
              {topic.attachments.map((att) => (
                <div
                  key={att.id}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-2.5 py-1.5 text-xs"
                >
                  <span className="inline-flex items-center gap-1.5 truncate text-slate-700">
                    {att.type === 'image' ? (
                      <ImageIcon className="h-3.5 w-3.5 text-medical-600" />
                    ) : (
                      <FileText className="h-3.5 w-3.5 text-tealcare-600" />
                    )}
                    <span className="truncate">{att.name}</span>
                  </span>
                  {att.type === 'image' && activeSlide && (
                    <button
                      type="button"
                      onClick={() => updateSlideAt(activeSlideIdx, { imageUrl: att.url })}
                      className="shrink-0 text-[11px] font-semibold text-medical-600 hover:underline"
                    >
                      Use on slide
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Slide Sequence Builder + Active Slide Editor */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Slide Outline */}
        <div className="lg:col-span-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-display text-base font-bold text-slate-900">
              Slides ({slides.length})
            </h3>
            <button
              type="button"
              onClick={addSlide}
              className="inline-flex items-center gap-1 rounded-xl bg-medical-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-medical-700"
            >
              <Plus className="h-3.5 w-3.5" /> Add Slide
            </button>
          </div>

          <div className="mt-3 space-y-2 max-h-[540px] overflow-y-auto pr-1">
            {slides.map((slide, idx) => {
              const active = idx === activeSlideIdx;
              return (
                <div
                  key={slide.id}
                  onClick={() => setActiveSlideIdx(idx)}
                  className={`cursor-pointer rounded-2xl border p-3 transition ${
                    active
                      ? 'border-medical-500 bg-medical-50/70 shadow-sm'
                      : 'border-slate-200 hover:border-medical-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-tealcare-700">
                        Slide {idx + 1} • {slide.layoutType.replace('_', ' ')}
                      </div>
                      <div className="mt-0.5 truncate text-sm font-bold text-slate-900">
                        {slide.title}
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => moveSlide(idx, -1)}
                        disabled={idx === 0}
                        className="rounded p-1 text-slate-400 hover:bg-white hover:text-slate-700 disabled:opacity-30"
                        title="Move Up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSlide(idx, 1)}
                        disabled={idx === slides.length - 1}
                        className="rounded p-1 text-slate-400 hover:bg-white hover:text-slate-700 disabled:opacity-30"
                        title="Move Down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => duplicateSlide(idx)}
                        className="rounded p-1 text-slate-400 hover:bg-white hover:text-medical-600"
                        title="Duplicate Slide"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeSlide(idx)}
                        disabled={slides.length <= 1}
                        className="rounded p-1 text-slate-400 hover:bg-white hover:text-rose-600 disabled:opacity-30"
                        title="Delete Slide"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Slide Form */}
        {activeSlide && (
          <div className="lg:col-span-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <h3 className="font-display text-base font-bold text-slate-900">
                Editing Slide {activeSlideIdx + 1}
              </h3>
              <span className="text-xs text-slate-500">
                Changes reflect immediately in Preview
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-slate-600">Slide Layout Type</label>
                <select
                  value={activeSlide.layoutType}
                  onChange={(e) =>
                    updateSlideAt(activeSlideIdx, {
                      layoutType: e.target.value as SlideLayoutType,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {LAYOUT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600">
                  Fallback Slide Duration (seconds)
                </label>
                <input
                  type="number"
                  min={5}
                  max={120}
                  value={activeSlide.durationFallbackSec}
                  onChange={(e) =>
                    updateSlideAt(activeSlideIdx, {
                      durationFallbackSec: Math.max(5, Number(e.target.value)),
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600">
                  PPT Visual Slide Template
                </label>
                <select
                  value={activeSlide.templateId || 'auto'}
                  onChange={(e) =>
                    updateSlideAt(activeSlideIdx, {
                      templateId: e.target.value as SlideTemplateId,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {TEMPLATE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600">
                  Slide Transition Effect
                </label>
                <select
                  value={activeSlide.transitionEffect || 'auto'}
                  onChange={(e) =>
                    updateSlideAt(activeSlideIdx, {
                      transitionEffect: e.target.value as SlideTransitionEffect,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {TRANSITION_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600">Slide Title</label>
                <input
                  type="text"
                  value={activeSlide.title}
                  onChange={(e) => updateSlideAt(activeSlideIdx, { title: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-semibold"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600">Subtitle</label>
                <input
                  type="text"
                  value={activeSlide.subtitle || ''}
                  onChange={(e) => updateSlideAt(activeSlideIdx, { subtitle: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-slate-600">
                  Short Summary (1–2 sentences for distance reading)
                </label>
                <textarea
                  rows={2}
                  value={activeSlide.summary}
                  onChange={(e) => updateSlideAt(activeSlideIdx, { summary: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-600">
                    Important Bullet Points (max 4 recommended)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      updateSlideAt(activeSlideIdx, {
                        keyPoints: [...activeSlide.keyPoints, 'New concise recommendation'],
                      })
                    }
                    className="text-xs font-semibold text-medical-600 hover:underline"
                  >
                    + Add Point
                  </button>
                </div>
                <div className="mt-1.5 space-y-2">
                  {activeSlide.keyPoints.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={pt}
                        onChange={(e) => {
                          const next = activeSlide.keyPoints.map((item, i) =>
                            i === pIdx ? e.target.value : item
                          );
                          updateSlideAt(activeSlideIdx, { keyPoints: next });
                        }}
                        className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = activeSlide.keyPoints.filter((_, i) => i !== pIdx);
                          updateSlideAt(activeSlideIdx, { keyPoints: next });
                        }}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600">
                  Medical Vector Illustration
                </label>
                <select
                  value={activeSlide.illustrationKey || 'lifestyle'}
                  onChange={(e) =>
                    updateSlideAt(activeSlideIdx, {
                      illustrationKey: e.target.value as IllustrationKey,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {ILLUSTRATION_OPTIONS.map((key) => (
                    <option key={key} value={key}>
                      {key}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600">
                  Custom Image URL (overrides vector illustration)
                </label>
                <input
                  type="url"
                  value={activeSlide.imageUrl || ''}
                  onChange={(e) => updateSlideAt(activeSlideIdx, { imageUrl: e.target.value })}
                  placeholder="https://... or upload on right"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-slate-600">
                  Practical Recommendation Callout
                </label>
                <input
                  type="text"
                  value={activeSlide.practicalTip || ''}
                  onChange={(e) => updateSlideAt(activeSlideIdx, { practicalTip: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>

              {/* Cinematic Story Scene & Animation Cue Editor */}
              <SceneAnimationEditor
                scene={activeSlide.storyScene}
                attachments={topic.attachments}
                onChangeScene={(nextScene) => updateSlideAt(activeSlideIdx, { storyScene: nextScene })}
                onPreviewScene={() => onPreview(topic, activeSlideIdx)}
              />

              {/* Specialized Feature Module Editors */}
              {activeSlide.layoutType === 'explainer' && (
                <div className="sm:col-span-2 grid gap-3 rounded-2xl border border-medical-100 bg-medical-50/50 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-medical-700">
                    Smart Health Explainer Fields
                  </div>
                  <input
                    type="text"
                    placeholder="Medical Term"
                    value={activeSlide.explainer?.complexTerm || ''}
                    onChange={(e) =>
                      updateSlideAt(activeSlideIdx, {
                        explainer: {
                          complexTerm: e.target.value,
                          simpleMeaning: activeSlide.explainer?.simpleMeaning || '',
                          howItWorks: activeSlide.explainer?.howItWorks || '',
                        },
                      })
                    }
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Plain-language meaning"
                    value={activeSlide.explainer?.simpleMeaning || ''}
                    onChange={(e) =>
                      updateSlideAt(activeSlideIdx, {
                        explainer: {
                          complexTerm: activeSlide.explainer?.complexTerm || '',
                          simpleMeaning: e.target.value,
                          howItWorks: activeSlide.explainer?.howItWorks || '',
                        },
                      })
                    }
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="How it works in everyday terms"
                    value={activeSlide.explainer?.howItWorks || ''}
                    onChange={(e) =>
                      updateSlideAt(activeSlideIdx, {
                        explainer: {
                          complexTerm: activeSlide.explainer?.complexTerm || '',
                          simpleMeaning: activeSlide.explainer?.simpleMeaning || '',
                          howItWorks: e.target.value,
                        },
                      })
                    }
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                </div>
              )}

              {activeSlide.layoutType === 'myth_fact' && (
                <div className="sm:col-span-2 grid gap-3 rounded-2xl border border-tealcare-100 bg-tealcare-50/50 p-4 sm:grid-cols-2">
                  <div className="sm:col-span-2 text-xs font-bold uppercase tracking-wider text-tealcare-700">
                    Myth vs Fact Comparison
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Common Myth"
                    value={activeSlide.mythFact?.myth || ''}
                    onChange={(e) =>
                      updateSlideAt(activeSlideIdx, {
                        mythFact: {
                          myth: e.target.value,
                          fact: activeSlide.mythFact?.fact || '',
                        },
                      })
                    }
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Medically Accurate Fact"
                    value={activeSlide.mythFact?.fact || ''}
                    onChange={(e) =>
                      updateSlideAt(activeSlideIdx, {
                        mythFact: {
                          myth: activeSlide.mythFact?.myth || '',
                          fact: e.target.value,
                        },
                      })
                    }
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                </div>
              )}

              {activeSlide.layoutType === 'did_you_know' && (
                <div className="sm:col-span-2 grid gap-3 rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-700">
                    Did You Know? Module
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Verified health fact"
                    value={activeSlide.didYouKnow?.fact || ''}
                    onChange={(e) =>
                      updateSlideAt(activeSlideIdx, {
                        didYouKnow: {
                          fact: e.target.value,
                          source: activeSlide.didYouKnow?.source || '',
                        },
                      })
                    }
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Source (e.g. WHO / CDC / NIH)"
                    value={activeSlide.didYouKnow?.source || ''}
                    onChange={(e) =>
                      updateSlideAt(activeSlideIdx, {
                        didYouKnow: {
                          fact: activeSlide.didYouKnow?.fact || '',
                          source: e.target.value,
                        },
                      })
                    }
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                </div>
              )}

              {activeSlide.layoutType === 'habit' && (
                <div className="sm:col-span-2 grid gap-3 rounded-2xl border border-vital-100 bg-vital-50/50 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-vital-600">
                    Healthy Habit of the Day
                  </div>
                  <input
                    type="text"
                    placeholder="Habit Title"
                    value={activeSlide.habitOfDay?.title || ''}
                    onChange={(e) =>
                      updateSlideAt(activeSlideIdx, {
                        habitOfDay: {
                          title: e.target.value,
                          step: activeSlide.habitOfDay?.step || '',
                          benefit: activeSlide.habitOfDay?.benefit || '',
                        },
                      })
                    }
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Simple Action Step"
                    value={activeSlide.habitOfDay?.step || ''}
                    onChange={(e) =>
                      updateSlideAt(activeSlideIdx, {
                        habitOfDay: {
                          title: activeSlide.habitOfDay?.title || '',
                          step: e.target.value,
                          benefit: activeSlide.habitOfDay?.benefit || '',
                        },
                      })
                    }
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Health Benefit"
                    value={activeSlide.habitOfDay?.benefit || ''}
                    onChange={(e) =>
                      updateSlideAt(activeSlideIdx, {
                        habitOfDay: {
                          title: activeSlide.habitOfDay?.title || '',
                          step: activeSlide.habitOfDay?.step || '',
                          benefit: e.target.value,
                        },
                      })
                    }
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                </div>
              )}

              {activeSlide.layoutType === 'knowledge_check' && (
                <div className="sm:col-span-2 grid gap-3 rounded-2xl border border-medical-200 bg-medical-50/40 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-medical-700">
                    Interactive Knowledge Check
                  </div>
                  <input
                    type="text"
                    placeholder="Quiz Question"
                    value={activeSlide.knowledgeCheck?.question || ''}
                    onChange={(e) =>
                      updateSlideAt(activeSlideIdx, {
                        knowledgeCheck: {
                          question: e.target.value,
                          options: activeSlide.knowledgeCheck?.options || ['Option A', 'Option B'],
                          correctIndex: activeSlide.knowledgeCheck?.correctIndex ?? 0,
                          explanation: activeSlide.knowledgeCheck?.explanation || '',
                        },
                      })
                    }
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Options separated by | (e.g. Option A | Option B | Option C)"
                    value={(activeSlide.knowledgeCheck?.options || []).join(' | ')}
                    onChange={(e) =>
                      updateSlideAt(activeSlideIdx, {
                        knowledgeCheck: {
                          question: activeSlide.knowledgeCheck?.question || '',
                          options: e.target.value.split('|').map((s) => s.trim()),
                          correctIndex: activeSlide.knowledgeCheck?.correctIndex ?? 0,
                          explanation: activeSlide.knowledgeCheck?.explanation || '',
                        },
                      })
                    }
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  />
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      type="number"
                      min={0}
                      placeholder="Correct Option Index (0-based)"
                      value={activeSlide.knowledgeCheck?.correctIndex ?? 0}
                      onChange={(e) =>
                        updateSlideAt(activeSlideIdx, {
                          knowledgeCheck: {
                            question: activeSlide.knowledgeCheck?.question || '',
                            options: activeSlide.knowledgeCheck?.options || [],
                            correctIndex: Math.max(0, Number(e.target.value)),
                            explanation: activeSlide.knowledgeCheck?.explanation || '',
                          },
                        })
                      }
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Explanation shown when revealed"
                      value={activeSlide.knowledgeCheck?.explanation || ''}
                      onChange={(e) =>
                        updateSlideAt(activeSlideIdx, {
                          knowledgeCheck: {
                            question: activeSlide.knowledgeCheck?.question || '',
                            options: activeSlide.knowledgeCheck?.options || [],
                            correctIndex: activeSlide.knowledgeCheck?.correctIndex ?? 0,
                            explanation: e.target.value,
                          },
                        })
                      }
                      className="sm:col-span-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              )}

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-slate-600">
                  Narration Script (sentences highlight live during playback)
                </label>
                <textarea
                  rows={4}
                  value={activeSlide.narrationScript}
                  onChange={(e) =>
                    updateSlideAt(activeSlideIdx, { narrationScript: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/40 p-3 text-sm leading-relaxed focus:border-medical-500 focus:bg-white focus:outline-none"
                />
              </div>

              <HumanVoiceRecorder
                topicId={topic.id}
                humanAudioUrl={activeSlide.humanAudioUrl}
                humanAudioLabel={activeSlide.humanAudioLabel}
                attachments={topic.attachments}
                onAssignHumanAudio={(url, label) =>
                  updateSlideAt(activeSlideIdx, {
                    humanAudioUrl: url,
                    humanAudioLabel: label,
                  })
                }
                onAttachmentAdded={(att) =>
                  setTopic((prev) => ({
                    ...prev,
                    attachments: [...(prev.attachments || []), att],
                  }))
                }
              />
            </div>
          </div>
        )}
      </div>

      {/* Credible Sources & References Section */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-medical-600" />
            <h3 className="font-display text-base font-bold text-slate-900">
              Credible Medical References & Sources
            </h3>
          </div>
          <button
            type="button"
            onClick={() =>
              setTopic((prev) => ({
                ...prev,
                references: [
                  ...prev.references,
                  { title: 'Clinical Guideline', organization: 'WHO / CDC / NHS', year: '2024' },
                ],
              }))
            }
            className="text-xs font-semibold text-medical-600 hover:underline"
          >
            + Add Reference
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {topic.references.map((ref, idx) => (
            <div key={idx} className="grid gap-2 sm:grid-cols-12 items-center">
              <input
                type="text"
                placeholder="Organization (e.g. CDC)"
                value={ref.organization}
                onChange={(e) => {
                  const next = topic.references.map((r, i) =>
                    i === idx ? { ...r, organization: e.target.value } : r
                  );
                  setTopic({ ...topic, references: next });
                }}
                className="sm:col-span-4 rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Document Title"
                value={ref.title}
                onChange={(e) => {
                  const next = topic.references.map((r, i) =>
                    i === idx ? { ...r, title: e.target.value } : r
                  );
                  setTopic({ ...topic, references: next });
                }}
                className="sm:col-span-5 rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Year"
                value={ref.year || ''}
                onChange={(e) => {
                  const next = topic.references.map((r, i) =>
                    i === idx ? { ...r, year: e.target.value } : r
                  );
                  setTopic({ ...topic, references: next });
                }}
                className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  const next = topic.references.filter((_, i) => i !== idx);
                  setTopic({ ...topic, references: next });
                }}
                className="sm:col-span-1 flex justify-center rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Follow-up Interactive Reflection Questions */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Post-Presentation Reflection Questions
            </h3>
            <p className="text-xs text-slate-500">
              Learners complete these thoughtful prompts right after viewing this presentation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const nextQ: ReflectionQuestion = {
                id: `${topic.id}-rq-${Date.now()}`,
                prompt: 'What is one realistic takeaway you want to apply next?',
                type: 'text',
              };
              setTopic((prev) => ({
                ...prev,
                reflectionQuestions: [...(prev.reflectionQuestions || []), nextQ],
              }));
            }}
            className="text-xs font-semibold text-medical-600 hover:underline"
          >
            + Add Reflection Question
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {(topic.reflectionQuestions || []).length === 0 ? (
            <p className="text-xs text-slate-500">
              No custom questions added—default curated reflection prompts for this domain will be used automatically.
            </p>
          ) : (
            (topic.reflectionQuestions || []).map((rq, idx) => (
              <div
                key={rq.id}
                className="grid gap-2 sm:grid-cols-12 items-start rounded-2xl border border-slate-100 bg-slate-50 p-3"
              >
                <input
                  type="text"
                  value={rq.prompt}
                  onChange={(e) => {
                    const next = (topic.reflectionQuestions || []).map((q, i) =>
                      i === idx ? { ...q, prompt: e.target.value } : q
                    );
                    setTopic({ ...topic, reflectionQuestions: next });
                  }}
                  placeholder="Reflection question prompt"
                  className="sm:col-span-6 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <select
                  value={rq.type}
                  onChange={(e) => {
                    const type = e.target.value as 'choice' | 'text';
                    const next = (topic.reflectionQuestions || []).map((q, i) =>
                      i === idx
                        ? {
                            ...q,
                            type,
                            options:
                              type === 'choice' && (!q.options || q.options.length === 0)
                                ? ['Option A', 'Option B']
                                : q.options,
                          }
                        : q
                    );
                    setTopic({ ...topic, reflectionQuestions: next });
                  }}
                  className="sm:col-span-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs"
                >
                  <option value="choice">Choice</option>
                  <option value="text">Open Text</option>
                </select>
                {rq.type === 'choice' ? (
                  <input
                    type="text"
                    placeholder="Choices separated by |"
                    value={(rq.options || []).join(' | ')}
                    onChange={(e) => {
                      const next = (topic.reflectionQuestions || []).map((q, i) =>
                        i === idx
                          ? {
                              ...q,
                              options: e.target.value
                                .split('|')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            }
                          : q
                      );
                      setTopic({ ...topic, reflectionQuestions: next });
                    }}
                    className="sm:col-span-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                  />
                ) : (
                  <span className="sm:col-span-3 py-2 text-[11px] text-slate-400">
                    Open learner response
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    const next = (topic.reflectionQuestions || []).filter((_, i) => i !== idx);
                    setTopic({ ...topic, reflectionQuestions: next });
                  }}
                  className="sm:col-span-1 flex justify-center rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
