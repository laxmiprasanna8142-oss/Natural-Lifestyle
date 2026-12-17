import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { DEFAULT_CATEGORIES, DEFAULT_GLOBAL_SETTINGS } from '../data/categories';
import {
  SEED_DAILY_WISDOM_TIPS,
  SEED_EXPERTS,
  SEED_INDIAN_FACTS,
} from '../data/seedExpertsAndFacts';
import { SEED_DAILY_TIPS, SEED_EXPERT_VIDEOS } from '../data/seedExtras';
import { SEED_TOPICS } from '../data/seedTopics';
import { db, isFirebaseConfigured } from '../lib/firebase';
import type {
  Category,
  DailyTip,
  ExpertProfile,
  ExpertVideo,
  GlobalPresentationSettings,
  HealthTopic,
  IndianFact,
} from '../types/health';

const LOCAL_KEYS = {
  CATEGORIES: 'nl_categories_v2',
  TOPICS: 'nl_topics_v4',
  SETTINGS: 'nl_settings_v3',
  VIDEOS: 'nl_videos_v1',
  TIPS: 'nl_daily_tips_v2',
  EXPERTS: 'nl_experts_v1',
  INDIAN_FACTS: 'nl_indian_facts_v1',
};

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
}

function normalizeTopics(
  rawTopics: HealthTopic[],
  categories: Category[]
): HealthTopic[] {
  const validCatIds = new Set(categories.map((c) => c.id));
  const catDomainMap = new Map(categories.map((c) => [c.id, c.domain]));
  return [...rawTopics]
    .map((topic) => {
      const normalizedCatId =
        topic.categoryId === 'healthy-lifestyle' || !validCatIds.has(topic.categoryId)
          ? 'preventive-healthcare'
          : topic.categoryId;
      return {
        ...topic,
        categoryId: normalizedCatId,
        domain: topic.domain ?? catDomainMap.get(normalizedCatId) ?? 'health',
      };
    })
    .sort((a, b) => a.order - b.order);
}

function reconcileSeedCatalog(
  loadedCategories: Category[],
  loadedTopics: HealthTopic[],
  loadedVideos: ExpertVideo[],
  loadedTips: DailyTip[],
  loadedExperts: ExpertProfile[],
  loadedFacts: IndianFact[]
) {
  const catMap = new Map(loadedCategories.map((c) => [c.id, c]));
  const addedCategories: Category[] = [];
  for (const cat of DEFAULT_CATEGORIES) {
    if (!catMap.has(cat.id)) {
      catMap.set(cat.id, cat);
      addedCategories.push(cat);
    }
  }
  const categories = [...catMap.values()].sort((a, b) => a.order - b.order);

  const topicMap = new Map(loadedTopics.map((t) => [t.id, t]));
  const upsertedTopics: HealthTopic[] = [];
  for (const seed of SEED_TOPICS) {
    const existing = topicMap.get(seed.id);
    if (!existing) {
      topicMap.set(seed.id, seed);
      upsertedTopics.push(seed);
    } else if (
      seed.id === 'sleep-five-simple-tips' &&
      (existing.slides.length < seed.slides.length || !existing.reflectionQuestions)
    ) {
      topicMap.set(seed.id, seed);
      upsertedTopics.push(seed);
    }
  }
  const topics = normalizeTopics([...topicMap.values()], categories);

  const vidMap = new Map(loadedVideos.map((v) => [v.id, v]));
  const addedVideos: ExpertVideo[] = [];
  for (const vid of SEED_EXPERT_VIDEOS) {
    if (!vidMap.has(vid.id)) {
      vidMap.set(vid.id, vid);
      addedVideos.push(vid);
    }
  }
  const videos = [...vidMap.values()];

  const tipMap = new Map(loadedTips.map((t) => [t.id, t]));
  const addedTips: DailyTip[] = [];
  for (const tip of [...SEED_DAILY_WISDOM_TIPS, ...SEED_DAILY_TIPS]) {
    if (!tipMap.has(tip.id)) {
      tipMap.set(tip.id, tip);
      addedTips.push(tip);
    }
  }
  const dailyTips = [...tipMap.values()];

  const expertMap = new Map(loadedExperts.map((e) => [e.id, e]));
  const addedExperts: ExpertProfile[] = [];
  for (const exp of SEED_EXPERTS) {
    if (!expertMap.has(exp.id)) {
      expertMap.set(exp.id, exp);
      addedExperts.push(exp);
    }
  }
  const experts = [...expertMap.values()];

  const factMap = new Map(loadedFacts.map((f) => [f.id, f]));
  const addedFacts: IndianFact[] = [];
  for (const fact of SEED_INDIAN_FACTS) {
    const existing = factMap.get(fact.id);
    if (!existing) {
      factMap.set(fact.id, fact);
      addedFacts.push(fact);
    } else if (
      fact.featuredVideoUrl &&
      (existing.featuredVideoUrl !== fact.featuredVideoUrl ||
        existing.featuredVideoTitle !== fact.featuredVideoTitle ||
        existing.featuredVideoAspect !== fact.featuredVideoAspect ||
        existing.questionHeading !== fact.questionHeading ||
        existing.shortSummary !== fact.shortSummary ||
        !existing.threeLayers ||
        !existing.verdictBreakdown)
    ) {
      factMap.set(fact.id, fact);
      addedFacts.push(fact);
    }
  }
  const indianFacts = [...factMap.values()];

  return {
    categories,
    topics,
    videos,
    dailyTips,
    experts,
    indianFacts,
    addedCategories,
    upsertedTopics,
    addedVideos,
    addedTips,
    addedExperts,
    addedFacts,
  };
}

