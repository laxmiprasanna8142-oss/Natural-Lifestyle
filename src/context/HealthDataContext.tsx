import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { DEFAULT_CATEGORIES, DEFAULT_GLOBAL_SETTINGS } from '../data/categories';
import {
  SEED_DAILY_WISDOM_TIPS,
  SEED_EXPERTS,
  SEED_INDIAN_FACTS,
} from '../data/seedExpertsAndFacts';
import { getReflectionQuestionsForTopic, SEED_EXPERT_VIDEOS } from '../data/seedExtras';
import { SEED_TOPICS } from '../data/seedTopics';
import { auth, isFirebaseConfigured } from '../lib/firebase';
import {
  deleteCategoryRecord,
  deleteDailyTipRecord,
  deleteExpertRecord,
  deleteIndianFactRecord,
  deleteTopicRecord,
  deleteVideoRecord,
  loadInitialData,
  saveCategoryRecord,
  saveDailyTipRecord,
  saveExpertRecord,
  saveGlobalSettingsRecord,
  saveIndianFactRecord,
  saveTopicRecord,
  saveVideoRecord,
} from '../services/topicService';
import {
  createEmptyLearningState,
  getSavedLocalLearner,
  loadUserLearningState,
  loginLearnerAccount,
  logoutLearnerAccount,
  recordActivityToday,
  registerLearnerAccount,
  resetLearnerPassword,
  saveUserLearningState,
  syncPublicJournalEntry,
  updateLearnerProfile,
} from '../services/userService';
import type {
  Category,
  DailyTip,
  ExpertProfile,
  ExpertVideo,
  GlobalPresentationSettings,
  HealthTopic,
  IndianFact,
  JournalEntry,
  LearnerProfile,
  ReminderItem,
  ThemePreference,
  TopicQuizAttempt,
  TopicReflectionResponse,
  UserLearningState,
  VoiceSettings,
} from '../types/health';

const DEMO_ADMIN_SESSION_KEY = 'nl_demo_admin_session';
const REDUCED_MOTION_KEY = 'nl_reduced_motion';
const THEME_PREF_KEY = 'nl_theme_preference_v1';

interface AdminUser {
  email: string;
  uid: string;
  mode: 'firebase' | 'local';
}

interface HealthDataContextValue {
  categories: Category[];
  topics: HealthTopic[];
  publishedTopics: HealthTopic[];
  videos: ExpertVideo[];
  dailyTips: DailyTip[];
  experts: ExpertProfile[];
  indianFacts: IndianFact[];
  settings: GlobalPresentationSettings;
  loading: boolean;
  backendMode: 'firebase' | 'local';
  adminUser: AdminUser | null;
  authLoading: boolean;
  learnerProfile: LearnerProfile | null;
  learningState: UserLearningState;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  themePreference: ThemePreference;
  resolvedTheme: 'light' | 'dark';
  setThemePreference: (pref: ThemePreference) => void;
  notificationPermission: NotificationPermission | 'unsupported';
  requestBrowserNotifications: () => Promise<NotificationPermission | 'unsupported'>;
  activeReminderAlerts: ReminderItem[];
  dismissReminderAlert: (reminderId: string) => void;
  loginAdmin: (email: string, password: string) => Promise<void>;
  logoutAdmin: () => Promise<void>;
  registerLearner: (input: { email: string; password: string; displayName: string }) => Promise<LearnerProfile>;
  loginLearner: (input: { email: string; password: string }) => Promise<LearnerProfile>;
  logoutLearner: () => Promise<void>;
  resetPasswordLearner: (email: string) => Promise<string>;
  updateLearner: (patch: Partial<LearnerProfile>) => Promise<void>;
  upsertTopic: (topic: HealthTopic) => Promise<void>;
  removeTopic: (topicId: string) => Promise<void>;
  upsertCategory: (category: Category) => Promise<void>;
  removeCategory: (categoryId: string) => Promise<void>;
  upsertVideo: (video: ExpertVideo) => Promise<void>;
  removeVideo: (videoId: string) => Promise<void>;
  upsertDailyTip: (tip: DailyTip) => Promise<void>;
  removeDailyTip: (tipId: string) => Promise<void>;
  upsertExpert: (expert: ExpertProfile) => Promise<void>;
  removeExpert: (expertId: string) => Promise<void>;
  upsertIndianFact: (fact: IndianFact) => Promise<void>;
  removeIndianFact: (factId: string) => Promise<void>;
  applyVoiceToAllTopics: (
    voiceId: string,
    narrationSpeed: number,
    voiceSettings?: VoiceSettings
  ) => Promise<void>;
  updateSettings: (next: GlobalPresentationSettings) => Promise<void>;
  refreshData: () => Promise<void>;
  markTopicProgress: (topicId: string, progressPct: number, completed?: boolean) => Promise<void>;
  saveReflectionAnswers: (topic: HealthTopic, answers: Record<string, string>) => Promise<void>;
  saveQuizAttempt: (attempt: TopicQuizAttempt) => Promise<void>;
  saveJournalEntry: (entry: JournalEntry) => Promise<void>;
  deleteJournalEntry: (entryId: string) => Promise<void>;
  toggleHabitToday: (habitId: string) => Promise<void>;
  markVideoWatched: (videoId: string) => Promise<void>;
  toggleFavoriteFact: (factId: string) => Promise<void>;
  toggleSavedTip: (tipId: string) => Promise<void>;
  upsertReminder: (reminder: ReminderItem) => Promise<void>;
  deleteReminder: (reminderId: string) => Promise<void>;
  toggleReminderEnabled: (reminderId: string) => Promise<void>;
  completeReminder: (reminderId: string) => Promise<void>;
  snoozeReminder: (reminderId: string, minutes: number) => Promise<void>;
}

