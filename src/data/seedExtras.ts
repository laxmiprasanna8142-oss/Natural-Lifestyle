import type {
  DailyTip,
  ExpertVideo,
  HealthTopic,
  ReflectionQuestion,
} from '../types/health';

export const SEED_EXPERT_VIDEOS: ExpertVideo[] = [
  {
    id: 'vid-medschool-pomodoro',
    title: 'Pomodoro Technique for Students — How It Improves Focus',
    youtubeId: 'jlW8FxjHbeg',
    creatorName: 'Med School Insiders',
    creatorCredentials: 'Dr. Kevin Jubbal, M.D.',
    domain: 'study',
    categoryId: 'study-techniques',
    description:
      'Evidence-informed walkthrough of structured 25-minute focus intervals, intentional rest breaks, and avoiding cognitive burnout while studying.',
    relatedTopicId: 'pomodoro-technique',
    referenceNote:
      'Educational strategy demonstration. Adapt work/rest lengths to your personal energy and academic schedule.',
    addedAt: '2026-01-10T09:00:00Z',
  },
  {
    id: 'vid-drpal-fiber',
    title: 'Balanced Fiber & Whole-Food Grocery Choices',
    youtubeId: 'LnOnRKsn98A',
    creatorName: 'Dr. Pal Manickam',
    creatorCredentials: 'MD, Gastroenterologist',
    domain: 'health',
    categoryId: 'nutrition-diet',
    description:
      'Practical explanation of dietary fiber targets, minimally processed pantry staples, and everyday meal building for digestive and metabolic wellness.',
    relatedTopicId: 'nutrition-balanced-eating',
    referenceNote:
      'General nutrition education aligned with WHO and national dietary fiber guidance; consult a dietitian for medical diets.',
    addedAt: '2026-01-12T09:00:00Z',
  },
  {
    id: 'vid-drpal-metabolic',
    title: 'Understanding Metabolic Health, Visceral Fat & Prevention',
    youtubeId: 'lCqfy4-J9cY',
    creatorName: 'Dr. Pal Manickam',
    creatorCredentials: 'MD, Gastroenterologist',
    domain: 'health',
    categoryId: 'preventive-healthcare',
    description:
      'Clear breakdown of how lifestyle habits, hidden dietary sugars, and daily movement influence long-term blood glucose and metabolic resilience.',
    relatedTopicId: 'diabetes-lifestyle',
    referenceNote:
      'Informational awareness based on clinical lifestyle guidance. Routine screening and treatment require a licensed physician.',
    addedAt: '2026-01-14T09:00:00Z',
  },
  {
    id: 'vid-mayo-sleep',
    title: 'Understanding Sleep Architecture & Common Sleep Disruptions',
    youtubeId: 'L3DGtXo7JvI',
    creatorName: 'Mayo Clinic',
    creatorCredentials: 'Academic Medical Center',
    domain: 'health',
    categoryId: 'sleep-health',
    description:
      'Clinician discussion on recognizing disrupted sleep patterns, restorative rest cycles, and when persistent fatigue warrants medical evaluation.',
    relatedTopicId: 'sleep-five-simple-tips',
    referenceNote:
      'Medical institution educational resource (Mayo Clinic). Discuss chronic insomnia or snoring with your doctor.',
    addedAt: '2026-01-16T09:00:00Z',
  },
  {
    id: 'vid-teded-heart-disease',
    title: 'Understanding Heart Disease & Vascular Prevention',
    youtubeId: 'y5uNG-0_HpA',
    creatorName: 'TED-Ed (Cella Wright)',
    creatorCredentials: 'Peer-Reviewed Science Animation',
    domain: 'health',
    categoryId: 'heart-health',
    description:
      'Animated visual explanation of cardiovascular physiology, arterial plaque progression, and why everyday lifestyle choices protect heart health.',
    relatedTopicId: 'heart-awareness',
    referenceNote:
      'Educational biology overview; complements WHO & CDC cardiovascular prevention guidelines.',
    addedAt: '2026-01-18T09:00:00Z',
  },
  {
    id: 'vid-teded-mental-health',
    title: 'Understanding Emotional Regulation & Mental Wellness',
    youtubeId: 'o5S5YWSfoK4',
    creatorName: 'TED-Ed (Dr. Anees Bahji)',
    creatorCredentials: 'MD, Psychiatrist & Researcher',
    domain: 'health',
    categoryId: 'mental-wellness',
    description:
      'Compassionate, stigma-free explanation of emotional regulation, stress responses, and why evidence-based support makes recovery achievable.',
    relatedTopicId: 'mental-wellness-habits',
    referenceNote:
      'Educational overview. If experiencing persistent distress, seek care from a qualified mental health professional.',
    addedAt: '2026-01-20T09:00:00Z',
  },
];