export async function loadInitialData(): Promise<{
  categories: Category[];
  topics: HealthTopic[];
  settings: GlobalPresentationSettings;
  videos: ExpertVideo[];
  dailyTips: DailyTip[];
  experts: ExpertProfile[];
  indianFacts: IndianFact[];
  backendMode: 'firebase' | 'local';
}> {
  if (!isFirebaseConfigured || !db) {
    const existingCats = readLocal<Category[] | null>(LOCAL_KEYS.CATEGORIES, null);
    const existingTopics = readLocal<HealthTopic[] | null>(LOCAL_KEYS.TOPICS, null);
    const existingSettings = readLocal<GlobalPresentationSettings | null>(LOCAL_KEYS.SETTINGS, null);
    const existingVideos = readLocal<ExpertVideo[] | null>(LOCAL_KEYS.VIDEOS, null);
    const existingTips = readLocal<DailyTip[] | null>(LOCAL_KEYS.TIPS, null);
    const existingExperts = readLocal<ExpertProfile[] | null>(LOCAL_KEYS.EXPERTS, null);
    const existingFacts = readLocal<IndianFact[] | null>(LOCAL_KEYS.INDIAN_FACTS, null);

    const reconciled = reconcileSeedCatalog(
      existingCats ?? [],
      existingTopics ?? [],
      existingVideos ?? [],
      existingTips ?? [],
      existingExperts ?? [],
      existingFacts ?? []
    );
    const settings = existingSettings ?? DEFAULT_GLOBAL_SETTINGS;

    writeLocal(LOCAL_KEYS.CATEGORIES, reconciled.categories);
    writeLocal(LOCAL_KEYS.TOPICS, reconciled.topics);
    if (!existingSettings) writeLocal(LOCAL_KEYS.SETTINGS, settings);
    writeLocal(LOCAL_KEYS.VIDEOS, reconciled.videos);
    writeLocal(LOCAL_KEYS.TIPS, reconciled.dailyTips);
    writeLocal(LOCAL_KEYS.EXPERTS, reconciled.experts);
    writeLocal(LOCAL_KEYS.INDIAN_FACTS, reconciled.indianFacts);

    return {
      categories: reconciled.categories,
      topics: reconciled.topics,
      settings,
      videos: reconciled.videos,
      dailyTips: reconciled.dailyTips,
      experts: reconciled.experts,
      indianFacts: reconciled.indianFacts,
      backendMode: 'local',
    };
  }

  try {
    const [catSnap, topicSnap, settingsSnap, videoSnap, tipSnap, expSnap, factSnap] =
      await Promise.all([
        getDocs(query(collection(db, 'categories'), orderBy('order', 'asc'))),
        getDocs(query(collection(db, 'topics'), orderBy('order', 'asc'))),
        getDoc(doc(db, 'settings', 'global')),
        getDocs(collection(db, 'videos')),
        getDocs(collection(db, 'dailyTips')),
        getDocs(collection(db, 'experts')),
        getDocs(collection(db, 'indianFacts')),
      ]);

    const reconciled = reconcileSeedCatalog(
      catSnap.docs.map((d) => d.data() as Category),
      topicSnap.docs.map((d) => d.data() as HealthTopic),
      videoSnap.docs.map((d) => d.data() as ExpertVideo),
      tipSnap.docs.map((d) => d.data() as DailyTip),
      expSnap.docs.map((d) => d.data() as ExpertProfile),
      factSnap.docs.map((d) => d.data() as IndianFact)
    );

    if (
      reconciled.addedCategories.length > 0 ||
      reconciled.upsertedTopics.length > 0 ||
      reconciled.addedVideos.length > 0 ||
      reconciled.addedTips.length > 0 ||
      reconciled.addedExperts.length > 0 ||
      reconciled.addedFacts.length > 0
    ) {
      const batch = writeBatch(db);
      for (const cat of reconciled.addedCategories) {
        batch.set(doc(db, 'categories', cat.id), cat);
      }
      for (const t of reconciled.upsertedTopics) {
        batch.set(doc(db, 'topics', t.id), t);
      }
      for (const v of reconciled.addedVideos) {
        batch.set(doc(db, 'videos', v.id), v);
      }
      for (const tip of reconciled.addedTips) {
        batch.set(doc(db, 'dailyTips', tip.id), tip);
      }
      for (const exp of reconciled.addedExperts) {
        batch.set(doc(db, 'experts', exp.id), exp);
      }
      for (const f of reconciled.addedFacts) {
        batch.set(doc(db, 'indianFacts', f.id), f);
      }
      await batch.commit();
    }

    let settings = DEFAULT_GLOBAL_SETTINGS;
    if (settingsSnap.exists()) {
      settings = {
        ...DEFAULT_GLOBAL_SETTINGS,
        ...(settingsSnap.data() as Partial<GlobalPresentationSettings>),
      };
    } else {
      await setDoc(doc(db, 'settings', 'global'), settings);
    }

    return {
      categories: reconciled.categories,
      topics: reconciled.topics,
      settings,
      videos: reconciled.videos,
      dailyTips: reconciled.dailyTips,
      experts: reconciled.experts,
      indianFacts: reconciled.indianFacts,
      backendMode: 'firebase',
    };
  } catch (err) {
    console.warn('Firestore unavailable, falling back to local store:', err);
    const reconciled = reconcileSeedCatalog(
      readLocal(LOCAL_KEYS.CATEGORIES, DEFAULT_CATEGORIES),
      readLocal(LOCAL_KEYS.TOPICS, SEED_TOPICS),
      readLocal(LOCAL_KEYS.VIDEOS, SEED_EXPERT_VIDEOS),
      readLocal(LOCAL_KEYS.TIPS, [...SEED_DAILY_WISDOM_TIPS, ...SEED_DAILY_TIPS]),
      readLocal(LOCAL_KEYS.EXPERTS, SEED_EXPERTS),
      readLocal(LOCAL_KEYS.INDIAN_FACTS, SEED_INDIAN_FACTS)
    );
    const settings = readLocal(LOCAL_KEYS.SETTINGS, DEFAULT_GLOBAL_SETTINGS);
    return {
      categories: reconciled.categories,
      topics: reconciled.topics,
      settings,
      videos: reconciled.videos,
      dailyTips: reconciled.dailyTips,
      experts: reconciled.experts,
      indianFacts: reconciled.indianFacts,
      backendMode: 'local',
    };
  }
}

