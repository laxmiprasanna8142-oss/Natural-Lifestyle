import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
} from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../lib/firebase';
import type {
  HabitCheckItem,
  JournalEntry,
  LearnerProfile,
  TopicReflectionResponse,
  UserLearningState,
} from '../types/health';

const LOCAL_USERS_KEY = 'nl_local_users_v1';
const LOCAL_CURRENT_USER_KEY = 'nl_current_learner_v1';
const LOCAL_COMMUNITY_KEY = 'nl_community_journal_v1';

interface StoredLocalUser {
  profile: LearnerProfile;
  password: string;
}

export const DEFAULT_HABITS: HabitCheckItem[] = [
  {
    id: 'habit-water-hydration',
    label: 'Water intake (staying steadily hydrated)',
    category: 'water',
    domain: 'health',
    completedDates: [],
  },
  {
    id: 'habit-sleep-schedule',
    label: 'Consistent sleep & wake schedule (7–9 hrs)',
    category: 'sleep',
    domain: 'health',
    completedDates: [],
  },
  {
    id: 'habit-exercise',
    label: 'Exercise or brisk outdoor walking',
    category: 'exercise',
    domain: 'health',
    completedDates: [],
  },
  {
    id: 'habit-healthy-eating',
    label: 'Balanced whole-food meals & vegetables',
    category: 'eating',
    domain: 'health',
    completedDates: [],
  },
  {
    id: 'habit-20-20-20',
    label: 'Screen breaks & 20-20-20 eye rest',
    category: 'screen_break',
    domain: 'health',
    completedDates: [],
  },
  {
    id: 'habit-pomodoro-session',
    label: 'Focused daily study hours (distraction-free)',
    category: 'study',
    domain: 'study',
    completedDates: [],
  },
  {
    id: 'habit-reading',
    label: 'Intentional reading & active recall review',
    category: 'reading',
    domain: 'study',
    completedDates: [],
  },
  {
    id: 'habit-meditation',
    label: 'Meditation, pranayama, or mindful pause',
    category: 'meditation',
    domain: 'lifestyle',
    completedDates: [],
  },
];

export function createEmptyLearningState(): UserLearningState {
  return {
    completedTopicIds: [],
    inProgressTopics: {},
    reflections: {},
    quizAttempts: {},
    journalEntries: [],
    watchedVideoIds: [],
    favoriteFactIds: [],
    savedTipIds: [],
    reminders: [],
    habits: DEFAULT_HABITS,
    streakDays: 0,
    weeklyActivity: {},
  };
}

function mergeDefaultHabits(savedHabits?: HabitCheckItem[]): HabitCheckItem[] {
  const existingMap = new Map((savedHabits || []).map((h) => [h.id, h]));
  const merged = DEFAULT_HABITS.map((def) => {
    const prev = existingMap.get(def.id);
    return prev ? { ...def, completedDates: prev.completedDates || [] } : def;
  });
  for (const custom of savedHabits || []) {
    if (!DEFAULT_HABITS.some((d) => d.id === custom.id)) {
      merged.push(custom);
    }
  }
  return merged;
}

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function stateKeyForUser(uid: string): string {
  return `nl_user_state_v1_${uid}`;
}

export function readLocalLearningState(uid: string): UserLearningState {
  try {
    const raw = localStorage.getItem(stateKeyForUser(uid));
    if (!raw) return createEmptyLearningState();
    const parsed = JSON.parse(raw) as Partial<UserLearningState>;
    return {
      ...createEmptyLearningState(),
      ...parsed,
      habits: mergeDefaultHabits(parsed.habits),
    };
  } catch {
    return createEmptyLearningState();
  }
}