export const SEED_DAILY_TIPS: DailyTip[] = [
  {
    id: 'tip-health-hydration-morning',
    domain: 'health',
    title: 'Start with a glass of water & daylight',
    summary:
      'Drinking a glass of plain water and stepping into natural morning light within 30 minutes of waking helps anchor circadian rhythm and alertness.',
    whyItMatters:
      'CDC and sleep medicine guidance highlights morning light exposure as a primary cue that improves nighttime sleep onset.',
    howToImplement:
      'Place a filled glass beside your desk and open your curtains right after waking up before checking phone notifications.',
    relatedTopicId: 'sleep-five-simple-tips',
  },
  {
    id: 'tip-study-pomodoro-start',
    domain: 'study',
    title: 'Use a 5-minute threshold to beat procrastination',
    summary:
      'Commit to working on a tough assignment for just one 25-minute Pomodoro block with notifications silenced.',
    whyItMatters:
      'Task initiation friction is often harder than the work itself; short bounded sprints reduce overwhelm and sustain focus.',
    howToImplement:
      'Put your phone in another room, write one clear sub-goal on paper, and start a 25-minute timer.',
    relatedTopicId: 'pomodoro-technique',
  },
  {
    id: 'tip-health-20-20-20',
    domain: 'health',
    title: 'Give your eyes the 20-20-20 reset',
    summary:
      'Every 20 minutes of close screen reading, look at an object at least 20 feet away for 20 seconds and blink gently.',
    whyItMatters:
      'Ophthalmology guidance notes that sustained near focus lowers blink rate and fatigues ciliary focusing muscles.',
    howToImplement:
      'Pair your eye break with the end of every study timer or water sip.',
    relatedTopicId: 'eye-health-essentials',
  },
  {
    id: 'tip-study-active-recall',
    domain: 'study',
    title: 'Close the book and recall 3 key ideas',
    summary:
      'After finishing a chapter or lecture, write down three core takeaways from memory before checking your notes.',
    whyItMatters:
      'Cognitive learning research shows active retrieval strengthens long-term memory pathways far more effectively than passive re-reading.',
    howToImplement:
      'Keep a blank scratch sheet next to your textbook and jot 3 bullet points at the end of each block.',
    relatedTopicId: 'active-recall-spaced-repetition',
  },
];

export function getReflectionQuestionsForTopic(topic: HealthTopic): ReflectionQuestion[] {
  if (topic.reflectionQuestions && topic.reflectionQuestions.length > 0) {
    return topic.reflectionQuestions;
  }

  if (topic.domain === 'study') {
    return [
      {
        id: `${topic.id}-q1`,
        prompt: `How familiar were you with "${topic.title}" before today's session?`,
        type: 'choice',
        options: [
          'Completely new to me',
          'Heard of it, rarely applied it',
          'Already use parts of it in my routine',
        ],
      },
      {
        id: `${topic.id}-q2`,
        prompt: 'Which obstacle most often interrupts this study habit for you?',
        type: 'choice',
        options: [
          'Digital distractions (phone / tabs)',
          'Low energy or poor sleep',
          'Unclear starting plan or overwhelm',
          'Time crunch before deadlines',
        ],
      },
      {
        id: `${topic.id}-q3`,
        prompt: 'What is one concrete adjustment you want to try in your next study block?',
        type: 'text',
      },
    ];
  }

  return [
    {
      id: `${topic.id}-q1`,
      prompt: `Did you already practice any habits from "${topic.title}" in your daily routine?`,
      type: 'choice',
      options: [
        'Yes, consistently most days',
        'Sometimes, when my schedule allows',
        'No — this introduced new practical ideas',
      ],
    },
    {
      id: `${topic.id}-q2`,
      prompt: 'Which daily barrier makes this healthy habit hardest to maintain?',
      type: 'choice',
      options: [
        'Busy work or study schedule',
        'Late screen use or irregular hours',
        'Forgetting during the day',
        'Lack of a structured routine',
      ],
    },
    {
      id: `${topic.id}-q3`,
      prompt: 'Share one small, realistic step you feel comfortable trying this week:',
      type: 'text',
    },
  ];
}