export async function saveTopicRecord(topic: HealthTopic, allTopics: HealthTopic[]): Promise<HealthTopic[]> {
  const updatedTopic: HealthTopic = {
    ...topic,
    slides: [...topic.slides].sort((a, b) => a.order - b.order),
    updatedAt: new Date().toISOString(),
  };

  const exists = allTopics.some((t) => t.id === updatedTopic.id);
  const nextTopics = (
    exists
      ? allTopics.map((t) => (t.id === updatedTopic.id ? updatedTopic : t))
      : [...allTopics, updatedTopic]
  ).sort((a, b) => a.order - b.order);

  writeLocal(LOCAL_KEYS.TOPICS, nextTopics);

  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'topics', updatedTopic.id), updatedTopic);
  }

  return nextTopics;
}

export async function deleteTopicRecord(topicId: string, allTopics: HealthTopic[]): Promise<HealthTopic[]> {
  const nextTopics = allTopics.filter((t) => t.id !== topicId);
  writeLocal(LOCAL_KEYS.TOPICS, nextTopics);

  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, 'topics', topicId));
  }

  return nextTopics;
}

export async function saveCategoryRecord(
  category: Category,
  allCategories: Category[]
): Promise<Category[]> {
  const exists = allCategories.some((c) => c.id === category.id);
  const nextCategories = (
    exists
      ? allCategories.map((c) => (c.id === category.id ? category : c))
      : [...allCategories, category]
  ).sort((a, b) => a.order - b.order);

  writeLocal(LOCAL_KEYS.CATEGORIES, nextCategories);

  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'categories', category.id), category);
  }

  return nextCategories;
}

