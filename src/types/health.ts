export type SlideLayoutType =
  | 'intro'
  | 'educational'
  | 'explainer'
  | 'action'
  | 'myth_fact'
  | 'did_you_know'
  | 'habit'
  | 'knowledge_check'
  | 'references';

export type SlideTemplateId =
  | 'auto'
  | 'aurora_hero'
  | 'split_showcase'
  | 'bento_grid'
  | 'timeline_flow'
  | 'comparison_duel'
  | 'spotlight_orb'
  | 'checklist_cards'
  | 'quiz_cinema';

export type SlideTransitionEffect =
  | 'auto'
  | 'push'
  | 'zoom'
  | 'cube'
  | 'curtain'
  | 'dissolve'
  | 'parallax';

export type LearningDomain = 'health' | 'study';
export type TipDomain = 'health' | 'study' | 'lifestyle';
export type ThemePreference = 'light' | 'dark' | 'system';

export type IndianFactCategory =
  | 'traditional_practices'
  | 'food_nutrition'
  | 'everyday_lifestyle'
  | 'history_knowledge'
  | 'scientific_facts';

export type ReminderCategory = 'health' | 'study' | 'lifestyle';

export type IllustrationKey =
  | 'sleep'
  | 'schedule'
  | 'caffeine'
  | 'screen'
  | 'relaxation'
  | 'environment'
  | 'vitality'
  | 'heart'
  | 'liver'
  | 'nutrition'
  | 'hydration'
  | 'mental'
  | 'fitness'
  | 'exercise'
  | 'lifestyle'
  | 'women'
  | 'preventive'
  | 'workplace'
  | 'eye'
  | 'hygiene'
  | 'study'
  | 'pomodoro'
  | 'focus'
  | 'exam'
  | 'memory';

export interface Category {
  id: string;
  name: string;
  slug: string;
  domain?: LearningDomain;
  description: string;
  icon: string;
  accentColor: 'blue' | 'teal' | 'green' | 'sky';
  order: number;
  isDefault?: boolean;
}

export interface ExplainerModule {
  complexTerm: string;
  simpleMeaning: string;
  howItWorks: string;
}

export interface MythFactModule {
  myth: string;
  fact: string;
  clinicalNote?: string;
}

export interface DidYouKnowModule {
  fact: string;
  source: string;
}

export interface HealthyHabitModule {
  title: string;
  step: string;
  benefit: string;
}

