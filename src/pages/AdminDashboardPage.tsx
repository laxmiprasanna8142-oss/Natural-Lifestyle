import React, { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Edit3,
  Eye,
  FolderKanban,
  LogOut,
  MonitorPlay,
  Plus,
  Search,
  Settings2,
  Trash2,
  Volume2,
} from 'lucide-react';
import { BrandLogo } from '../components/brand/BrandLogo';
import { CategoryManagerModal } from '../components/admin/CategoryManagerModal';
import { AdminEducationHubPanels } from '../components/admin/AdminEducationHubPanels';
import { SlidePreviewModal } from '../components/admin/SlidePreviewModal';
import { TopicEditor } from '../components/admin/TopicEditor';
import { VoiceSettingsPanel } from '../components/admin/VoiceSettingsPanel';
import { useHealthData } from '../context/HealthDataContext';
import {
  CURATED_VOICES,
  DEFAULT_VOICE_SETTINGS,
  STANDARD_MEDICAL_DISCLAIMER,
} from '../data/categories';
import type { HealthTopic, VoiceSettings } from '../types/health';

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    adminUser,
    authLoading,
    logoutAdmin,
    categories,
    topics,
    settings,
    backendMode,
    upsertTopic,
    removeTopic,
    upsertCategory,
    removeCategory,
    updateSettings,
  } = useHealthData();

  const [editingTopic, setEditingTopic] = useState<HealthTopic | null>(null);
  const [previewState, setPreviewState] = useState<{ topic: HealthTopic; slideIdx: number } | null>(
    null
  );
  const [showCategoriesModal, setShowCategoriesModal] = useState(false);
  const [showVoiceStudio, setShowVoiceStudio] = useState(false);
  const [globalVoiceId, setGlobalVoiceId] = useState(
    settings.defaultVoiceId || CURATED_VOICES[0].id
  );
  const [globalSpeed, setGlobalSpeed] = useState(settings.defaultSpeed || 0.94);
  const [globalVoiceSettings, setGlobalVoiceSettings] = useState<VoiceSettings>(
    settings.defaultVoiceSettings || DEFAULT_VOICE_SETTINGS
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );

  const filteredTopics = useMemo(() => {
    return topics.filter((t) => {
      const matchesCat = filterCategory === 'all' || t.categoryId === filterCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQ =
        !q || t.title.toLowerCase().includes(q) || t.subtitle.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [topics, filterCategory, searchQuery]);

  if (!authLoading && !adminUser) {
    return <Navigate to="/admin/login" replace />;
  }

  const createBlankTopic = (): HealthTopic => {
    const now = new Date().toISOString();
    return {
      id: `topic-${Date.now().toString(36)}`,
      title: 'New Health Education Presentation',
      slug: '',
      subtitle: 'Clear, evidence-informed guidance for daily wellbeing.',
      categoryId: categories[0]?.id || 'sleep-health',
      status: 'draft',
      featured: false,
      order: topics.length + 1,
      voiceId: settings.defaultVoiceId || CURATED_VOICES[0].id,
      narrationSpeed: settings.defaultSpeed || 1.0,
      transitionDelaySec: settings.defaultTransitionDelaySec || 2,
      disclaimer: STANDARD_MEDICAL_DISCLAIMER,
      reviewedBy: adminUser?.email || 'Clinical Editorial Team',
      createdAt: now,
      updatedAt: now,
      references: [
        {
          title: 'General Health Awareness Guidelines',
          organization: 'World Health Organization (WHO)',
          year: '2024',
        },
      ],
      slides: [
        {
          id: `slide-${Date.now()}-1`,
          order: 1,
          layoutType: 'intro',
          title: 'Introduction & Overview',
          subtitle: 'Key health takeaways',
          summary: 'Provide a concise overview of why this health topic matters in daily life.',
          keyPoints: [
            'Keep each bullet short and scannable on large TV screens.',
            'Preserve medical accuracy without diagnosing viewers.',
          ],
          practicalTip: 'Consult a qualified clinician for personalized medical recommendations.',
          illustrationKey: 'lifestyle',
          narrationScript:
            'Welcome to Natural Lifestyle. Today we explore practical, everyday habits that support lifelong wellbeing.',
          durationFallbackSec: 16,
        },
      ],
    };
  };

  const handleTogglePublish = async (topic: HealthTopic) => {
    await upsertTopic({
      ...topic,
      status: topic.status === 'published' ? 'draft' : 'published',
    });
  };

  const handleDelete = async (topic: HealthTopic) => {
    const confirmed = window.confirm(`Delete "${topic.title}"? This action cannot be undone.`);
    if (!confirmed) return;
    await removeTopic(topic.id);
  };

  return (
    <div className="min-h-screen healthcare-mesh flex flex-col">
      {/* Admin Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 glass-panel">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link to="/">
              <BrandLogo size="sm" subtitle="Admin CMS" />
            </Link>
            <span className="hidden rounded-full border border-medical-200 bg-medical-50 px-3 py-1 text-xs font-semibold text-medical-700 sm:inline-block">
              {backendMode === 'firebase' ? 'Firestore + Storage Live' : 'Local Persistence Mode'}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setEditingTopic(null);
                setShowVoiceStudio((v) => !v);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                showVoiceStudio
                  ? 'border-medical-600 bg-medical-600 text-white'
                  : 'border-medical-200 bg-medical-50 text-medical-700 hover:bg-medical-100'
              }`}
            >
              <Volume2 className="h-4 w-4" />
              Voice Studio
            </button>
            <button
              type="button"
              onClick={() => navigate('/display')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-tealcare-200 bg-tealcare-50 px-3.5 py-2 text-xs font-semibold text-tealcare-800 hover:bg-tealcare-100"
            >
              <MonitorPlay className="h-4 w-4" />
              Open TV Mode
            </button>
            <button
              type="button"
              onClick={() => void logoutAdmin()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {editingTopic ? (
          <TopicEditor
            initialTopic={editingTopic}
            categories={categories}
            onSave={async (saved) => {
              await upsertTopic(saved);
              setEditingTopic(null);
            }}
            onPreview={(draft, slideIdx) => setPreviewState({ topic: draft, slideIdx })}
            onCancel={() => setEditingTopic(null)}
          />
        ) : (
          <div className="space-y-6">
            {showVoiceStudio && (
              <div className="rounded-3xl border border-medical-200 bg-white p-6 shadow-card space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      Signature Narrator Voice Studio
                    </h2>
                    <p className="text-xs text-slate-500">
                      Preview female voices, design custom narrators, save your preferred voice, and
                      apply it across all presentations.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowVoiceStudio(false)}
                    className="rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100"
                  >
                    Hide Studio
                  </button>
                </div>

                <VoiceSettingsPanel
                  voiceId={globalVoiceId}
                  speed={globalSpeed}
                  voiceSettings={globalVoiceSettings}
                  onChangeVoiceId={setGlobalVoiceId}
                  onChangeSpeed={setGlobalSpeed}
                  onChangeVoiceSettings={setGlobalVoiceSettings}
                  onSavePreferredGlobal={async () => {
                    await updateSettings({
                      ...settings,
                      defaultVoiceId: globalVoiceId,
                      defaultSpeed: globalSpeed,
                      defaultVoiceSettings: globalVoiceSettings,
                    });
                  }}
                  onApplyToAllTopics={async () => {
                    await updateSettings({
                      ...settings,
                      defaultVoiceId: globalVoiceId,
                      defaultSpeed: globalSpeed,
                      defaultVoiceSettings: globalVoiceSettings,
                    });
                    for (const t of topics) {
                      await upsertTopic({
                        ...t,
                        voiceId: globalVoiceId,
                        narrationSpeed: globalSpeed,
                        voiceSettings: globalVoiceSettings,
                      });
                    }
                  }}
                />
              </div>
            )}

            {/* Summary Metrics & Quick Actions */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Total Presentations
                </div>
                <div className="mt-2 font-display text-3xl font-bold text-slate-900">
                  {topics.length}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Published on TV
                </div>
                <div className="mt-2 font-display text-3xl font-bold text-vital-600">
                  {topics.filter((t) => t.status === 'published').length}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Health Categories
                </div>
                <div className="mt-2 font-display text-3xl font-bold text-medical-700">
                  {categories.length}
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-2xl border border-medical-200 bg-gradient-to-br from-medical-600 to-tealcare-600 p-5 text-white shadow-card">
                <div className="text-xs font-semibold uppercase tracking-wider text-medical-100">
                  Create Content
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingTopic(createBlankTopic())}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-bold text-medical-700 shadow-sm hover:bg-medical-50"
                  >
                    <Plus className="h-4 w-4" /> New Topic
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCategoriesModal(true)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-white/15 px-3 py-2 text-xs font-semibold text-white hover:bg-white/25"
                    title="Manage Categories"
                  >
                    <FolderKanban className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Global Signage Playback Controls */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Settings2 className="h-5 w-5 text-medical-600" />
                  <span className="font-display text-sm font-bold text-slate-900">
                    TV Display Engine Preferences
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-700">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.continuousMode}
                      onChange={(e) =>
                        void updateSettings({ ...settings, continuousMode: e.target.checked })
                      }
                      className="h-4 w-4 rounded text-medical-600"
                    />
                    Continuous Multi-Topic Playback
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.loopAllTopics}
                      onChange={(e) =>
                        void updateSettings({ ...settings, loopAllTopics: e.target.checked })
                      }
                      className="h-4 w-4 rounded text-medical-600"
                    />
                    Loop Playlist
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.showProgressBar}
                      onChange={(e) =>
                        void updateSettings({ ...settings, showProgressBar: e.target.checked })
                      }
                      className="h-4 w-4 rounded text-medical-600"
                    />
                    Bottom Progress Bar
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.showSentenceHighlight}
                      onChange={(e) =>
                        void updateSettings({
                          ...settings,
                          showSentenceHighlight: e.target.checked,
                        })
                      }
                      className="h-4 w-4 rounded text-medical-600"
                    />
                    Live Sentence Captions
                  </label>
                </div>
              </div>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[240px]">
                <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search presentations by title or topic..."
                  className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-medical-500 focus:outline-none"
                />
              </div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700"
              >
                <option value="all">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Topics Management Table */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-100 bg-slate-50/70 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-6 py-4">Presentation</th>
                      <th className="px-4 py-4">Category</th>
                      <th className="px-4 py-4">Slides</th>
                      <th className="px-4 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredTopics.map((topic) => {
                      const cat = categoryMap.get(topic.categoryId);
                      const isPublished = topic.status === 'published';
                      return (
                        <tr key={topic.id} className="hover:bg-slate-50/70">
                          <td className="px-6 py-4">
                            <div className="font-display font-bold text-slate-900">
                              {topic.title}
                            </div>
                            <div className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                              {topic.subtitle}
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <span className="inline-block whitespace-nowrap rounded-full bg-medical-50 px-3 py-1 text-xs font-semibold text-medical-700">
                              {cat?.name || 'Health & Wellness'}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-xs font-semibold text-slate-600">
                            {topic.slides.length} slides
                          </td>
                          <td className="px-4 py-4">
                            <button
                              type="button"
                              onClick={() => void handleTogglePublish(topic)}
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition ${
                                isPublished
                                  ? 'bg-vital-50 text-vital-600 border border-vital-200 hover:bg-vital-100'
                                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                              }`}
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {isPublished ? 'Published' : 'Draft'}
                            </button>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => setPreviewState({ topic, slideIdx: 0 })}
                                className="rounded-xl p-2 text-slate-500 hover:bg-medical-50 hover:text-medical-700"
                                title="Preview Slides"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => navigate(`/display/${topic.id}`)}
                                className="rounded-xl p-2 text-slate-500 hover:bg-tealcare-50 hover:text-tealcare-700"
                                title="Play in TV Mode"
                              >
                                <MonitorPlay className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingTopic(topic)}
                                className="rounded-xl p-2 text-slate-500 hover:bg-medical-50 hover:text-medical-700"
                                title="Edit Topic & Slides"
                              >
                                <Edit3 className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleDelete(topic)}
                                className="rounded-xl p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                                title="Delete Topic"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <AdminEducationHubPanels />
          </div>
        )}
      </main>

      {previewState && (
        <SlidePreviewModal
          topic={previewState.topic}
          category={categoryMap.get(previewState.topic.categoryId)}
          initialSlideIndex={previewState.slideIdx}
          onClose={() => setPreviewState(null)}
        />
      )}

      {showCategoriesModal && (
        <CategoryManagerModal
          categories={categories}
          onSaveCategory={upsertCategory}
          onDeleteCategory={removeCategory}
          onClose={() => setShowCategoriesModal(false)}
        />
      )}
    </div>
  );
};