export async function saveUserLearningState(
  uid: string,
  state: UserLearningState
): Promise<void> {
  try {
    localStorage.setItem(stateKeyForUser(uid), JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }

  if (isFirebaseConfigured && db && uid !== 'guest') {
    await setDoc(doc(db, 'users', uid, 'meta', 'learningState'), state, { merge: true });
  }
}

export async function loadUserLearningState(uid: string): Promise<UserLearningState> {
  const local = readLocalLearningState(uid);
  if (!isFirebaseConfigured || !db || uid === 'guest') {
    return local;
  }

  try {
    const snap = await getDoc(doc(db, 'users', uid, 'meta', 'learningState'));
    if (snap.exists()) {
      const merged = { ...createEmptyLearningState(), ...(snap.data() as Partial<UserLearningState>) };
      localStorage.setItem(stateKeyForUser(uid), JSON.stringify(merged));
      return merged;
    }
  } catch {
    // fall back to local
  }
  return local;
}

export async function registerLearnerAccount(params: {
  email: string;
  password: string;
  displayName: string;
}): Promise<LearnerProfile> {
  const cleanEmail = params.email.trim().toLowerCase();
  const cleanName = params.displayName.trim() || cleanEmail.split('@')[0];

  if (isFirebaseConfigured && auth && db) {
    const cred = await createUserWithEmailAndPassword(auth, cleanEmail, params.password);
    await updateProfile(cred.user, { displayName: cleanName });
    const profile: LearnerProfile = {
      uid: cred.user.uid,
      email: cleanEmail,
      displayName: cleanName,
      role: 'learner',
      createdAt: new Date().toISOString(),
    };
    await setDoc(doc(db, 'users', cred.user.uid), profile, { merge: true });
    return profile;
  }

  const usersRaw = localStorage.getItem(LOCAL_USERS_KEY);
  const users: StoredLocalUser[] = usersRaw ? (JSON.parse(usersRaw) as StoredLocalUser[]) : [];
  if (users.some((u) => u.profile.email === cleanEmail)) {
    throw new Error('An account with this email already exists.');
  }
  const profile: LearnerProfile = {
    uid: `user-${Date.now().toString(36)}`,
    email: cleanEmail,
    displayName: cleanName,
    role: 'learner',
    createdAt: new Date().toISOString(),
  };
  users.push({ profile, password: params.password });
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
  localStorage.setItem(LOCAL_CURRENT_USER_KEY, JSON.stringify(profile));
  return profile;
}

export async function loginLearnerAccount(params: {
  email: string;
  password: string;
}): Promise<LearnerProfile> {
  const cleanEmail = params.email.trim().toLowerCase();

  if (isFirebaseConfigured && auth && db) {
    const cred = await signInWithEmailAndPassword(auth, cleanEmail, params.password);
    const snap = await getDoc(doc(db, 'users', cred.user.uid));
    if (snap.exists()) return snap.data() as LearnerProfile;
    return {
      uid: cred.user.uid,
      email: cred.user.email || cleanEmail,
      displayName: cred.user.displayName || cleanEmail.split('@')[0],
      role: 'learner',
      createdAt: new Date().toISOString(),
    };
  }

  const usersRaw = localStorage.getItem(LOCAL_USERS_KEY);
  const users: StoredLocalUser[] = usersRaw ? (JSON.parse(usersRaw) as StoredLocalUser[]) : [];
  const found = users.find((u) => u.profile.email === cleanEmail && u.password === params.password);
  if (!found) {
    throw new Error('Invalid email or password. Register a new learner account or check credentials.');
  }
  localStorage.setItem(LOCAL_CURRENT_USER_KEY, JSON.stringify(found.profile));
  return found.profile;
}

export async function logoutLearnerAccount(): Promise<void> {
  if (isFirebaseConfigured && auth) {
    await signOut(auth);
  }
  localStorage.removeItem(LOCAL_CURRENT_USER_KEY);
}

export async function resetLearnerPassword(email: string): Promise<string> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail) throw new Error('Enter your email address.');

  if (isFirebaseConfigured && auth) {
    await sendPasswordResetEmail(auth, cleanEmail);
    return `Password reset email sent to ${cleanEmail}.`;
  }
  return `Local preview mode: password reset instructions prepared for ${cleanEmail}.`;
}

export function getSavedLocalLearner(): LearnerProfile | null {
  try {
    const raw = localStorage.getItem(LOCAL_CURRENT_USER_KEY);
    return raw ? (JSON.parse(raw) as LearnerProfile) : null;
  } catch {
    return null;
  }
}

export async function updateLearnerProfile(
  uid: string,
  patch: Partial<LearnerProfile>
): Promise<LearnerProfile | null> {
  if (isFirebaseConfigured && auth?.currentUser && db && uid !== 'guest') {
    if (patch.displayName) {
      await updateProfile(auth.currentUser, { displayName: patch.displayName });
    }
    await setDoc(doc(db, 'users', uid), patch, { merge: true });
    const snap = await getDoc(doc(db, 'users', uid));
    return snap.exists() ? (snap.data() as LearnerProfile) : null;
  }

  const current = getSavedLocalLearner();
  if (!current) return null;
  const updated = { ...current, ...patch };
  localStorage.setItem(LOCAL_CURRENT_USER_KEY, JSON.stringify(updated));
  return updated;
}

export function computeUpdatedStreak(weeklyActivity: Record<string, number>): number {
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 30; i += 1) {
    const key = cursor.toISOString().slice(0, 10);
    if ((weeklyActivity[key] || 0) > 0) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else if (i === 0) {
      // Allow streak continuation from yesterday if nothing logged yet today
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function recordActivityToday(state: UserLearningState): UserLearningState {
  const today = getTodayKey();
  const nextWeekly = {
    ...state.weeklyActivity,
    [today]: (state.weeklyActivity[today] || 0) + 1,
  };
  return {
    ...state,
    weeklyActivity: nextWeekly,
    streakDays: computeUpdatedStreak(nextWeekly),
  };
}

export async function syncPublicJournalEntry(entry: JournalEntry): Promise<void> {
  // Update local community mirror
  try {
    const raw = localStorage.getItem(LOCAL_COMMUNITY_KEY);
    const list: JournalEntry[] = raw ? (JSON.parse(raw) as JournalEntry[]) : [];
    const filtered = list.filter((e) => e.id !== entry.id);
    if (entry.isPublic) filtered.unshift(entry);
    localStorage.setItem(LOCAL_COMMUNITY_KEY, JSON.stringify(filtered.slice(0, 50)));
  } catch {
    // ignore
  }

  if (isFirebaseConfigured && db && entry.userId !== 'guest') {
    const ref = doc(db, 'communityExperiences', entry.id);
    if (entry.isPublic) {
      await setDoc(ref, entry);
    } else {
      await deleteDoc(ref).catch(() => undefined);
    }
  }
}

export async function loadCommunityJournalEntries(): Promise<JournalEntry[]> {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(
        query(collection(db, 'communityExperiences'), where('isPublic', '==', true))
      );
      return snap.docs.map((d) => d.data() as JournalEntry);
    } catch {
      // fall through
    }
  }
  try {
    const raw = localStorage.getItem(LOCAL_COMMUNITY_KEY);
    return raw ? (JSON.parse(raw) as JournalEntry[]) : [];
  } catch {
    return [];
  }
}

export function listLocalLearnersForAdmin(): LearnerProfile[] {
  try {
    const raw = localStorage.getItem(LOCAL_USERS_KEY);
    const list: StoredLocalUser[] = raw ? (JSON.parse(raw) as StoredLocalUser[]) : [];
    return list.map((u) => u.profile);
  } catch {
    return [];
  }
}

export type { TopicReflectionResponse };
