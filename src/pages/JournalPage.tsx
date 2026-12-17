import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Edit3,
  Globe2,
  Lock,
  NotebookPen,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { SiteNavbar } from '../components/layout/SiteNavbar';
import { useHealthData } from '../context/HealthDataContext';
import { loadCommunityJournalEntries } from '../services/userService';
import type { JournalEntry, LearningDomain } from '../types/health';

export const JournalPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preselectedTopicId = searchParams.get('topicId') || '';

  const {
    publishedTopics,
    learningState,
    learnerProfile,
    saveJournalEntry,
    deleteJournalEntry,
  } = useHealthData();

  const [activeTab, setActiveTab] = useState<'mine' | 'community'>('mine');
  const [communityEntries, setCommunityEntries] = useState<JournalEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<'all' | LearningDomain>('all');

  // Form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [topicId, setTopicId] = useState(preselectedTopicId || (publishedTopics[0]?.id ?? ''));
  const [domain, setDomain] = useState<LearningDomain>('health');
  const [learned, setLearned] = useState('');
  const [alreadyFollowing, setAlreadyFollowing] = useState('');
  const [changesNoticed, setChangesNoticed] = useState('');
  const [difficulties, setDifficulties] = useState('');
  const [improvements, setImprovements] = useState('');
  const [freeNote, setFreeNote] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);

  useEffect(() => {
    const matched = publishedTopics.find((t) => t.id === topicId);
    if (matched?.domain) {
      setDomain(matched.domain);
    }
  }, [topicId, publishedTopics]);

  useEffect(() => {
    if (activeTab === 'community') {
      void loadCommunityJournalEntries().then(setCommunityEntries);
    }
  }, [activeTab]);

  const resetForm = () => {
    setEditingId(null);
    setLearned('');
    setAlreadyFollowing('');
    setChangesNoticed('');
    setDifficulties('');
    setImprovements('');
    setFreeNote('');
    setIsPublic(false);
  };

  const handleEdit = (entry: JournalEntry) => {
    setEditingId(entry.id);
    setTopicId(entry.topicId || '');
    setDomain(entry.domain);
    setLearned(entry.learned);
    setAlreadyFollowing(entry.alreadyFollowing);
    setChangesNoticed(entry.changesNoticed);
    setDifficulties(entry.difficulties);
    setImprovements(entry.improvements);
    setFreeNote(entry.freeNote || '');
    setIsPublic(entry.isPublic);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!learned.trim() && !changesNoticed.trim() && !freeNote.trim()) return;
    setSaving(true);
    try {
      const matchedTopic = publishedTopics.find((t) => t.id === topicId);
      const now = new Date().toISOString();
      await saveJournalEntry({
        id: editingId || `jr-${Date.now()}`,
        userId: learnerProfile?.uid || 'guest-local',
        topicId: topicId || undefined,
        topicTitle: matchedTopic?.title || 'General Health & Study Reflection',
        domain,
        learned: learned.trim(),
        alreadyFollowing: alreadyFollowing.trim(),
        changesNoticed: changesNoticed.trim(),
        difficulties: difficulties.trim(),
        improvements: improvements.trim(),
        freeNote: freeNote.trim(),
        isPublic,
        createdAt: editingId
          ? learningState.journalEntries.find((j) => j.id === editingId)?.createdAt || now
          : now,
        updatedAt: now,
      });
      setSavedMsg(true);
      resetForm();
      setTimeout(() => setSavedMsg(false), 3500);
    } finally {
      setSaving(false);
    }
  };

  const visibleEntries = useMemo(() => {
    const source = activeTab === 'mine' ? learningState.journalEntries : communityEntries;
    const q = searchQuery.trim().toLowerCase();
    return source.filter((item) => {
      if (domainFilter !== 'all' && item.domain !== domainFilter) return false;
      if (!q) return true;
      return (
        item.topicTitle.toLowerCase().includes(q) ||
        item.learned.toLowerCase().includes(q) ||
        item.changesNoticed.toLowerCase().includes(q) ||
        (item.freeNote || '').toLowerCase().includes(q)
      );
    });
  }, [activeTab, learningState.journalEntries, communityEntries, searchQuery, domainFilter]);

  return (
    <div className="min-h-screen app-canvas text-slate-900 dark:text-slate-100">
      <SiteNavbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        <header className="mac-glass rounded-3xl p-6 sm:p-8 shadow-mac">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-1 text-xs font-bold text-emerald-900 dark:text-emerald-200">
            <NotebookPen className="h-3.5 w-3.5" />
            My Experience — Personal Habit & Reflection Journal
          </div>
          <h1 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Track Real Progress Across Body, Mind & Study Routine
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Entries are private to your account by default. Self-reported reflections help you notice patterns over time and complement—never replace—professional medical advice.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Guided Reflection Editor */}
          <section className="lg:col-span-5 rounded-3xl border border-emerald-200/70 bg-white p-6 shadow-sm h-fit">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {editingId ? 'Edit Journal Entry' : 'New Reflection Entry'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs font-semibold text-slate-500 hover:underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <form onSubmit={(e) => void handleSubmit(e)} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Related Topic or Life Area
                </label>
                <select
                  value={topicId}
                  onChange={(e) => setTopicId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-[#FAF9F5] px-3 py-2 text-xs font-medium text-slate-800"
                >
                  <option value="">General Personal Wellness / Study</option>
                  {publishedTopics.map((t) => (
                    <option key={t.id} value={t.id}>
                      [{t.domain === 'study' ? 'Study' : 'Health'}] {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  1. What I learned today
                </label>
                <textarea
                  rows={2}
                  value={learned}
                  onChange={(e) => setLearned(e.target.value)}
                  placeholder="Key insight from the presentation or expert video..."
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-[#FAF9F5] px-3 py-2 text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  2. Habits I already follow
                </label>
                <input
                  type="text"
                  value={alreadyFollowing}
                  onChange={(e) => setAlreadyFollowing(e.target.value)}
                  placeholder="e.g., Drinking water every morning, walking after lunch"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-[#FAF9F5] px-3 py-2 text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  3. Changes I noticed (energy, focus, mood, or study speed)
                </label>
                <textarea
                  rows={2}
                  value={changesNoticed}
                  onChange={(e) => setChangesNoticed(e.target.value)}
                  placeholder="Self-observed shifts over recent days..."
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-[#FAF9F5] px-3 py-2 text-xs text-slate-800"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    4. Difficulties faced
                  </label>
                  <input
                    type="text"
                    value={difficulties}
                    onChange={(e) => setDifficulties(e.target.value)}
                    placeholder="e.g., Late phone notifications"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-[#FAF9F5] px-3 py-2 text-xs text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    5. How I improved
                  </label>
                  <input
                    type="text"
                    value={improvements}
                    onChange={(e) => setImprovements(e.target.value)}
                    placeholder="e.g., Put phone across room"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-[#FAF9F5] px-3 py-2 text-xs text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Additional personal note (optional)
                </label>
                <textarea
                  rows={2}
                  value={freeNote}
                  onChange={(e) => setFreeNote(e.target.value)}
                  placeholder="Anything else you want to capture..."
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-[#FAF9F5] px-3 py-2 text-xs text-slate-800"
                />
              </div>

              <label className="flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50/50 p-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPublic}
                  onChange={(e) => setIsPublic(e.target.checked)}
                  className="mt-0.5 rounded border-emerald-400 text-emerald-700"
                />
                <span className="text-xs text-slate-700">
                  <strong className="text-emerald-950">Share voluntarily to Community Experiences</strong>
                  <span className="block text-[11px] text-slate-500">
                    Leave unchecked to keep 100% private in your personal account.
                  </span>
                </span>
              </label>

              <button
                type="submit"
                disabled={saving || (!learned.trim() && !changesNoticed.trim() && !freeNote.trim())}
                className="w-full rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-800 disabled:opacity-50 transition"
              >
                {saving
                  ? 'Saving Entry...'
                  : editingId
                  ? 'Update Journal Entry'
                  : 'Save Personal Experience'}
              </button>

              {savedMsg && (
                <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-2.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" />
                  Entry saved safely!
                </div>
              )}
            </form>
          </section>

          {/* Saved Entries & Search */}
          <section className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('mine')}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${
                    activeTab === 'mine'
                      ? 'bg-emerald-700 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Lock className="h-3.5 w-3.5" />
                  My Entries ({learningState.journalEntries.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('community')}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${
                    activeTab === 'community'
                      ? 'bg-emerald-700 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Globe2 className="h-3.5 w-3.5" />
                  Community Shared
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={domainFilter}
                  onChange={(e) => setDomainFilter(e.target.value as 'all' | LearningDomain)}
                  aria-label="Filter journal entries by domain"
                  className="rounded-xl border border-slate-200 bg-[#FAF9F5] px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                >
                  <option value="all">All Domains</option>
                  <option value="health">Health & Wellness</option>
                  <option value="study">Study Smart</option>
                </select>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search reflections..."
                    className="w-40 sm:w-48 rounded-xl border border-slate-200 bg-[#FAF9F5] pl-8 pr-2.5 py-1.5 text-xs text-slate-800"
                  />
                </div>
              </div>
            </div>

            {visibleEntries.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center space-y-2">
                <Sparkles className="mx-auto h-7 w-7 text-emerald-600" />
                <p className="font-display text-base font-bold text-slate-800">
                  {activeTab === 'mine'
                    ? 'No journal entries yet'
                    : 'No community shared entries yet'}
                </p>
                <p className="text-xs text-slate-500">
                  Write your first reflection using the guided form to track habits and study breakthroughs.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {visibleEntries.map((entry) => (
                  <article
                    key={entry.id}
                    className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              entry.domain === 'study'
                                ? 'bg-emerald-100 text-emerald-900'
                                : 'bg-teal-100 text-teal-900'
                            }`}
                          >
                            {entry.domain === 'study' ? 'Study Smart' : 'Health & Wellness'}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                            {entry.isPublic ? (
                              <>
                                <Globe2 className="h-3 w-3 text-emerald-700" /> Shared
                                {entry.userDisplayName ? ` by ${entry.userDisplayName}` : ''}
                              </>
                            ) : (
                              <>
                                <Lock className="h-3 w-3" /> Private
                              </>
                            )}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            {new Date(entry.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                          {entry.topicTitle}
                        </h3>
                      </div>

                      {activeTab === 'mine' && (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleEdit(entry)}
                            aria-label="Edit entry"
                            className="rounded-xl border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteJournalEntry(entry.id)}
                            aria-label="Delete entry"
                            className="rounded-xl border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="grid gap-2.5 text-xs text-slate-700 sm:grid-cols-2">
                      {entry.learned && (
                        <div className="rounded-xl bg-[#FAF9F5] p-3">
                          <strong className="block text-emerald-900 mb-0.5">What I learned:</strong>
                          {entry.learned}
                        </div>
                      )}
                      {entry.alreadyFollowing && (
                        <div className="rounded-xl bg-[#FAF9F5] p-3">
                          <strong className="block text-emerald-900 mb-0.5">Already following:</strong>
                          {entry.alreadyFollowing}
                        </div>
                      )}
                      {entry.changesNoticed && (
                        <div className="rounded-xl bg-[#FAF9F5] p-3">
                          <strong className="block text-emerald-900 mb-0.5">Changes noticed:</strong>
                          {entry.changesNoticed}
                        </div>
                      )}
                      {(entry.difficulties || entry.improvements) && (
                        <div className="rounded-xl bg-[#FAF9F5] p-3">
                          {entry.difficulties && (
                            <p>
                              <strong className="text-slate-900">Challenge:</strong>{' '}
                              {entry.difficulties}
                            </p>
                          )}
                          {entry.improvements && (
                            <p className="mt-1">
                              <strong className="text-emerald-900">How I improved:</strong>{' '}
                              {entry.improvements}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {entry.freeNote && (
                      <p className="rounded-xl border border-emerald-100 bg-emerald-50/40 p-3 text-xs text-slate-700">
                        {entry.freeNote}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};