const HealthDataContext = createContext<HealthDataContextValue | null>(null);

export const HealthDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [topics, setTopics] = useState<HealthTopic[]>(SEED_TOPICS);
  const [videos, setVideos] = useState<ExpertVideo[]>(SEED_EXPERT_VIDEOS);
  const [dailyTips, setDailyTips] = useState<DailyTip[]>(SEED_DAILY_WISDOM_TIPS);
  const [experts, setExperts] = useState<ExpertProfile[]>(SEED_EXPERTS);
  const [indianFacts, setIndianFacts] = useState<IndianFact[]>(SEED_INDIAN_FACTS);
  const [settings, setSettings] = useState<GlobalPresentationSettings>(DEFAULT_GLOBAL_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [backendMode, setBackendMode] = useState<'firebase' | 'local'>('local');
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [learnerProfile, setLearnerProfile] = useState<LearnerProfile | null>(() =>
    getSavedLocalLearner()
  );
  const [learningState, setLearningState] = useState<UserLearningState>(() =>
    createEmptyLearningState()
  );
  const [activeReminderAlerts, setActiveReminderAlerts] = useState<ReminderItem[]>([]);

  const [themePreference, setThemePreferenceState] = useState<ThemePreference>(() => {
    try {
      const saved = localStorage.getItem(THEME_PREF_KEY) as ThemePreference | null;
      if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
    } catch {
      // ignore
    }
    return 'system';
  });

  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches
  );

  const resolvedTheme: 'light' | 'dark' =
    themePreference === 'system' ? (systemPrefersDark ? 'dark' : 'light') : themePreference;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', resolvedTheme === 'dark');
    }
  }, [resolvedTheme]);

  const setThemePreference = useCallback((pref: ThemePreference) => {
    setThemePreferenceState(pref);
    try {
      localStorage.setItem(THEME_PREF_KEY, pref);
    } catch {
      // ignore
    }
  }, []);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(REDUCED_MOTION_KEY);
      if (saved !== null) return saved === 'true';
      return (
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      );
    } catch {
      return false;
    }
  });

  const [notificationPermission, setNotificationPermission] = useState<
    NotificationPermission | 'unsupported'
  >(() =>
    typeof window !== 'undefined' && 'Notification' in window
      ? window.Notification.permission
      : 'unsupported'
  );

  const requestBrowserNotifications = useCallback(async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setNotificationPermission('unsupported');
      return 'unsupported' as const;
    }
    try {
      const perm = await window.Notification.requestPermission();
      setNotificationPermission(perm);
      return perm;
    } catch {
      return notificationPermission;
    }
  }, [notificationPermission]);

  const activeUid = learnerProfile?.uid || 'guest-local';

  const refreshData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await loadInitialData();
      setCategories(data.categories);
      setTopics(data.topics);
      setSettings(data.settings);
      setVideos(data.videos);
      setDailyTips(data.dailyTips);
      setExperts(data.experts);
      setIndianFacts(data.indianFacts);
      setBackendMode(data.backendMode);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  useEffect(() => {
    let active = true;
    void loadUserLearningState(activeUid).then((state) => {
      if (active) setLearningState(state);
    });
    return () => {
      active = false;
    };
  }, [activeUid]);

  useEffect(() => {
    if (isFirebaseConfigured && auth) {
      const unsub = onAuthStateChanged(auth, (user: User | null) => {
        if (user) {
          const email = user.email || '';
          const adminEmail =
            (import.meta.env.VITE_DEMO_ADMIN_EMAIL as string | undefined) ||
            'admin@naturallifestyle.health';
          if (email.toLowerCase() === adminEmail.toLowerCase()) {
            setAdminUser({
              email,
              uid: user.uid,
              mode: 'firebase',
            });
          } else {
            setLearnerProfile({
              uid: user.uid,
              email,
              displayName: user.displayName || email.split('@')[0] || 'Learner',
              role: 'learner',
              createdAt: user.metadata.creationTime || new Date().toISOString(),
            });
          }
        } else {
          setAdminUser(null);
        }
        setAuthLoading(false);
      });
      return () => unsub();
    }

    try {
      const raw = sessionStorage.getItem(DEMO_ADMIN_SESSION_KEY);
      if (raw) {
        setAdminUser(JSON.parse(raw) as AdminUser);
      }
    } catch {
      // ignore
    }
    setAuthLoading(false);
    return undefined;
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setReducedMotion((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(REDUCED_MOTION_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const persistLearning = useCallback(
    async (updater: (prev: UserLearningState) => UserLearningState) => {
      let updatedState: UserLearningState | null = null;
      setLearningState((prev) => {
        updatedState = updater(prev);
        return updatedState;
      });
      if (updatedState) {
        await saveUserLearningState(activeUid, updatedState);
      }
    },
    [activeUid]
  );

  // Live Reminder Checker (checks enabled due reminders every 20s)
  useEffect(() => {
    const checkDueReminders = () => {
      const nowMs = Date.now();
      const dueList = learningState.reminders.filter((r) => {
        if (!r.enabled || r.status === 'completed') return false;
        const targetMs = new Date(
          r.status === 'snoozed' && r.snoozedUntil ? r.snoozedUntil : r.scheduledDateTime
        ).getTime();
        if (Number.isNaN(targetMs) || targetMs > nowMs) return false;
        const lastMs = r.lastTriggeredAt ? new Date(r.lastTriggeredAt).getTime() : 0;
        return nowMs - lastMs > 60_000;
      });

      if (dueList.length === 0) return;

      for (const rem of dueList) {
        if (
          typeof window !== 'undefined' &&
          'Notification' in window &&
          window.Notification.permission === 'granted'
        ) {
          try {
            new window.Notification(`Natural Lifestyle Reminder: ${rem.title}`, {
              body: rem.description || `${rem.category.toUpperCase()} reminder is due now.`,
            });
          } catch {
            // graceful fallback to in-app alert banner below
          }
        }
      }

      setActiveReminderAlerts((prev) => {
        const existingIds = new Set(prev.map((a) => a.id));
        return [...prev, ...dueList.filter((d) => !existingIds.has(d.id))];
      });

      const nowIso = new Date().toISOString();
      const dueIds = new Set(dueList.map((d) => d.id));
      void persistLearning((prev) => ({
        ...prev,
        reminders: prev.reminders.map((r) =>
          dueIds.has(r.id)
            ? {
                ...r,
                status: 'pending',
                lastTriggeredAt: nowIso,
                history: [{ action: 'triggered' as const, at: nowIso }, ...r.history].slice(0, 15),
              }
            : r
        ),
      }));
    };

    checkDueReminders();
    const timer = window.setInterval(checkDueReminders, 20000);
    return () => window.clearInterval(timer);
  }, [learningState.reminders, persistLearning]);

  const dismissReminderAlert = useCallback((reminderId: string) => {
    setActiveReminderAlerts((prev) => prev.filter((r) => r.id !== reminderId));
  }, []);

  const loginAdmin = useCallback(async (email: string, password: string) => {
    if (isFirebaseConfigured && auth) {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      setAdminUser({
        email: cred.user.email || email,
        uid: cred.user.uid,
        mode: 'firebase',
      });
      return;
    }

    const expectedEmail =
      (import.meta.env.VITE_DEMO_ADMIN_EMAIL as string | undefined) ||
      'admin@naturallifestyle.health';
    const expectedPass =
      (import.meta.env.VITE_DEMO_ADMIN_PASSCODE as string | undefined) || 'NaturalCare2026!';

    if (email.trim().toLowerCase() !== expectedEmail.toLowerCase() || password !== expectedPass) {
      throw new Error('Invalid administrator email or passcode.');
    }

    const demoUser: AdminUser = {
      email: expectedEmail,
      uid: 'local-admin',
      mode: 'local',
    };
    sessionStorage.setItem(DEMO_ADMIN_SESSION_KEY, JSON.stringify(demoUser));
    setAdminUser(demoUser);
  }, []);

  const logoutAdmin = useCallback(async () => {
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    }
    sessionStorage.removeItem(DEMO_ADMIN_SESSION_KEY);
    setAdminUser(null);
  }, []);

  const registerLearner = useCallback(
    async (input: { email: string; password: string; displayName: string }) => {
      const profile = await registerLearnerAccount(input);
      setLearnerProfile(profile);
      return profile;
    },
    []
  );

  const loginLearner = useCallback(async (input: { email: string; password: string }) => {
    const profile = await loginLearnerAccount(input);
    setLearnerProfile(profile);
    return profile;
  }, []);

  const logoutLearner = useCallback(async () => {
    await logoutLearnerAccount();
    setLearnerProfile(null);
  }, []);

  const resetPasswordLearner = useCallback(async (email: string) => {
    return resetLearnerPassword(email);
  }, []);

  const updateLearner = useCallback(
    async (patch: Partial<LearnerProfile>) => {
      if (!learnerProfile) return;
      const updated = await updateLearnerProfile(learnerProfile.uid, patch);
      if (updated) setLearnerProfile(updated);
    },
    [learnerProfile]
  );

  const upsertTopic = useCallback(
    async (topic: HealthTopic) => {
      const next = await saveTopicRecord(topic, topics);
      setTopics(next);
    },
    [topics]
  );

  const removeTopic = useCallback(
    async (topicId: string) => {
      const next = await deleteTopicRecord(topicId, topics);
      setTopics(next);
    },
    [topics]
  );

  const upsertCategory = useCallback(
    async (category: Category) => {
      const next = await saveCategoryRecord(category, categories);
      setCategories(next);
    },
    [categories]
  );

  const removeCategory = useCallback(
    async (categoryId: string) => {
      const next = await deleteCategoryRecord(categoryId, categories);
      setCategories(next);
    },
    [categories]
  );

  const upsertVideo = useCallback(
    async (video: ExpertVideo) => {
      const next = await saveVideoRecord(video, videos);
      setVideos(next);
    },
    [videos]
  );

  const removeVideo = useCallback(
    async (videoId: string) => {
      const next = await deleteVideoRecord(videoId, videos);
      setVideos(next);
    },
    [videos]
  );

  const upsertDailyTip = useCallback(
    async (tip: DailyTip) => {
      const next = await saveDailyTipRecord(tip, dailyTips);
      setDailyTips(next);
    },
    [dailyTips]
  );

  const removeDailyTip = useCallback(
    async (tipId: string) => {
      const next = await deleteDailyTipRecord(tipId, dailyTips);
      setDailyTips(next);
    },
    [dailyTips]
  );

  const upsertExpert = useCallback(
    async (expert: ExpertProfile) => {
      const next = await saveExpertRecord(expert, experts);
      setExperts(next);
    },
    [experts]
  );

  const removeExpert = useCallback(
    async (expertId: string) => {
      const next = await deleteExpertRecord(expertId, experts);
      setExperts(next);
    },
    [experts]
  );

  const upsertIndianFact = useCallback(
    async (fact: IndianFact) => {
      const next = await saveIndianFactRecord(fact, indianFacts);
      setIndianFacts(next);
    },
    [indianFacts]
  );

  const removeIndianFact = useCallback(
    async (factId: string) => {
      const next = await deleteIndianFactRecord(factId, indianFacts);
      setIndianFacts(next);
    },
    [indianFacts]
  );

  const applyVoiceToAllTopics = useCallback(
    async (voiceId: string, narrationSpeed: number, voiceSettings?: VoiceSettings) => {
      let currentList = [...topics];
      for (const topic of topics) {
        currentList = await saveTopicRecord(
          {
            ...topic,
            voiceId,
            narrationSpeed,
            voiceSettings: voiceSettings ?? topic.voiceSettings,
          },
          currentList
        );
      }
      setTopics(currentList);
    },
    [topics]
  );

  const updateSettings = useCallback(async (next: GlobalPresentationSettings) => {
    const saved = await saveGlobalSettingsRecord(next);
    setSettings(saved);
  }, []);

  const markTopicProgress = useCallback(
    async (topicId: string, progressPct: number, completed = false) => {
      await persistLearning((prev) => {
        const clamped = Math.max(prev.inProgressTopics[topicId] ?? 0, Math.min(100, progressPct));
        const nextCompleted =
          completed && !prev.completedTopicIds.includes(topicId)
            ? [...prev.completedTopicIds, topicId]
            : prev.completedTopicIds;
        return recordActivityToday({
          ...prev,
          inProgressTopics: {
            ...prev.inProgressTopics,
            [topicId]: completed ? 100 : clamped,
          },
          completedTopicIds: nextCompleted,
        });
      });
    },
    [persistLearning]
  );

  const saveReflectionAnswers = useCallback(
    async (topic: HealthTopic, answers: Record<string, string>) => {
      const questions = getReflectionQuestionsForTopic(topic);
      const answeredCount = questions.filter((q) => Boolean((answers[q.id] || '').trim())).length;
      const completionPct =
        questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 100;
      const now = new Date().toISOString();

      await persistLearning((prev) => {
        const existing = prev.reflections[topic.id];
        const nextHistory = existing
          ? [{ updatedAt: existing.updatedAt, answers: existing.answers }, ...existing.history].slice(
              0,
              10
            )
          : [];
        const nextReflection: TopicReflectionResponse = {
          topicId: topic.id,
          topicTitle: topic.title,
          domain: topic.domain || 'health',
          answers,
          completionPct,
          updatedAt: now,
          history: nextHistory,
        };
        const nextCompleted = prev.completedTopicIds.includes(topic.id)
          ? prev.completedTopicIds
          : [...prev.completedTopicIds, topic.id];

        return recordActivityToday({
          ...prev,
          completedTopicIds: nextCompleted,
          inProgressTopics: {
            ...prev.inProgressTopics,
            [topic.id]: 100,
          },
          reflections: {
            ...prev.reflections,
            [topic.id]: nextReflection,
          },
        });
      });
    },
    [persistLearning]
  );

  const saveQuizAttempt = useCallback(
    async (attempt: TopicQuizAttempt) => {
      await persistLearning((prev) => {
        const nextCompleted = prev.completedTopicIds.includes(attempt.topicId)
          ? prev.completedTopicIds
          : [...prev.completedTopicIds, attempt.topicId];
        return recordActivityToday({
          ...prev,
          completedTopicIds: nextCompleted,
          quizAttempts: {
            ...prev.quizAttempts,
            [attempt.topicId]: attempt,
          },
        });
      });
    },
    [persistLearning]
  );

  const saveJournalEntry = useCallback(
    async (entry: JournalEntry) => {
      const enriched: JournalEntry = {
        ...entry,
        userId: activeUid,
        userDisplayName: entry.isPublic
          ? learnerProfile?.displayName || 'Community Learner'
          : undefined,
        updatedAt: new Date().toISOString(),
      };
      await persistLearning((prev) => {
        const exists = prev.journalEntries.some((j) => j.id === enriched.id);
        const nextEntries = exists
          ? prev.journalEntries.map((j) => (j.id === enriched.id ? enriched : j))
          : [enriched, ...prev.journalEntries];
        return recordActivityToday({
          ...prev,
          journalEntries: nextEntries,
        });
      });
      await syncPublicJournalEntry(enriched);
    },
    [activeUid, learnerProfile?.displayName, persistLearning]
  );

  const deleteJournalEntry = useCallback(
    async (entryId: string) => {
      await persistLearning((prev) => ({
        ...prev,
        journalEntries: prev.journalEntries.filter((j) => j.id !== entryId),
      }));
    },
    [persistLearning]
  );

  const toggleHabitToday = useCallback(
    async (habitId: string) => {
      const todayKey = new Date().toISOString().slice(0, 10);
      await persistLearning((prev) => {
        const nextHabits = prev.habits.map((h) => {
          if (h.id !== habitId) return h;
          const alreadyDone = h.completedDates.includes(todayKey);
          return {
            ...h,
            completedDates: alreadyDone
              ? h.completedDates.filter((d) => d !== todayKey)
              : [...h.completedDates, todayKey],
          };
        });
        return recordActivityToday({
          ...prev,
          habits: nextHabits,
        });
      });
    },
    [persistLearning]
  );

  const markVideoWatched = useCallback(
    async (videoId: string) => {
      await persistLearning((prev) => {
        const without = prev.watchedVideoIds.filter((id) => id !== videoId);
        return recordActivityToday({
          ...prev,
          watchedVideoIds: [videoId, ...without].slice(0, 20),
        });
      });
    },
    [persistLearning]
  );

  const toggleFavoriteFact = useCallback(
    async (factId: string) => {
      await persistLearning((prev) => {
        const exists = prev.favoriteFactIds.includes(factId);
        return {
          ...prev,
          favoriteFactIds: exists
            ? prev.favoriteFactIds.filter((id) => id !== factId)
            : [factId, ...prev.favoriteFactIds],
        };
      });
    },
    [persistLearning]
  );

  const toggleSavedTip = useCallback(
    async (tipId: string) => {
      await persistLearning((prev) => {
        const exists = prev.savedTipIds.includes(tipId);
        return {
          ...prev,
          savedTipIds: exists
            ? prev.savedTipIds.filter((id) => id !== tipId)
            : [tipId, ...prev.savedTipIds],
        };
      });
    },
    [persistLearning]
  );

  const upsertReminder = useCallback(
    async (reminder: ReminderItem) => {
      const withOwner: ReminderItem = { ...reminder, userId: activeUid };
      await persistLearning((prev) => {
        const exists = prev.reminders.some((r) => r.id === withOwner.id);
        const next = exists
          ? prev.reminders.map((r) => (r.id === withOwner.id ? withOwner : r))
          : [withOwner, ...prev.reminders];
        return { ...prev, reminders: next };
      });
    },
    [activeUid, persistLearning]
  );

  const deleteReminder = useCallback(
    async (reminderId: string) => {
      dismissReminderAlert(reminderId);
      await persistLearning((prev) => ({
        ...prev,
        reminders: prev.reminders.filter((r) => r.id !== reminderId),
      }));
    },
    [dismissReminderAlert, persistLearning]
  );

  const toggleReminderEnabled = useCallback(
    async (reminderId: string) => {
      await persistLearning((prev) => ({
        ...prev,
        reminders: prev.reminders.map((r) =>
          r.id === reminderId ? { ...r, enabled: !r.enabled } : r
        ),
      }));
    },
    [persistLearning]
  );

  const completeReminder = useCallback(
    async (reminderId: string) => {
      dismissReminderAlert(reminderId);
      const nowIso = new Date().toISOString();
      await persistLearning((prev) =>
        recordActivityToday({
          ...prev,
          reminders: prev.reminders.map((r) => {
            if (r.id !== reminderId) return r;
            // For recurring reminders, roll forward cleanly to next occurrence!
            if (r.repeat === 'daily' || r.repeat === 'weekly') {
              const currMs = new Date(r.scheduledDateTime).getTime() || Date.now();
              const addDays = r.repeat === 'daily' ? 1 : 7;
              const nextDate = new Date(Math.max(currMs, Date.now()) + addDays * 86400000);
              return {
                ...r,
                status: 'pending',
                snoozedUntil: undefined,
                scheduledDateTime: nextDate.toISOString(),
                history: [
                  { action: 'completed' as const, at: nowIso, note: `Next scheduled (${r.repeat})` },
                  ...r.history,
                ].slice(0, 15),
              };
            }
            return {
              ...r,
              status: 'completed',
              snoozedUntil: undefined,
              history: [{ action: 'completed' as const, at: nowIso }, ...r.history].slice(0, 15),
            };
          }),
        })
      );
    },
    [dismissReminderAlert, persistLearning]
  );

  const snoozeReminder = useCallback(
    async (reminderId: string, minutes: number) => {
      dismissReminderAlert(reminderId);
      const nowIso = new Date().toISOString();
      const targetIso = new Date(Date.now() + minutes * 60_000).toISOString();
      await persistLearning((prev) => ({
        ...prev,
        reminders: prev.reminders.map((r) =>
          r.id === reminderId
            ? {
                ...r,
                status: 'snoozed',
                snoozedUntil: targetIso,
                history: [
                  { action: 'snoozed' as const, at: nowIso, note: `+${minutes} min` },
                  ...r.history,
                ].slice(0, 15),
              }
            : r
        ),
      }));
    },
    [dismissReminderAlert, persistLearning]
  );

  const publishedTopics = useMemo(
    () =>
      topics
        .filter((t) => t.status === 'published')
        .sort((a, b) => a.order - b.order),
    [topics]
  );

  return (
    <HealthDataContext.Provider
      value={{
        categories,
        topics,
        publishedTopics,
        videos,
        dailyTips,
        experts,
        indianFacts,
        settings,
        loading,
        backendMode,
        adminUser,
        authLoading,
        learnerProfile,
        learningState,
        reducedMotion,
        toggleReducedMotion,
        themePreference,
        resolvedTheme,
        setThemePreference,
        notificationPermission,
        requestBrowserNotifications,
        activeReminderAlerts,
        dismissReminderAlert,
        loginAdmin,
        logoutAdmin,
        registerLearner,
        loginLearner,
        logoutLearner,
        resetPasswordLearner,
        updateLearner,
        upsertTopic,
        removeTopic,
        upsertCategory,
        removeCategory,
        upsertVideo,
        removeVideo,
        upsertDailyTip,
        removeDailyTip,
        upsertExpert,
        removeExpert,
        upsertIndianFact,
        removeIndianFact,
        applyVoiceToAllTopics,
        updateSettings,
        refreshData,
        markTopicProgress,
        saveReflectionAnswers,
        saveQuizAttempt,
        saveJournalEntry,
        deleteJournalEntry,
        toggleHabitToday,
        markVideoWatched,
        toggleFavoriteFact,
        toggleSavedTip,
        upsertReminder,
        deleteReminder,
        toggleReminderEnabled,
        completeReminder,
        snoozeReminder,
      }}
    >
      {children}
    </HealthDataContext.Provider>
  );
};

export function useHealthData(): HealthDataContextValue {
  const ctx = useContext(HealthDataContext);
  if (!ctx) {
    throw new Error('useHealthData must be used inside HealthDataProvider');
  }
  return ctx;
}