export async function deleteCategoryRecord(
  categoryId: string,
  allCategories: Category[]
): Promise<Category[]> {
  const nextCategories = allCategories.filter((c) => c.id !== categoryId);
  writeLocal(LOCAL_KEYS.CATEGORIES, nextCategories);

  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, 'categories', categoryId));
  }

  return nextCategories;
}

export async function saveGlobalSettingsRecord(
  settings: GlobalPresentationSettings
): Promise<GlobalPresentationSettings> {
  writeLocal(LOCAL_KEYS.SETTINGS, settings);

  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'settings', 'global'), settings);
  }

  return settings;
}

export async function saveVideoRecord(
  video: ExpertVideo,
  allVideos: ExpertVideo[]
): Promise<ExpertVideo[]> {
  const exists = allVideos.some((v) => v.id === video.id);
  const next = exists
    ? allVideos.map((v) => (v.id === video.id ? video : v))
    : [video, ...allVideos];
  writeLocal(LOCAL_KEYS.VIDEOS, next);
  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'videos', video.id), video);
  }
  return next;
}

export async function deleteVideoRecord(
  videoId: string,
  allVideos: ExpertVideo[]
): Promise<ExpertVideo[]> {
  const next = allVideos.filter((v) => v.id !== videoId);
  writeLocal(LOCAL_KEYS.VIDEOS, next);
  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, 'videos', videoId));
  }
  return next;
}

export async function saveDailyTipRecord(
  tip: DailyTip,
  allTips: DailyTip[]
): Promise<DailyTip[]> {
  const exists = allTips.some((t) => t.id === tip.id);
  const next = exists ? allTips.map((t) => (t.id === tip.id ? tip : t)) : [tip, ...allTips];
  writeLocal(LOCAL_KEYS.TIPS, next);
  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'dailyTips', tip.id), tip);
  }
  return next;
}

export async function deleteDailyTipRecord(
  tipId: string,
  allTips: DailyTip[]
): Promise<DailyTip[]> {
  const next = allTips.filter((t) => t.id !== tipId);
  writeLocal(LOCAL_KEYS.TIPS, next);
  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, 'dailyTips', tipId));
  }
  return next;
}

export async function saveExpertRecord(
  expert: ExpertProfile,
  allExperts: ExpertProfile[]
): Promise<ExpertProfile[]> {
  const exists = allExperts.some((e) => e.id === expert.id);
  const next = exists
    ? allExperts.map((e) => (e.id === expert.id ? expert : e))
    : [expert, ...allExperts];
  writeLocal(LOCAL_KEYS.EXPERTS, next);
  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'experts', expert.id), expert);
  }
  return next;
}

export async function deleteExpertRecord(
  expertId: string,
  allExperts: ExpertProfile[]
): Promise<ExpertProfile[]> {
  const next = allExperts.filter((e) => e.id !== expertId);
  writeLocal(LOCAL_KEYS.EXPERTS, next);
  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, 'experts', expertId));
  }
  return next;
}

export async function saveIndianFactRecord(
  fact: IndianFact,
  allFacts: IndianFact[]
): Promise<IndianFact[]> {
  const exists = allFacts.some((f) => f.id === fact.id);
  const next = exists
    ? allFacts.map((f) => (f.id === fact.id ? fact : f))
    : [fact, ...allFacts];
  writeLocal(LOCAL_KEYS.INDIAN_FACTS, next);
  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'indianFacts', fact.id), fact);
  }
  return next;
}

export async function deleteIndianFactRecord(
  factId: string,
  allFacts: IndianFact[]
): Promise<IndianFact[]> {
  const next = allFacts.filter((f) => f.id !== factId);
  writeLocal(LOCAL_KEYS.INDIAN_FACTS, next);
  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, 'indianFacts', factId));
  }
  return next;
}
