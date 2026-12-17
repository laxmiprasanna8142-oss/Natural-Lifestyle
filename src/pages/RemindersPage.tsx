import React, { useMemo, useState } from 'react';
import {
  Bell,
  BellOff,
  CheckCircle2,
  Clock,
  Edit3,
  History,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { SiteNavbar } from '../components/layout/SiteNavbar';
import { useHealthData } from '../context/HealthDataContext';
import { REMINDER_TEMPLATES } from '../data/seedExpertsAndFacts';
import type { ReminderCategory, ReminderItem } from '../types/health';

function toLocalDateTimeInput(iso?: string): string {
  const d = iso ? new Date(iso) : new Date(Date.now() + 30 * 60000);
  const offsetMs = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - offsetMs).toISOString().slice(0, 16);
}

export const RemindersPage: React.FC = () => {
  const {
    learningState,
    learnerProfile,
    notificationPermission,
    requestBrowserNotifications,
    upsertReminder,
    deleteReminder,
    toggleReminderEnabled,
    completeReminder,
    snoozeReminder,
  } = useHealthData();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ReminderCategory>('health');
  const [dateTimeLocal, setDateTimeLocal] = useState(() => toLocalDateTimeInput());
  const [repeat, setRepeat] = useState<'none' | 'daily' | 'weekly' | 'custom'>('daily');
  const [customDays, setCustomDays] = useState<number[]>([1, 3, 5]);
  const [filterCat, setFilterCat] = useState<'all' | ReminderCategory>('all');
  const [tab, setTab] = useState<'timeline' | 'history'>('timeline');

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setCategory('health');
    setDateTimeLocal(toLocalDateTimeInput());
    setRepeat('daily');
  };

  const handleEdit = (rem: ReminderItem) => {
    setEditingId(rem.id);
    setTitle(rem.title);
    setDescription(rem.description);
    setCategory(rem.category);
    setDateTimeLocal(toLocalDateTimeInput(rem.scheduledDateTime));
    setRepeat(rem.repeat);
    setCustomDays(rem.customDays || [1, 3, 5]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const nowIso = new Date().toISOString();
    const existing = editingId
      ? learningState.reminders.find((r) => r.id === editingId)
      : undefined;

    await upsertReminder({
      id: editingId || `rem-${Date.now()}`,
      userId: learnerProfile?.uid || 'guest-local',
      title: title.trim(),
      description: description.trim(),
      category,
      scheduledDateTime: new Date(dateTimeLocal).toISOString(),
      repeat,
      customDays: repeat === 'custom' ? customDays : undefined,
      enabled: existing ? existing.enabled : true,
      status: existing?.status || 'pending',
      snoozedUntil: existing?.snoozedUntil,
      lastTriggeredAt: existing?.lastTriggeredAt,
      history: existing
        ? [{ action: 'updated' as const, at: nowIso }, ...existing.history].slice(0, 15)
        : [{ action: 'created' as const, at: nowIso }],
      createdAt: existing?.createdAt || nowIso,
    });
    resetForm();
  };

  const applyTemplate = (tpl: (typeof REMINDER_TEMPLATES)[number]) => {
    setTitle(tpl.title);
    setDescription(tpl.description);
    setCategory(tpl.category);
    setRepeat(tpl.repeat);
  };

  const sortedReminders = useMemo(() => {
    return [...learningState.reminders]
      .filter((r) => filterCat === 'all' || r.category === filterCat)
      .sort(
        (a, b) =>
          new Date(a.scheduledDateTime).getTime() - new Date(b.scheduledDateTime).getTime()
      );
  }, [learningState.reminders, filterCat]);

  const timelineHistory = useMemo(() => {
    return learningState.reminders
      .flatMap((r) =>
        r.history.map((h) => ({
          reminderTitle: r.title,
          category: r.category,
          ...h,
        }))
      )
      .sort((a, b) => b.at.localeCompare(a.at))
      .slice(0, 25);
  }, [learningState.reminders]);

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="min-h-screen app-canvas text-slate-900 dark:text-slate-100">
      <SiteNavbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Header + Browser Notification Control */}
        <header className="mac-glass rounded-3xl p-6 sm:p-8 shadow-mac">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-1 text-xs font-bold text-emerald-900 dark:text-emerald-200">
                <Bell className="h-3.5 w-3.5" />
                My Reminders — Smart Notification Center
              </span>
              <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Personalized Health, Study & Lifestyle Schedules
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Stay gently on track with hydration, screen breaks, Pomodoro starts, reading, and personal self-entered schedules.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 p-3.5 text-xs space-y-2 max-w-xs">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                {notificationPermission === 'granted' ? (
                  <>
                    <ShieldCheck className="h-4 w-4 text-emerald-600" /> Browser Alerts Enabled
                  </>
                ) : notificationPermission === 'unsupported' ? (
                  <>
                    <BellOff className="h-4 w-4 text-amber-600" /> In-App Alerts Active
                  </>
                ) : (
                  <>
                    <Bell className="h-4 w-4 text-sky-600" /> Optional Desktop Notifications
                  </>
                )}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {notificationPermission === 'granted'
                  ? 'Due reminders show both desktop notifications and in-app alerts.'
                  : notificationPermission === 'denied'
                  ? 'Browser notifications are blocked in browser settings; live in-app toast alerts will notify you here instead.'
                  : notificationPermission === 'unsupported'
                  ? 'Your browser does not support Web Notifications API; live in-app toast alerts still work.'
                  : 'Grant permission for native browser notifications, or use live in-app alerts.'}
              </p>
              {notificationPermission === 'default' && (
                <button
                  type="button"
                  onClick={() => void requestBrowserNotifications()}
                  className="rounded-xl bg-emerald-700 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-800"
                >
                  Enable Browser Notifications
                </button>
              )}
            </div>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Create / Edit Reminder Panel */}
          <section className="lg:col-span-5 space-y-5">
            <form
              onSubmit={(e) => void handleSubmit(e)}
              className="mac-glass rounded-3xl p-6 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {editingId ? 'Edit Reminder' : 'Create Custom Reminder'}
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

              <div>
                <label className="block text-xs font-bold mb-1">Reminder Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Drink water or Start Pomodoro session"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Description (optional)</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Short supportive note"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ReminderCategory)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold"
                  >
                    <option value="health">Health Reminder</option>
                    <option value="study">Study Reminder</option>
                    <option value="lifestyle">Lifestyle Reminder</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">Repeat Schedule</label>
                  <select
                    value={repeat}
                    onChange={(e) =>
                      setRepeat(e.target.value as 'none' | 'daily' | 'weekly' | 'custom')
                    }
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold"
                  >
                    <option value="none">One-Time</option>
                    <option value="daily">Every Day</option>
                    <option value="weekly">Every Week</option>
                    <option value="custom">Custom Days</option>
                  </select>
                </div>
              </div>

              {repeat === 'custom' && (
                <div className="flex flex-wrap gap-1.5">
                  {dayNames.map((dn, idx) => {
                    const active = customDays.includes(idx);
                    return (
                      <button
                        key={dn}
                        type="button"
                        onClick={() =>
                          setCustomDays((prev) =>
                            prev.includes(idx) ? prev.filter((d) => d !== idx) : [...prev, idx]
                          )
                        }
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                          active
                            ? 'bg-emerald-700 text-white'
                            : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900'
                        }`}
                      >
                        {dn}
                      </button>
                    );
                  })}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold mb-1">Date & Time</label>
                <input
                  type="datetime-local"
                  required
                  value={dateTimeLocal}
                  onChange={(e) => setDateTimeLocal(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 transition"
              >
                <Plus className="h-4 w-4" />
                {editingId ? 'Save Reminder Changes' : 'Add Reminder'}
              </button>
            </form>

            {/* Quick-Add Templates */}
            <div className="mac-glass rounded-3xl p-5 shadow-sm space-y-3">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Quick-Fill Templates (Tap to pre-fill)
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {REMINDER_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.title}
                    type="button"
                    onClick={() => applyTemplate(tpl)}
                    className="rounded-full border border-emerald-200 dark:border-emerald-800 bg-white/80 dark:bg-slate-900/80 px-2.5 py-1 text-[11px] font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-950"
                  >
                    + {tpl.title}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Timeline & History */}
          <section className="lg:col-span-7 space-y-4">
            <div className="mac-glass flex flex-wrap items-center justify-between gap-2 rounded-2xl p-3.5 shadow-sm">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setTab('timeline')}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${
                    tab === 'timeline'
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white/70 dark:bg-slate-900/70'
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" /> Timeline ({sortedReminders.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab('history')}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${
                    tab === 'history'
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white/70 dark:bg-slate-900/70'
                  }`}
                >
                  <History className="h-3.5 w-3.5" /> History Log ({timelineHistory.length})
                </button>
              </div>

              <select
                value={filterCat}
                onChange={(e) => setFilterCat(e.target.value as 'all' | ReminderCategory)}
                aria-label="Filter reminders"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold"
              >
                <option value="all">All Categories</option>
                <option value="health">Health</option>
                <option value="study">Study</option>
                <option value="lifestyle">Lifestyle</option>
              </select>
            </div>

            {tab === 'timeline' ? (
              sortedReminders.length === 0 ? (
                <div className="mac-glass rounded-3xl p-10 text-center space-y-2">
                  <Bell className="mx-auto h-7 w-7 text-emerald-600" />
                  <p className="font-display text-base font-bold">No reminders created yet</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Pick a quick-fill template on the left or create your own personal wellness/study reminder.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {sortedReminders.map((rem) => {
                    const effectiveTime =
                      rem.status === 'snoozed' && rem.snoozedUntil
                        ? rem.snoozedUntil
                        : rem.scheduledDateTime;
                    return (
                      <article
                        key={rem.id}
                        className={`mac-glass rounded-2xl p-4 shadow-sm border transition ${
                          rem.status === 'completed'
                            ? 'opacity-70 border-emerald-200 dark:border-emerald-900'
                            : 'border-slate-200/70 dark:border-slate-800'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-900 dark:text-emerald-200">
                                {rem.category}
                              </span>
                              <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold">
                                {rem.repeat}
                              </span>
                              {rem.status === 'snoozed' && (
                                <span className="rounded-full bg-amber-100 dark:bg-amber-950 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-200">
                                  Snoozed
                                </span>
                              )}
                              {rem.status === 'completed' && (
                                <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                                  Completed
                                </span>
                              )}
                            </div>
                            <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                              {rem.title}
                            </h3>
                            {rem.description && (
                              <p className="text-xs text-slate-600 dark:text-slate-300">
                                {rem.description}
                              </p>
                            )}
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              Scheduled: {new Date(effectiveTime).toLocaleString()}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => void toggleReminderEnabled(rem.id)}
                              className={`rounded-xl px-2.5 py-1.5 text-[11px] font-bold border ${
                                rem.enabled
                                  ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200'
                                  : 'border-slate-200 dark:border-slate-700 text-slate-500'
                              }`}
                            >
                              {rem.enabled ? 'Enabled' : 'Paused'}
                            </button>
                            <button
                              type="button"
                              onClick={() => void completeReminder(rem.id)}
                              title="Mark Completed"
                              className="inline-flex items-center gap-1 rounded-xl bg-emerald-700 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-800"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" /> Done
                            </button>
                            <button
                              type="button"
                              onClick={() => void snoozeReminder(rem.id, 15)}
                              className="rounded-xl border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-[11px] font-semibold hover:bg-white dark:hover:bg-slate-800"
                            >
                              +15m
                            </button>
                            <button
                              type="button"
                              onClick={() => handleEdit(rem)}
                              aria-label="Edit reminder"
                              className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => void deleteReminder(rem.id)}
                              aria-label="Delete reminder"
                              className="rounded-xl p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )
            ) : timelineHistory.length === 0 ? (
              <div className="mac-glass rounded-3xl p-8 text-center text-xs text-slate-500">
                No reminder events recorded yet.
              </div>
            ) : (
              <div className="mac-glass rounded-3xl p-4 space-y-2">
                {timelineHistory.map((h, i) => (
                  <div
                    key={`${h.at}-${i}`}
                    className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 px-3 py-2 text-xs"
                  >
                    <div>
                      <strong className="text-slate-900 dark:text-white">{h.reminderTitle}</strong>
                      <span className="ml-2 rounded-full bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800 dark:text-emerald-200">
                        {h.action}
                      </span>
                      {h.note && <span className="ml-2 text-slate-500">{h.note}</span>}
                    </div>
                    <span className="text-[11px] text-slate-400">
                      {new Date(h.at).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};