export interface KnowledgeCheckModule {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type AnimationStyle =
  | 'cinematic_gsap'
  | 'video_loop'
  | 'lottie_motion'
  | 'medical_cutaway';

export type StoryScenePreset =
  | 'sleep_woman_laptop'
  | 'sleep_late_phone'
  | 'sleep_clock_struggle'
  | 'sleep_caffeine_meal'
  | 'sleep_phone_lights_off'
  | 'sleep_relax_breathing'
  | 'sleep_peaceful_bedroom'
  | 'sleep_brain_recovery'
  | 'sleep_wake_refreshed'
  | 'sleep_posture_ranking'
  | 'nutrition_balanced_plate'
  | 'eye_20_20_20'
  | 'fitness_movement'
  | 'hygiene_routine'
  | 'study_pomodoro_timer'
  | 'study_focus_mode'
  | 'study_exam_schedule'
  | 'study_memory_map'
  | 'stomach_discomfort'
  | 'liver_it_office'
  | 'medical_doctor_guidance'
  | 'generic_wellness';

export interface AnimationCue {
  id: string;
  triggerPhrase?: string;
  atSec?: number;
  action: string;
  label: string;
}

export interface StorySceneConfig {
  preset: StoryScenePreset;
  animationStyle: AnimationStyle;
  sceneTitle: string;
  sceneDescription: string;
  characters: string[];
  environment: string;
  cameraMotion?: 'zoom_in' | 'zoom_out' | 'pan_left' | 'pan_right' | 'gentle_float';
  videoUrl?: string;
  lottieUrl?: string;
  characterImageUrl?: string;
  backgroundImageUrl?: string;
  cues?: AnimationCue[];
}

export interface VoiceSettings {
  stability: number;
  similarityBoost: number;
  style: number;
  volume: number;
}

export interface Slide {
  id: string;
  order: number;
  layoutType: SlideLayoutType;
  templateId?: SlideTemplateId;
  transitionEffect?: SlideTransitionEffect;
  title: string;
  subtitle?: string;
  summary: string;
  keyPoints: string[];
  practicalTip?: string;
  illustrationKey?: IllustrationKey;
  imageUrl?: string;
  narrationScript: string;
  humanAudioUrl?: string;
  humanAudioLabel?: string;
  durationFallbackSec: number;
  storyScene?: StorySceneConfig;
  explainer?: ExplainerModule;
  mythFact?: MythFactModule;
  didYouKnow?: DidYouKnowModule;
  habitOfDay?: HealthyHabitModule;
  knowledgeCheck?: KnowledgeCheckModule;
}

export interface MedicalReference {
  title: string;
  organization: string;
  url?: string;
  year?: string;
}

export interface TopicAttachment {
  id: string;
  name: string;
  type: 'image' | 'document' | 'video' | 'lottie' | 'audio';
  url: string;
  uploadedAt: string;
  extractedText?: string;
}

export interface ReflectionQuestion {
  id: string;
  prompt: string;
  type: 'choice' | 'text';
  options?: string[];
}

export interface HealthTopic {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  domain?: LearningDomain;
  categoryId: string;
  status: 'draft' | 'published';
  featured: boolean;
  order: number;
  voiceId: string;
  narrationSpeed: number;
  voiceSettings?: VoiceSettings;
  transitionDelaySec: number;
  slides: Slide[];
  reflectionQuestions?: ReflectionQuestion[];
  references: MedicalReference[];
  attachments?: TopicAttachment[];
  disclaimer: string;
  reviewedBy?: string;
  flaggedForReview?: boolean;
  reviewNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExpertVideo {
  id: string;
  title: string;
  youtubeId: string;
  creatorName: string;
  creatorCredentials?: string;
  domain: LearningDomain;
  categoryId: string;
  description: string;
  relatedTopicId?: string;
  referenceNote: string;
  addedAt: string;
}

export interface DailyTip {
  id: string;
  domain: TipDomain;
  categoryTag?: string;
  title: string;
  summary: string;
  whyItMatters: string;
  howToImplement: string;
  expectedBenefits?: string;
  relatedTopicId?: string;
  scheduledDate?: string;
}

export interface ExpertQuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface ExpertProfile {
  id: string;
  name: string;
  areaOfExpertise: string;
  category: 'health' | 'study';
  credentials: string;
  photoUrl?: string;
  accentTone: 'emerald' | 'sky' | 'teal' | 'amber';
  shortIntro: string;
  importantTips: string[];
  keyTakeaways: string[];
  videos: Array<{
    title: string;
    youtubeId: string;
    sourceUrl: string;
  }>;
  lesson: {
    introduction: string;
    importantAdvice: string;
    whyItWorks: string;
    practicalImplementation: string[];
    quiz: ExpertQuizQuestion[];
  };
}

export type IndianStorySceneKind =
  | 'tulsi_courtyard_water'
  | 'tulsi_child_curious'
  | 'tulsi_grandma_story'
  | 'tulsi_molecules'
  | 'diya_dusk_home'
  | 'diya_circadian_amber'
  | 'rangoli_threshold'
  | 'rangoli_geometry_nature'
  | 'footwear_threshold'
  | 'footwear_microbes_shield'
  | 'bell_temple_arch'
  | 'bell_acoustics_focus'
  | 'sankranti_kites_sun'
  | 'sankranti_sesame_jaggery'
  | 'curd_thali'
  | 'curd_probiotics'
  | 'turmeric_spice_box'
  | 'turmeric_piperine'
  | 'millets_harvest'
  | 'millets_nutrition_bars'
  | 'idli_steam_kitchen'
  | 'fermentation_bubbles'
  | 'chaas_earthen_pot'
  | 'morning_sun_terrace'
  | 'afternoon_nap_meal'
  | 'seasonal_monsoon_plates'
  | 'math_zero_scroll'
  | 'ayurveda_herbal_manuscript'
  | 'stepwell_baoli_cutaway'
  | 'nalanda_scholars_hall'
  | 'brain_synapse_memory'
  | 'rem_dream_nightscape'
  | 'music_focus_waves'
  | 'forgetting_curve_graph'
  | 'evidence_scale'
  | 'takeaway_lantern';

export interface IndianStoryScene {
  id: string;
  sceneNumber: number;
  heading: string;
  caption: string;
  dialogue?: Array<{ speaker: string; line: string }>;
  narrationText: string;
  visualKind: IndianStorySceneKind;
  environmentLabel: string;
  durationSec: number;
}

export interface IndianFactVideo {
  title: string;
  creatorName: string;
  youtubeId: string;
  sourceUrl: string;
  note?: string;
}

export interface IndianFactVerdictRow {
  label: string;
  rating: string;
  tone: 'emerald' | 'teal' | 'amber' | 'rose';
}

export interface IndianFact {
  id: string;
  category: IndianFactCategory;
  questionHeading: string;
  shortSummary: string;
  detailedExplanation: string;
  backgroundContext: string;
  traditionalBelief: string;
  verifiedEvidence: string;
  evidenceClassification: 'Scientifically Verified' | 'Historically Documented' | 'Cultural Tradition + Partial Evidence' | 'Cultural / Symbolic Tradition';
  takeaway: string;
  featuredVideoUrl?: string;
  featuredVideoTitle?: string;
  featuredVideoAspect?: 'portrait' | 'landscape';
  threeLayers?: Array<{
    layer: string;
    highlights: string[];
  }>;
  verdictBreakdown?: IndianFactVerdictRow[];
  references: Array<{
    title: string;
    organization: string;
    url: string;
  }>;
  illustrationKey?: IllustrationKey;
  storyScenes?: IndianStoryScene[];
  videos?: IndianFactVideo[];
}

export interface ReminderHistoryEntry {
  action: 'created' | 'completed' | 'snoozed' | 'triggered' | 'updated';
  at: string;
  note?: string;
}

export interface ReminderItem {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: ReminderCategory;
  scheduledDateTime: string;
  repeat: 'none' | 'daily' | 'weekly' | 'custom';
  customDays?: number[];
  enabled: boolean;
  status: 'pending' | 'completed' | 'snoozed';
  snoozedUntil?: string;
  lastTriggeredAt?: string;
  history: ReminderHistoryEntry[];
  createdAt: string;
}

export interface TopicQuizAttempt {
  topicId: string;
  topicTitle: string;
  score: number;
  total: number;
  percentage: number;
  updatedAt: string;
}

export interface TopicReflectionResponse {
  topicId: string;
  topicTitle: string;
  domain: LearningDomain;
  answers: Record<string, string>;
  completionPct: number;
  updatedAt: string;
  history: Array<{ updatedAt: string; answers: Record<string, string> }>;
}

export interface JournalEntry {
  id: string;
  userId: string;
  userDisplayName?: string;
  topicId?: string;
  topicTitle: string;
  domain: LearningDomain;
  learned: string;
  alreadyFollowing: string;
  changesNoticed: string;
  difficulties: string;
  improvements: string;
  freeNote?: string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface HabitCheckItem {
  id: string;
  label: string;
  category?: 'water' | 'sleep' | 'exercise' | 'study' | 'reading' | 'meditation' | 'screen_break' | 'eating';
  domain: TipDomain;
  completedDates: string[];
}

export interface LearnerProfile {
  uid: string;
  email: string;
  displayName: string;
  role: 'learner' | 'admin';
  createdAt: string;
  reducedMotion?: boolean;
}

export interface UserLearningState {
  completedTopicIds: string[];
  inProgressTopics: Record<string, number>;
  reflections: Record<string, TopicReflectionResponse>;
  quizAttempts: Record<string, TopicQuizAttempt>;
  journalEntries: JournalEntry[];
  watchedVideoIds: string[];
  favoriteFactIds: string[];
  savedTipIds: string[];
  reminders: ReminderItem[];
  notificationPermissionAsked?: boolean;
  habits: HabitCheckItem[];
  streakDays: number;
  weeklyActivity: Record<string, number>;
}

export interface GlobalPresentationSettings {
  continuousMode: boolean;
  loopAllTopics: boolean;
  showProgressBar: boolean;
  showSentenceHighlight: boolean;
  enableSpeechFallback: boolean;
  ambientChime?: boolean;
  defaultVoiceId: string;
  defaultSpeed: number;
  defaultVoiceSettings?: VoiceSettings;
  defaultTransitionDelaySec: number;
}

export interface VoiceOption {
  id: string;
  name: string;
  accent: string;
  tone: string;
  description: string;
}

export interface SentenceTimestamp {
  sentence: string;
  startSec: number;
  endSec: number;
}

export interface NarrationPayload {
  source: 'human_recording' | 'elevenlabs' | 'speech_synthesis' | 'none';
  audioUrl?: string;
  durationSec?: number;
  sentenceTimings?: SentenceTimestamp[];
  error?: string;
}
