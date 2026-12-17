import type {
  DailyTip,
  ExpertProfile,
  ExpertQuizQuestion,
  HealthTopic,
  IndianFact,
  ReminderCategory,
} from '../types/health';

export const SEED_EXPERTS: ExpertProfile[] = [
  {
    id: 'exp-dr-pal',
    name: 'Dr. Pal Manickam',
    areaOfExpertise: 'Gut Health, Nutrition & Metabolic Wellness',
    category: 'health',
    credentials: 'MD, Board-Certified Gastroenterologist',
    photoUrl: 'https://i.ytimg.com/vi/LnOnRKsn98A/hqdefault.jpg',
    accentTone: 'emerald',
    shortIntro:
      'Gastroenterologist & public educator known for making gut microbiome care, fiber targets, and practical nutrition easy to understand.',
    importantTips: [
      'Aim for diverse dietary fiber from whole vegetables, lentils, fruits, and grains.',
      'Finish dinner a couple of hours before bedtime when practical to aid digestive comfort.',
      'Limit hidden added sugars and ultra-processed snacks for steadier metabolic health.',
    ],
    keyTakeaways: [
      'Gut bacteria thrive on varied plant fiber rather than restrictive crash cleanses.',
      'Consistent meal timing and hydration ease bloating and reflux.',
      'Sustainable everyday habits outperform temporary diet extremes.',
    ],
    videos: [
      {
        title: 'Balanced Fiber & Whole-Food Grocery Choices',
        youtubeId: 'LnOnRKsn98A',
        sourceUrl: 'https://www.youtube.com/watch?v=LnOnRKsn98A',
      },
      {
        title: 'Understanding Metabolic Health & Hidden Fat',
        youtubeId: 'lCqfy4-J9cY',
        sourceUrl: 'https://www.youtube.com/watch?v=lCqfy4-J9cY',
      },
    ],
    lesson: {
      introduction:
        'Digestive wellness and metabolic balance start with everyday food choices rather than expensive detox supplements. Understanding fiber, satiety, and hidden sugars helps prevent lifestyle-driven fatty liver and sluggishness.',
      importantAdvice:
        'Build meals around minimally processed vegetables, pulses, whole grains, and fermented foods while checking nutrition labels for added sugars and excess refined oils.',
      whyItWorks:
        'Soluble and insoluble fibers slow glucose spikes, feed beneficial gut microbes that produce protective short-chain fatty acids, and naturally promote fullness without calorie obsession.',
      practicalImplementation: [
        'Add one extra cup of colorful vegetables or legumes to lunch today.',
        'Leave a calm 2–3 hour gap between evening dinner and lying flat to sleep.',
        'Swap one sweetened drink or packaged snack for plain water, chaas, or whole fruit.',
      ],
      quiz: [
        {
          id: 'exp-pal-q1',
          question: 'Why does dietary fiber from whole foods support long-term metabolic health?',
          options: [
            'It slows carbohydrate absorption and nourishes beneficial gut microbes',
            'It turns all dietary protein into pure energy immediately',
            'It completely replaces the need for drinking water',
            'It works only if consumed after midnight',
          ],
          correctIndex: 0,
          explanation:
            'Dietary fiber moderates blood sugar spikes, improves satiety, and feeds beneficial gut bacteria.',
        },
        {
          id: 'exp-pal-q2',
          question: 'Which approach best reflects evidence-based liver and gut care?',
          options: [
            'Drinking expensive 3-day detox teas every Monday',
            'Consistent whole-food nutrition, physical activity, and modest meal portions',
            'Skipping breakfast while consuming sugary sodas',
            'Taking unprescribed herbal cleanses',
          ],
          correctIndex: 1,
          explanation:
            'A healthy liver detoxifies naturally; balanced whole foods and regular movement protect it best.',
        },
      ],
    },
  },
  {
    id: 'exp-hansaji',
    name: 'Dr. Hansaji Yogendra',
    areaOfExpertise: 'Yoga, Pranayama & Holistic Wellbeing',
    category: 'health',
    credentials: 'Director, The Yoga Institute (Mumbai)',
    photoUrl: 'https://i.ytimg.com/vi/YFLGvOl479Y/hqdefault.jpg',
    accentTone: 'teal',
    shortIntro:
      'Classical yoga teacher and author specializing in accessible breathwork, calm posture, stress balance, and mindful daily routines.',
    importantTips: [
      'Practise slow, gentle breathwork (such as equal breathing or Bhramari) when stressed.',
      'Maintain regular wake, meal, and wind-down times for emotional steadiness.',
      'Begin gently within physical comfort rather than forcing extreme flexibility.',
    ],
    keyTakeaways: [
      'Five minutes of slow breathing can noticeably settle reactive nervous system tension.',
      'Yoga encompasses posture, calm breathing, ethical living, and restorative rest.',
      'Gentle consistency protects joints and steadies everyday mood.',
    ],
    videos: [
      {
        title: '5 Minute Pranayama | Instant Mind Calmness | Dr. Hansaji',
        youtubeId: 'YFLGvOl479Y',
        sourceUrl: 'https://www.youtube.com/watch?v=YFLGvOl479Y',
      },
    ],
    lesson: {
      introduction:
        'Chronic rush leaves both students and adults holding tension in shallow chest breathing and stiff shoulders. Classical pranayama offers safe, brief physiological resets.',
      importantAdvice:
        'Sit upright comfortably, soften your shoulders, and lengthen slow nasal breaths—pairing simple stretches with quiet relaxation each day.',
      whyItWorks:
        'Slow diaphragmatic and humming exhalations stimulate vagal nerve tone and help shift autonomic balance away from fight-or-flight toward calm parasympathetic recovery.',
      practicalImplementation: [
        'Take a 5-minute seated breathing pause midway through your afternoon study or work block.',
        'Practise calm nasal inhales for 4 counts and unhurried exhales for 4–6 counts.',
        'Stop any stretch immediately if joint pain or dizziness appears.',
      ],
      quiz: [
        {
          id: 'exp-han-q1',
          question: 'How does slow, unhurried exhalation during pranayama support stress relief?',
          options: [
            'It raises adrenaline sharply for sprints',
            'It encourages parasympathetic calm and helps slow reactive heart rate',
            'It stops oxygen from reaching the brain',
            'It requires two hours of advanced headstands first',
          ],
          correctIndex: 1,
          explanation:
            'Gentle, lengthened exhalations engage the parasympathetic rest-and-digest response safely.',
        },
        {
          id: 'exp-han-q2',
          question: 'What is the safest guideline when starting gentle yoga stretches at home?',
          options: [
            'Force muscles past sharp pain to progress faster',
            'Move gradually within comfortable range and pair movement with steady breathing',
            'Hold your breath tightly throughout every posture',
            'Only practise right after a heavy banquet',
          ],
          correctIndex: 1,
          explanation:
            'Respecting body boundaries with smooth breath prevents strain and builds sustainable mobility.',
        },
      ],
    },
  },
  {
    id: 'exp-huberman',
    name: 'Dr. Andrew Huberman',
    areaOfExpertise: 'Neuroscience, Sleep & Circadian Focus',
    category: 'health',
    credentials: 'Ph.D., Neuroscientist & Educator',
    photoUrl: 'https://i.ytimg.com/vi/RTgJSQtvo88/hqdefault.jpg',
    accentTone: 'sky',
    shortIntro:
      'Neuroscientist sharing accessible behavioral protocols on daylight exposure, sleep architecture, alertness, and focus.',
    importantTips: [
      'Step outside for natural morning light within 30–60 minutes of waking (without staring at the sun).',
      'Keep bedrooms cool, dark, and calm while dimming overhead lights late at night.',
      'Be mindful of late-afternoon caffeine timing so deep nighttime sleep stays intact.',
    ],
    keyTakeaways: [
      'Outdoor morning daylight is far brighter than indoor bulbs and anchors circadian timing.',
      'Evening bright screens and overhead LEDs signal daytime alertness to retinal pathways.',
      'Temperature cooling aids sleep onset naturally.',
    ],
    videos: [
      {
        title: 'Essentials: Sleep Toolkit for Optimizing Sleep & Sleep-Wake Timing',
        youtubeId: 'RTgJSQtvo88',
        sourceUrl: 'https://www.youtube.com/watch?v=RTgJSQtvo88',
      },
    ],
    lesson: {
      introduction:
        'Sleep and daytime alertness are governed largely by light cues reaching specialized retinal cells that calibrate our internal 24-hour circadian clock.',
      importantAdvice:
        'Get outdoor daylight shortly after waking—even on cloudy days—and dim bright indoor and phone light in the final hour before bedtime.',
      whyItWorks:
        'Natural morning light triggers healthy morning cortisol alertness and starts an internal biological timer that supports evening melatonin onset roughly 14–16 hours later.',
      practicalImplementation: [
        'Spend 5–15 minutes outdoors (or on an open balcony) in morning daylight rather than behind closed curtains.',
        'Avoid bright overhead white ceiling lights after 10 PM.',
        'Use warm dim lamps and keep caffeine earlier in the day.',
      ],
      quiz: [
        {
          id: 'exp-hub-q1',
          question: 'Why is stepping outdoors in the morning preferred over staying under indoor bulbs for circadian alignment?',
          options: [
            'Outdoor daylight provides dramatically higher light intensity even on cloudy days',
            'Indoor lamps block vitamin C digestion completely',
            'Outdoor air removes all need for sleep',
            'Glass windows double melatonin levels',
          ],
          correctIndex: 0,
          explanation:
            'Outdoor daylight delivers orders of magnitude more lux than typical home lighting to set the circadian clock.',
        },
        {
          id: 'exp-hub-q2',
          question: 'Which nighttime lighting habit protects natural melatonin onset?',
          options: [
            'Using bright blue-white overhead LEDs in bed until midnight',
            'Lowering overhead light brightness and using warm, dim lighting in the evening',
            'Drinking espresso right before brushing teeth',
            'Sleeping with room heaters turned up high',
          ],
          correctIndex: 1,
          explanation:
            'Dim, low-angle warm lighting avoids suppressing melatonin production before rest.',
        },
      ],
    },
  },
  {
    id: 'exp-dr-mike',
    name: 'Dr. Mikhail Varshavski (Doctor Mike)',
    areaOfExpertise: 'Family Medicine & Preventive Health Literacy',
    category: 'health',
    credentials: 'DO, Board-Certified Family Physician',
    photoUrl: 'https://i.ytimg.com/vi/h5-DGt0-kos/hqdefault.jpg',
    accentTone: 'sky',
    shortIntro:
      'Practicing family medicine physician advocating practical preventive check-ups, calm evening routines, and debunking online health myths.',
    importantTips: [
      'Question extreme social-media trend diets and prioritize balanced daily nutrition.',
      'Build a relaxing evening wind-down routine instead of working late in bed.',
      'Maintain a relationship with a primary care doctor for routine preventive screenings.',
    ],
    keyTakeaways: [
      'Preventive care catches risks quietly long before symptoms feel urgent.',
      'Consistency in sleep, movement, and stress decompression beats viral hacks.',
      'Individual medical symptoms deserve personalized clinical evaluation.',
    ],
    videos: [
      {
        title: 'My Healthy Night Time Routine | Doctor Mike',
        youtubeId: 'h5-DGt0-kos',
        sourceUrl: 'https://www.youtube.com/watch?v=h5-DGt0-kos',
      },
    ],
    lesson: {
      introduction:
        'Social media is filled with dramatic miracle cures. Family medicine emphasizes critical thinking, balanced fundamentals, and routine check-ups.',
      importantAdvice:
        'Anchor your evenings with simple decompression—tidying up, stepping away from harsh work screens, and prioritizing 7–9 hours of sleep—while bringing persistent symptoms to a doctor.',
      whyItWorks:
        'Primary care prevention combines realistic home habits with periodic screenings (blood pressure, cholesterol, metabolic markers) grounded in clinical evidence.',
      practicalImplementation: [
        'Write down any lingering health questions ahead of your next clinic visit.',
        'Evaluate viral wellness claims by checking peer-reviewed institutions like CDC, WHO, or NHS.',
        'Reserve the final 30 minutes before bed for quiet, non-work wind-down.',
      ],
      quiz: [
        {
          id: 'exp-mike-q1',
          question: 'What is the smartest first step when evaluating a dramatic health trend online?',
          options: [
            'Immediately follow extreme rules without checking credentials',
            'Verify whether reputable medical institutions support it and consult a physician for personal concerns',
            'Replace prescribed medications with viral trends',
            'Assume all popular hashtags are peer-reviewed',
          ],
          correctIndex: 1,
          explanation:
            'Checking evidence from established medical bodies and discussing personal needs with clinicians protects safety.',
        },
        {
          id: 'exp-mike-q2',
          question: 'Why does primary care encourage routine preventive check-ups even when feeling fine?',
          options: [
            'Quiet markers like blood pressure or glucose changes rarely cause early pain',
            'Check-ups only happen during emergencies',
            'They replace daily physical activity',
            'They are meant strictly for elite athletes',
          ],
          correctIndex: 0,
          explanation:
            'Many cardiovascular and metabolic risks develop silently, making early routine checks high value.',
        },
      ],
    },
  },
  {
    id: 'exp-ali-abdaal',
    name: 'Ali Abdaal',
    areaOfExpertise: 'Evidence-Based Study Techniques & Feel-Good Productivity',
    category: 'study',
    credentials: 'Cambridge Medical Graduate & Educator',
    photoUrl: 'https://i.ytimg.com/vi/fDbxPVn02VU/hqdefault.jpg',
    accentTone: 'emerald',
    shortIntro:
      'Educator and author focused on replacing passive re-reading with Active Recall, Spaced Repetition, and calm, enjoyable study systems.',
    importantTips: [
      'Convert class objectives or textbook headings into self-test questions instead of passive highlighting.',
      'Use "blurting": close the book, write everything you recall, then check missed gaps in another ink color.',
      'Make study sessions feel energizing rather than punitive.',
    ],
    keyTakeaways: [
      'Passive re-reading creates an illusion of competence without real exam recall.',
      'Testing yourself forces neural retrieval pathways to strengthen rapidly.',
      'Spacing quick reviews beats exhausting marathon cramming.',
    ],
    videos: [
      {
        title: 'How my friend ranked 1st at Medical School - The Active Recall Framework',
        youtubeId: 'fDbxPVn02VU',
        sourceUrl: 'https://www.youtube.com/watch?v=fDbxPVn02VU',
      },
    ],
    lesson: {
      introduction:
        'Many dedicated students spend hours highlighting pages yet still freeze during exams. The shift from passive consumption to active retrieval changes everything.',
      importantAdvice:
        'Spend most of your revision time retrieving answers from scratch—through question banks, blank-page blurting, and spaced flashcards.',
      whyItWorks:
        'Cognitive research (including Dunlosky et al.) shows that effortful retrieval strengthens synaptic pathways far more effectively than re-reading familiar lines.',
      practicalImplementation: [
        'After reading 4 pages, close the book and write 5 bullet points from memory.',
        'Turn syllabus bullet points into toggleable questions for review Days 1, 3, and 7.',
        'Keep one study block light and structured with a 25/5 timer.',
      ],
      quiz: [
        {
          id: 'exp-ali-q1',
          question: 'What is "blurting" in active recall studying?',
          options: [
            'Highlighting every paragraph in neon ink twice',
            'Closing your notes, writing everything you remember on blank paper, then checking gaps',
            'Listening to lectures while browsing social media',
            'Copying the glossary verbatim five times',
          ],
          correctIndex: 1,
          explanation:
            'Writing from blank memory immediately reveals what you truly know versus what you merely recognize.',
        },
        {
          id: 'exp-ali-q2',
          question: 'Why does passive re-reading trick students before tests?',
          options: [
            'Recognizing familiar words feels smooth (illusion of competence) without building independent recall',
            'Books erase ink overnight',
            'Active recall takes zero brain effort',
            'Exams only test cursive handwriting speed',
          ],
          correctIndex: 0,
          explanation:
            'Familiarity feels effortless while reading, but tests ask you to generate answers without prompts.',
        },
      ],
    },
  },
  {
    id: 'exp-barbara-oakley',
    name: 'Dr. Barbara Oakley',
    areaOfExpertise: 'Learning How to Learn & Cognitive Neuroscience',
    category: 'study',
    credentials: 'Ph.D., Professor of Engineering & Co-Creator of Learning How to Learn',
    photoUrl: 'https://i.ytimg.com/vi/O96fE1E-rf8/hqdefault.jpg',
    accentTone: 'teal',
    shortIntro:
      'Engineering professor teaching how focused mode, diffuse mode, Pomodoro pacing, and chunking help anyone master difficult subjects.',
    importantTips: [
      'Alternate concentrated Focused Mode work with relaxed Diffuse Mode breaks (walks, rest, sleep).',
      'Use Pomodoro sprints to overcome mental discomfort before starting tricky math or science topics.',
      'Break large concepts into meaningful mental "chunks" linked through understanding.',
    ],
    keyTakeaways: [
      'Mental relaxation after focus allows background neural networks to connect solutions creatively.',
      'Discomfort when starting a hard problem fades quickly once a timer begins.',
      'True mastery pairs step-by-step chunking with recall.',
    ],
    videos: [
      {
        title: 'Learning how to learn | Barbara Oakley | TEDxOaklandUniversity',
        youtubeId: 'O96fE1E-rf8',
        sourceUrl: 'https://www.youtube.com/watch?v=O96fE1E-rf8',
      },
    ],
    lesson: {
      introduction:
        'Struggling on a hard assignment does not mean your brain lacks talent—it often means you need to alternate between focused concentration and relaxed incubation.',
      importantAdvice:
        'Start hard tasks with a single 25-minute Pomodoro focusing on process rather than perfection, then step away cleanly for movement or rest so diffuse thinking works in the background.',
      whyItWorks:
        'The brain switches between tightly coupled executive attention (Focused Mode) and broad default-mode association (Diffuse Mode), enabling deeper conceptual leaps.',
      practicalImplementation: [
        'Tackle the hardest problem first when refreshed, then go for a brief walk if stuck.',
        'Group formulas or ideas into 3–4 logical chunks rather than isolated facts.',
        'Protect full nightly sleep so newly practiced chunks consolidate.',
      ],
      quiz: [
        {
          id: 'exp-oak-q1',
          question: 'When you feel completely stuck after focusing hard on a problem, what helps Diffuse Mode take over?',
          options: [
            'Staring rigidly at the exact same sentence for two more hours',
            'Taking a calm screen-free walk, stretching, or resting briefly',
            'Opening ten social media feeds quickly',
            'Skipping sleep entirely',
          ],
          correctIndex: 1,
          explanation:
            'Stepping back gently lets wide neural resting networks process and reconnect ideas naturally.',
        },
        {
          id: 'exp-oak-q2',
          question: 'Why does Dr. Oakley advise focusing on "process" (25 minutes of effort) instead of "product" (finishing a whole chapter)?',
          options: [
            'It bypasses the brain’s initial procrastination pain response and gets you moving smoothly',
            'Process timers delete tough homework questions',
            'Chapters do not require comprehension',
            'Finishing tasks is discouraged',
          ],
          correctIndex: 0,
          explanation:
            'Focusing simply on putting in 25 calm minutes lowers dread and makes starting almost effortless.',
        },
      ],
    },
  },
  {
    id: 'exp-cal-newport',
    name: 'Cal Newport',
    areaOfExpertise: 'Deep Work, Attention Control & Time-Block Planning',
    category: 'study',
    credentials: 'Ph.D., Computer Science Professor & Author',
    photoUrl: 'https://i.ytimg.com/vi/xJYlhhT7hyE/hqdefault.jpg',
    accentTone: 'emerald',
    shortIntro:
      'Computer scientist and author known for Deep Work, attention-residue research awareness, and calm time-block scheduling.',
    importantTips: [
      'Schedule protected blocks for distraction-free Deep Work instead of living reactively in inboxes.',
      'End study or workdays cleanly with a consistent "Shutdown Ritual" for guilt-free rest.',
      'Embrace brief boredom without reflexively grabbing your phone.',
    ],
    keyTakeaways: [
      'Deep cognitive value comes from sustained unbroken concentration on cognitively demanding work.',
      'Checking quick messages mid-task creates attention residue that lowers speed and quality.',
      'Time-blocking protects both focus hours and real evening downtime.',
    ],
    videos: [
      {
        title: 'Core Idea: Deep Work | Cal Newport',
        youtubeId: 'xJYlhhT7hyE',
        sourceUrl: 'https://www.youtube.com/watch?v=xJYlhhT7hyE',
      },
    ],
    lesson: {
      introduction:
        'In an era of nonstop pings, the ability to concentrate deeply on complex subjects without distraction has become rare and extraordinarily valuable.',
      importantAdvice:
        'Reserve dedicated 45–90 minute deep study blocks on your calendar each day with messaging apps closed, then close out the day intentionally so your mind actually rests.',
      whyItWorks:
        'Avoiding task-switching lets myelin and prefrontal attention networks stay locked onto subtle patterns without paying constant context-switching penalties.',
      practicalImplementation: [
        'Block two distraction-free focus windows on tomorrow’s planner right now.',
        'Batch checking email or class chats to specific brief afternoon checkpoints.',
        'Perform a 3-minute desk tidy & tomorrow preview to mark your evening shutdown.',
      ],
      quiz: [
        {
          id: 'exp-cal-q1',
          question: 'What is "attention residue" according to workplace/cognitive attention frameworks?',
          options: [
            'A vitamin produced during walks',
            'Lingering mental focus stuck on an interrupted message/tab after returning to your primary task',
            'Listening to classical audio at night',
            'Organizing books alphabetically',
          ],
          correctIndex: 1,
          explanation:
            'Even a 10-second glance at an unrelated notification leaves residual thoughts competing with your main study task.',
        },
        {
          id: 'exp-cal-q2',
          question: 'Why does a clear evening "Shutdown Ritual" improve tomorrow’s focus?',
          options: [
            'It prevents endless background anxiety about tasks and preserves real rest',
            'It forces you to study 24 hours continuously',
            'It deletes calendar appointments',
            'It guarantees zero difficult assignments',
          ],
          correctIndex: 0,
          explanation:
            'Reviewing tomorrow’s plan and formally stopping work lets your brain recharge peacefully overnight.',
        },
      ],
    },
  },
  {
    id: 'exp-james-clear',
    name: 'James Clear',
    areaOfExpertise: 'Atomic Habits & Behavioral Design',
    category: 'study',
    credentials: 'Author of Atomic Habits & Habit Researcher',
    photoUrl: 'https://i.ytimg.com/vi/U_nzqnXWvSo/hqdefault.jpg',
    accentTone: 'amber',
    shortIntro:
      'Writer and habit strategist explaining how tiny 1% daily improvements, environment design, and habit stacking create lasting change.',
    importantTips: [
      'Make good habits obvious, attractive, easy, and satisfying inside your daily environment.',
      'Use "Habit Stacking": attach a tiny new habit right after an existing automatic daily routine.',
      'Aim never to miss twice—recover calmly without all-or-nothing guilt.',
    ],
    keyTakeaways: [
      'Systems and environment design outlast unreliable bursts of motivation.',
      'The 2-Minute Rule shrinks daunting habits down into effortless daily starts.',
      'Every small repeated action reinforces a healthier identity.',
    ],
    videos: [
      {
        title: 'Atomic Habits: How to Get 1% Better Every Day - James Clear',
        youtubeId: 'U_nzqnXWvSo',
        sourceUrl: 'https://www.youtube.com/watch?v=U_nzqnXWvSo',
      },
    ],
    lesson: {
      introduction:
        'Big transformations rarely start with heroic overnight routines. Tiny, frictionless habits compounded daily silently reshape health and study outcomes.',
      importantAdvice:
        'Design your room so healthy cues stay visible—place water on your desk, leave workout shoes by the door, and start new habits under two minutes to lock consistency.',
      whyItWorks:
        'Lowering activation friction and tying behaviors to stable cues bypasses decision fatigue and helps automatic basal-ganglia habit loops form gently.',
      practicalImplementation: [
        'Use the formula: "After I [pour morning tea/coffee], I will [read 2 textbook pages / drink 1 glass of water]."',
        'Place your phone charger outside the bedroom so bedtime scrolling loses convenience.',
        'If a busy week causes a missed day, calmly restart the very next day with zero self-blame.',
      ],
      quiz: [
        {
          id: 'exp-jc-q1',
          question: 'Which strategy best demonstrates "Habit Stacking"?',
          options: [
            'Trying to start seven unrelated hour-long routines on Monday',
            'Pairing a tiny new habit immediately after a rock-solid existing daily habit',
            'Hiding all reminders so habits stay invisible',
            'Waiting strictly until January 1st',
          ],
          correctIndex: 1,
          explanation:
            'Anchoring a new habit onto an existing cue ("After I brush my teeth, I will...") builds automaticity smoothly.',
        },
        {
          id: 'exp-jc-q2',
          question: 'When you miss one day of studying or exercising, what mindset supports lifelong consistency best?',
          options: [
            'Quit for the rest of the month out of frustration',
            'Accept the busy day kindly and get gently back on track the next day ("never miss twice")',
            'Double workout intensity recklessly to punish yourself',
            'Assume habits never work',
          ],
          correctIndex: 1,
          explanation:
            'Missing once happens in real life; calmly resuming next time preserves long-term identity and progress.',
        },
      ],
    },
  },
];

export const SEED_INDIAN_FACTS: IndianFact[] = [
  // A. INDIAN TRADITIONAL PRACTICES
  {
    id: 'ind-tulsi',
    category: 'traditional_practices',
    questionHeading: 'Why do many Indian households keep a Tulsi plant near their homes?',
    shortSummary:
      'Three layers of Tulsi: sacred morning & evening culture, aromatic clove-like chemistry (eugenol), and honest home ecology.',
    detailedExplanation:
      'Tulsi sits in an honored courtyard Vrindavan planter across millions of Indian homes because faith, household chemistry, and garden ecology grew together. Morning watering, evening lamps, and annual Kartik (Oct–Nov) Tulsi Vivah turned daily plant care into a habit—keeping an aromatic herb rich in eugenol (C10H12O2), ursolic acid, and rosmarinic acid right outside the kitchen while tiny purple blossoms nourish bees and butterflies.',
    backgroundContext:
      'For millions of families, Tulsi is linked to Goddess Lakshmi and Lord Vishnu—celebrated each Kartik month with Tulsi Vivah. Ritual built a daily habit of care so a useful household herb stayed close at hand.',
    traditionalBelief:
      'Revered as sacred home protection watered at dawn and lit with a warm lamp at dusk; popular lore also claims Tulsi releases oxygen 24 hours a day or shields an entire porch from mosquitoes.',
    verifiedEvidence:
      'Well-studied aroma chemistry identifies eugenol (the same molecule giving cloves their scent), plus ursolic acid and rosmarinic acid showing antimicrobial and anti-inflammatory activity in lab studies. Small human stress trials show partial, promising evidence—not settled proof. Lab oil extracts repel mosquitoes, yet one pot cannot guard a whole home (real protection requires mosquito nets, repellent, and eliminating standing water). At night without light, plants consume oxygen like all living organisms—never releasing oxygen 24 hours a day.',
    evidenceClassification: 'Cultural Tradition + Partial Evidence',
    featuredVideoUrl: '/videos/tulsi-animated-story.mp4',
    featuredVideoTitle: 'Why Does Every Indian Home Keep a Tulsi Plant? — Animated Story',
    threeLayers: [
      {
        layer: 'Culture',
        highlights: [
          'Sacred household link to Goddess Lakshmi & Lord Vishnu.',
          'Watered every morning & lit with an evening lamp.',
          'Tulsi Vivah ceremony celebrated in Kartik (Oct–Nov) turned care into daily habit.',
        ],
      },
      {
        layer: 'Chemistry',
        highlights: [
          'Signature scent from Eugenol (C₁₀H₁₂O₂) — also found in cloves.',
          'Contains Ursolic acid & Rosmarinic acid (lab antimicrobial & anti-inflammatory studies).',
          'Small human stress-support trials show partial, promising — not proven — results.',
        ],
      },
      {
        layer: 'Ecology',
        highlights: [
          'Tiny purple flowers serve as a vital pollinator pit-stop for bees & butterflies.',
          'Lab oil repels mosquitoes, but one pot is no shield — use nets & avoid standing water.',
          'Myth Check: No plant gives oxygen 24h a day; photosynthesis requires daylight.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Sacred cultural tradition', rating: 'Strong', tone: 'emerald' },
      { label: 'Aroma chemistry (eugenol)', rating: 'Well studied', tone: 'emerald' },
      { label: 'Lab: antimicrobial, repels mosquitoes', rating: 'Moderate', tone: 'teal' },
      { label: 'Human health benefits', rating: 'Partial', tone: 'amber' },
      { label: 'Oxygen 24 hours a day', rating: 'Myth', tone: 'rose' },
    ],
    takeaway:
      'Tulsi is part prayer, part pharmacy, and part garden: faith built the habit, and the habit kept a helpful aromatic herb and pollinator hub at every door.',
    references: [
      {
        title: 'Tulsi - Ocimum sanctum: A herb for all reasons (PMC / NIH)',
        organization: 'National Library of Medicine (NIH)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
      },
    ],
    illustrationKey: 'lifestyle',
  },
  {
    id: 'ind-diya',
    category: 'traditional_practices',
    questionHeading: 'Why do Indian homes light clay diyas every evening?',
    shortSummary:
      'Three layers of clay diyas: sacred sandhya light ("Tamaso mā jyotirgamaya"), zero-waste river-clay craft, and warm ~1,800 K flame science.',
    detailedExplanation:
      'When evening power fades in the village, Dadi lights an earthen clay diya beside Meera—not merely out of habit, but because sacred prayer, zero-waste river-clay craft, and human light biology meet in a single flame. Shaped by village potters with a cotton wick and mustard oil or ghee, a diya shines at soft ~1,800 K warm amber with minimal blue light—helping the body wind down gently at dusk before returning harmlessly back to the soil.',
    backgroundContext:
      'For thousands of years before electricity, clay diyas lit every veranda at sandhya—the quiet twilight hour when day meets night—embodying the Brihadaranyaka Upanishad prayer "Tamaso mā jyotirgamaya" (Lead me from darkness to light). Even after overhead electric bulbs return, families keep the earthen lamp lit a little longer for peaceful evening transition.',
    traditionalBelief:
      'Lit at doorways at sandhya as "a prayer you can see" so darkness stays outside; popular folklore also claims burning diya smoke purifies indoor air.',
    verifiedEvidence:
      'Physics confirms a clay diya flame emits ~1,800 K warm amber light with minimal blue wavelengths—unlike ~6,000 K phone torches or cool LEDs that signal daytime and delay melatonin. Small studies suggest gentle flame-gazing (trataka) can help calm the mind (partial evidence, not medicine). Myth check: every open flame produces a small amount of soot and never purifies indoor air—always light diyas near an open window with airflow.',
    evidenceClassification: 'Cultural Tradition + Partial Evidence',
    featuredVideoUrl: '/videos/why-we-light-clay-diyas.mp4',
    featuredVideoTitle: 'Why Do Indian Homes Light Clay Diyas Every Evening? — Animated Story',
    threeLayers: [
      {
        layer: '1 · Sandhya (Twilight Prayer)',
        highlights: [
          'Lit at sandhya — the tranquil hour when day meets night so darkness stays outside.',
          'Carries the Brihadaranyaka Upanishad prayer: "Tamaso mā jyotirgamaya" (Lead me from darkness to light).',
          'Creates a daily household pause — a gentle "prayer you can see" before dinner and rest.',
        ],
      },
      {
        layer: '2 · The Craft (Earth to Earth)',
        highlights: [
          'Hand-shaped by the village potter from riverbank clay, paired with a cotton wick and mustard oil or ghee.',
          'Served as India’s primary home illumination for thousands of years before electric grids.',
          'Returns cleanly back to the soil when broken — zero plastic, zero waste.',
        ],
      },
      {
        layer: '3 · The Science & Myth Check',
        highlights: [
          'Flame glow (~1,800 K) gives warm, dim amber light with very little blue spectrum vs. ~6,000 K phone torches/LEDs.',
          'Quiet flame-gazing (trataka) has small studies suggesting relaxation — partial evidence, not medicine.',
          'Myth Check: Diya smoke does NOT purify indoor air — every flame makes soot, so keep a window open.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Light over darkness: a sacred symbol', rating: 'Cultural', tone: 'emerald' },
      { label: 'Main home light before electricity', rating: 'Historical fact', tone: 'emerald' },
      { label: 'Flame light is warm (~1,800 K), low in blue', rating: 'Well studied', tone: 'teal' },
      { label: 'Helps you feel calm (trataka)', rating: 'Partial', tone: 'amber' },
      { label: 'Smoke purifies the air', rating: 'Myth', tone: 'rose' },
    ],
    takeaway:
      'Long after electric lights flicker back on, families keep the clay diya lit a little longer—honoring sandhya prayer, zero-waste earthen craft, and warm ~1,800 K evening calm.',
    references: [
      {
        title: 'Light Exposure, Melatonin & Circadian Transitions',
        organization: 'CDC / NIOSH Lighting & Circadian Science',
        url: 'https://www.cdc.gov/niosh/',
      },
      {
        title: 'Brihadaranyaka Upanishad 1.3.28 — Tamaso Mā Jyotirgamaya',
        organization: 'Classical Indian Philosophical Heritage',
        url: 'https://www.britannica.com/',
      },
    ],
    illustrationKey: 'sleep',
  },
  {
    id: 'ind-rangoli',
    category: 'traditional_practices',
    questionHeading: 'Why are rangolis traditionally drawn at the entrance of homes?',
    shortSummary:
      'The Doorstep Secret: daily dots & 8-way mathematical symmetry for the mind, vibrant welcome colours for every guest, and coarse rice flour feeding ants & sparrows first.',
    detailedExplanation:
      'Every morning before sunrise, as Paati explains to Meera (while Chinti the Ant arrives early for breakfast), a rangoli starts as a grid of dots linked by continuous looping curves that turn and mirror four ways and eight ways. Long before symmetry was printed in geometry textbooks, grandmothers practiced spatial puzzles on the threshold—using joyful colours as a visual welcome mat and coarse rice flour (not chalk) so ants and sparrows eat before the household does.',
    backgroundContext:
      'Across South and North India, families sweep the dawn doorway and hand-draw geometric patterns (kolam / rangoli) with coarse rice flour rather than inert chalk or plastic dyes. By evening, insects and birds eat the flour—leaving zero waste so a fresh pattern begins tomorrow morning.',
    traditionalBelief:
      'Colours brighten the doorway as a happy welcome mat greeting every guest, traveler, and Goddess Lakshmi ("This home is happy. Please, come in.").',
    verifiedEvidence:
      'Ethnomathematical and ethnographic studies confirm kolam/rangoli dot-and-loop grids cultivate spatial symmetry reasoning (4-way and 8-way reflection/rotation) and fine-motor focus. Using biodegradable coarse rice flour genuinely feeds backyard ants and small birds outdoors—whereas modern synthetic coloured powders and inert stone chalk lack that ecological benefit.',
    evidenceClassification: 'Historically Documented',
    featuredVideoUrl: '/videos/doorstep-secret-rangoli.mp4',
    featuredVideoTitle: 'The Doorstep Secret — Why Every Morning Starts With a Rangoli',
    threeLayers: [
      {
        layer: '1 · Symmetry for the Mind (Dots & Lines)',
        highlights: [
          'Starts with dots (1 · Dots), followed by continuous lines looping around them and returning home (2 · Lines).',
          'Turns and mirrors 4 ways and 8 ways (3 · Symmetry) — spatial math puzzles practiced long before textbooks.',
          'Sharpens daily patience, visual pattern memory, and steady fine-motor rhythm at dawn.',
        ],
      },
      {
        layer: '2 · A Welcome for Every Guest (Colour = Welcome)',
        highlights: [
          'Bright colours signal to every guest, traveler, and Goddess Lakshmi: "This home is happy. Please, come in."',
          'Transforms the humble entrance threshold into an ever-changing welcome mat made of art.',
        ],
      },
      {
        layer: '3 · Rice for the Little Ones (Sharing & Ecology)',
        highlights: [
          'Drawn traditionally with coarse rice flour — NOT synthetic chalk — so Chinti the Ant and sparrows eat breakfast first.',
          '"Before we feed ourselves, we feed the smallest lives at our door" — gone by evening, zero waste, drawn fresh tomorrow.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: '4-way & 8-way geometric symmetry for the mind', rating: 'Documented', tone: 'emerald' },
      { label: 'Doorstep welcome for guests & Goddess Lakshmi', rating: 'Cultural', tone: 'emerald' },
      { label: 'Coarse rice flour feeds ants & sparrows first', rating: 'Ecological', tone: 'teal' },
      { label: 'Gone by evening with zero plastic or chalk waste', rating: 'Zero waste', tone: 'emerald' },
      { label: 'Synthetic chalk / chemical powders instead of flour', rating: 'Modern shift', tone: 'amber' },
    ],
    takeaway:
      'Why a rangoli at the door? Symmetry for the mind, a joyful welcome for every guest, and morning rice flour for the smallest lives outside.',
    references: [
      {
        title: 'Kolam / Rangoli Heritage & Ethnomathematics',
        organization: 'UNESCO Intangible Cultural Studies',
        url: 'https://ich.unesco.org/',
      },
    ],
    illustrationKey: 'lifestyle',
  },
  {
    id: 'ind-footwear',
    category: 'traditional_practices',
    questionHeading: 'Why do Indian traditions involve removing footwear before entering homes?',
    shortSummary:
      'The Doorstep: honoring the home like a quiet temple while microbiology counts >400,000 bacteria on the outside of a single shoe.',
    detailedExplanation:
      'When eight-year-old Mira dashes home through afternoon rain with street mud on her shoes, Dadi stops her at the threshold ("Arre, ruko!"). Because Indian families sit, eat, pray, and let babies like little Chintu crawl on the indoor floor all day, the doorstep acts as a respectful border. Years later in microbiology class, Mira learns University of Arizona researchers counted on average over 400,000 bacteria (421,000) on the outside of a single shoe—proving one small habit both honors the home and leaves road dirt outside.',
    backgroundContext:
      'Across Indian households and temples, outdoor shoes wait neatly on a rack beside the veranda before entering rooms kept clean enough for floor seating, prayer, and meals.',
    traditionalBelief:
      'Honors the doorstep as a threshold border: "We keep our home like a small temple—leave the world outside, beta. Bring only yourself in."',
    verifiedEvidence:
      'Environmental microbiology research (including University of Arizona footwear sampling counting over 400,000 bacteria on average on shoe exteriors) confirms outdoor shoes track street dirt, bacteria, allergens, and indoor dust directly from roads into living spaces—keeping clean floors vital when families sit and crawl on mats.',
    evidenceClassification: 'Scientifically Verified',
    featuredVideoUrl: '/videos/the-doorstep.mp4',
    featuredVideoTitle: 'The Doorstep — Why We Leave Our Shoes Outside',
    featuredVideoAspect: 'landscape',
    threeLayers: [
      {
        layer: '1 · The Threshold Border ("Our Home Is Like a Small Temple")',
        highlights: [
          'Separates busy, muddy streets outside from the quiet peace indoors ("The World" vs. "Our Home").',
          '"Leave the world outside, beta. Bring only yourself in."',
        ],
      },
      {
        layer: '2 · How We Live Indoors (Floor-Level Living)',
        highlights: [
          'Indian families sit, eat on mats, pray, and let babies (like little Chintu) crawl across the floor all day long.',
          'Keeping shoes on a doorstep rack protects every family surface where daily life happens.',
        ],
      },
      {
        layer: '3 · Microbiology 101 (>400,000 Bacteria Per Shoe)',
        highlights: [
          'University of Arizona researchers counted over 400,000 bacteria on average (421,000) on the outside of a single shoe.',
          'Much of the dust inside homes walks in straight from street soles—so leaving shoes out keeps road dirt outside.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Doorstep border honoring home like a quiet temple', rating: 'Cultural', tone: 'emerald' },
      { label: 'Floor-level living: sit, eat, pray & babies crawl indoors', rating: 'Practical life', tone: 'emerald' },
      { label: 'Avg. >400,000 bacteria on outside of a single shoe (Univ. of Arizona)', rating: 'Scientifically verified', tone: 'teal' },
      { label: 'Much indoor dust tracked directly from street soles', rating: 'Well studied', tone: 'emerald' },
    ],
    takeaway:
      'Leave the dust at the door and bring only yourself in—one small doorstep habit that honors the home and keeps road dirt outside.',
    references: [
      {
        title: 'Healthy Homes & Indoor Dust Hygiene',
        organization: 'Centers for Disease Control and Prevention (CDC)',
        url: 'https://www.cdc.gov/healthyhomes/',
      },
    ],
    illustrationKey: 'hygiene',
  },
  {
    id: 'ind-bells',
    category: 'traditional_practices',
    questionHeading: 'Why are resonant bronze bells rung at temple entrances?',
    shortSummary:
      'Ring the Bell: one clear copper-and-tin bronze hum sweeps away busy street chatter ("HONK! PING!"), leading attention softer into mindful stillness.',
    detailedExplanation:
      'When Meera walks in from a noisy street filled with horns, shouting, and phone pings, Paati invites her to ring the hanging bell once and simply listen (while Chinti the Ant feels the vibration in all six legs). Cast from bronze—copper and tin—a temple bell holds its harmonic hum long after you let go. As your ear tracks the sound fading softer and softer into silence, busy outer chatter gives way to an unmistakably quiet threshold: "I am here now."',
    backgroundContext:
      'In traditional Agama temple architecture, heavy cast bronze (copper + tin) bells sit directly at the boundary between bustling town streets and the tranquil inner courtyard—creating a physical and acoustic doorway from hurry into quiet.',
    traditionalBelief:
      'Invokes sacred mindful presence ("I am here now") and sweeps away scattered outer thoughts before prayer.',
    verifiedEvidence:
      'Acoustic metallurgy explains why cast bronze (copper and tin alloy) rings with sustained harmonic decay rather than dull clanks, while auditory psychology confirms a clear resonant tone acts as an immediate attentional anchor cutting through background noise. Claims that bell tones specifically synchronize brain hemispheres for an exact 7 seconds remain scientifically unverified.',
    evidenceClassification: 'Cultural Tradition + Partial Evidence',
    featuredVideoUrl: '/videos/ring-the-bell.mp4',
    featuredVideoTitle: 'Ring the Bell — Why Temple Doors Begin With a Sound',
    threeLayers: [
      {
        layer: '1 · Sweeping Away the Noisy Street',
        highlights: [
          'Cuts cleanly across busy evening horns ("HONK!"), errands ("Hurry up!"), and phone pings ("PING!", "BUZZ").',
          'One clear, strong sound nudges scattered daily worries aside as everything suddenly feels quieter.',
        ],
      },
      {
        layer: '2 · Why Bronze Sings (Copper + Tin Acoustics)',
        highlights: [
          'Cast from bronze (copper + tin), a bell-metal alloy engineered to vibrate and ring long after your hand lets go.',
          'Following the bell’s decaying hum—softer, softer, all the way into silence—naturally calms scattered attention.',
        ],
      },
      {
        layer: '3 · The Doorway In ("I Am Here Now")',
        highlights: [
          'Marks the acoustic boundary between OUTSIDE: hurry and INSIDE: quiet—helping busy minds arrive calmly.',
          'Honest Check: Acts as a genuine mindfulness sound cue, though "7-second brain hemisphere sync" claims are unverified.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Sacred doorway pause ("I am here now")', rating: 'Cultural', tone: 'emerald' },
      { label: 'Bronze alloy (copper + tin) sustains long resonance', rating: 'Well studied', tone: 'emerald' },
      { label: 'One clear tone interrupts distraction & shifts attention', rating: 'Documented', tone: 'teal' },
      { label: 'Tracking fading hum supports calm focus', rating: 'Partial', tone: 'amber' },
      { label: '"Exact 7-second brain hemisphere sync" claim', rating: 'Myth / Unproven', tone: 'rose' },
    ],
    takeaway:
      'Ring once, listen as bronze fades from resonance into stillness, and step inside: a clear moment to arrive with calm focus.',
    references: [
      {
        title: 'Acoustics, Sound Cues & Attentional Shift',
        organization: 'American Psychological Association (APA)',
        url: 'https://www.apa.org/',
      },
    ],
    illustrationKey: 'mental',
  },
  {
    id: 'ind-sankranti',
    category: 'traditional_practices',
    questionHeading: 'Why do people celebrate Makar Sankranti with sesame, jaggery, and kites?',
    shortSummary:
      'Sun, Sweets & Sky: following the solar Rashi calendar (~Jan 14–15) into Uttarayan with warming til-gul laddoos and morning sunshine kites.',
    detailedExplanation:
      'Before sunrise on a chilly winter terrace, Dadi hands Meera a warm sesame-jaggery laddoo and explains why Makar Sankranti unites the Sun, Sweets, and Sky. Unlike lunar festivals, it tracks the solar Rashi Chakra—marking the Sun’s entry into Makar (Capricorn) around January 14–15 and beginning Uttarayan as days grow longer. Families thank Surya for freshly harvested grain and sugarcane, share warming til-gul ("Til-gul ghya, god god bola!"), and climb onto sunny rooftops for kites ("Kai po che!").',
    backgroundContext:
      'Observed across India as Makar Sankranti, Pongal, Uttarayan, Lohri, and Magh Bihu around January 14–15 every year because it follows the Sun’s astronomical zodiac transition rather than lunar phases.',
    traditionalBelief:
      'Celebrates Surya’s northward Uttarayan shift, winter harvest gratitude ("thank you, Surya!"), and sharing til-gul so sweet food fosters sweet words all year.',
    verifiedEvidence:
      'Solar calendar astronomy confirms Makar Sankranti aligns reliably around Jan 14–15 with gradual lengthening of Northern Hemisphere daylight after winter solstice. Nutrition science shows sesame seeds (til) and unrefined jaggery deliver concentrated energy, calcium, iron, and lipids suited to peak mid-winter cold, while rooftop kite play brings families outdoors into daytime Vitamin D sunlight and active movement.',
    evidenceClassification: 'Scientifically Verified',
    featuredVideoUrl: '/videos/makar-sankranti.mp4',
    featuredVideoTitle: 'Makar Sankranti — The Sun, The Sweets & The Sky',
    featuredVideoAspect: 'landscape',
    threeLayers: [
      {
        layer: '1 · The Sun (Rashi Chakra & Uttarayan ~Jan 14–15)',
        highlights: [
          'Follows the Sun across the 12-sign Rashi Chakra (entering Makar / Capricorn) rather than the Moon — falling around Jan 14–15 yearly.',
          'Ushers in Uttarayan (the Sun’s northward shift as days grow longer) alongside new sugarcane & grain harvest ("thank you, Surya!").',
        ],
      },
      {
        layer: '2 · The Sweets (Til-Gul & Kind Words)',
        highlights: [
          'Sesame (til) delivers rich oils & minerals while jaggery (gud) supplies quick winter energy ("warming foods").',
          '"Til-gul ghya, god god bola!" — sharing sesame-jaggery laddoos to inspire sweet food and sweet words all year.',
        ],
      },
      {
        layer: '3 · The Sky (Kites & Morning Sunshine)',
        highlights: [
          'Terrace kite flying ("Kai po che!") lifts families out of blankets after cold weeks straight into bright morning sun.',
          'Combines playful outdoor community exercise with natural winter Vitamin D sunlight exposure.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Solar Rashi entry into Makar (~Jan 14–15 each year)', rating: 'Astronomical fact', tone: 'emerald' },
      { label: 'Uttarayan marks lengthening daylight & winter harvest', rating: 'Documented', tone: 'emerald' },
      { label: 'Sesame (til) lipids & jaggery energy aid winter warmth', rating: 'Well studied', tone: 'teal' },
      { label: 'Rooftop kites move families into morning Vitamin D sun', rating: 'Scientifically sound', tone: 'emerald' },
      { label: '"Til-gul ghya, god god bola" goodwill tradition', rating: 'Cultural', tone: 'amber' },
    ],
    takeaway:
      'Makar Sankranti weaves solar astronomy, harvest gratitude, warming til-gul nutrition, and sunlit rooftop kite play into Sun · Sweets · Sky.',
    references: [
      {
        title: 'Dietary Guidelines for Indians — Seasonal Foods & Millets',
        organization: 'ICMR - National Institute of Nutrition (NIN)',
        url: 'https://www.nin.res.in/',
      },
    ],
    illustrationKey: 'nutrition',
  },

  // B. FOOD & NUTRITION FACTS
  {
    id: 'ind-curd',
    category: 'food_nutrition',
    questionHeading: 'Why is fresh curd (dahi) commonly eaten with meals in India?',
    shortSummary:
      "Nani's Bowl of Dahi: cools spicy thalis, packs overnight jaman live cultures for gut balance, and pre-breaks lactose & protein so it is gentler than plain milk.",
    detailedExplanation:
      'Every night before sleeping, Nani stirs just one spoon of yesterday’s dahi—the starter, or "jaman"—into warm milk so millions of friendly bacteria feast on milk sugar (lactose) overnight, thickening it into tangy curd rich in live cultures. The next afternoon beside spicy sabzi, hot daal, and steamed rice, Meera learns why Indian families have called fresh dahi "cooling" for generations: its milk proteins soothe the burn of chilli heat, live cultures nurture gut balance, and fermentation has already pre-broken milk sugar and protein into smaller pieces—making dahi gentler to digest than plain milk.',
    backgroundContext:
      'Across Indian kitchens, one saved spoonful of yesterday’s dahi ("jaman") seeds tomorrow’s clay pot overnight without store starters—sustaining daily home fermentation for centuries.',
    traditionalBelief:
      'Called "cooling" across generations alongside spicy meals ("Bas ek chammach kal ka dahi"), with a tiny spoon saved each day to seed tomorrow’s bowl.',
    verifiedEvidence:
      'Food biochemistry and nutrition studies confirm milk proteins help neutralize chilli capsaicin discomfort, fermented dahi supplies live lactic-acid cultures beneficial to gut flora, and microbial fermentation partially breaks down lactose (milk sugar) and casein/milk proteins into smaller peptides—making curd easier to digest than unfermented milk for many people (though severe lactose intolerance still needs clinical guidance).',
    evidenceClassification: 'Scientifically Verified',
    featuredVideoUrl: '/videos/nanis-bowl-of-dahi.mp4',
    featuredVideoTitle: "Nani's Bowl of Dahi — Why Fresh Curd Sits Beside Every Indian Meal",
    featuredVideoAspect: 'landscape',
    threeLayers: [
      {
        layer: '1 · Cools the Spice (Beside Sabzi & Hot Daal)',
        highlights: [
          'Milk proteins inside fresh dahi help soothe capsaicin chilli heat when eaten beside spicy sabzi and hot daal.',
          'Turns a hot afternoon thali into a balanced, soothing meal — explaining why elders called it "cooling" for generations.',
        ],
      },
      {
        layer: '2 · Live Cultures & Tomorrow’s Jaman Starter',
        highlights: [
          'Just one spoon of yesterday’s dahi (jaman) activates millions of friendly bacteria overnight.',
          'Bacteria ferment milk sugar into tangy, thick live cultures that support a healthy, happy gut (~one spoon at a time~).',
        ],
      },
      {
        layer: '3 · Gentle Protein (Easier to Digest Than Plain Milk)',
        highlights: [
          'Fermentation partially pre-breaks milk sugar (lactose) and breaks milk proteins into smaller, simpler pieces.',
          'Delivers bioavailable protein and calcium in a fermented matrix far gentler on the stomach than plain milk.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Overnight "jaman" spoon fermentation propagates friendly cultures', rating: 'Cultural + Science', tone: 'emerald' },
      { label: 'Dairy proteins soothe spicy chilli capsaicin heat at meals', rating: 'Well studied', tone: 'emerald' },
      { label: 'Live Lactobacilli probiotic cultures support happy gut flora', rating: 'Scientifically verified', tone: 'teal' },
      { label: 'Pre-broken lactose & smaller protein pieces aid gentle digestion', rating: 'Well studied', tone: 'emerald' },
      { label: 'Severe dairy allergy or strict lactose intolerance', rating: 'Clinical caution', tone: 'amber' },
    ],
    takeaway:
      'One saved spoonful of jaman turns milk overnight into cooling, gentle, culture-rich dahi: soothing spices, nourishing the gut, and carrying tomorrow forward.',
    references: [
      {
        title: 'Fermented Dairy & Probiotic Gut Research',
        organization: 'ICMR-NIN & NIH Nutrition',
        url: 'https://www.nin.res.in/',
      },
    ],
    illustrationKey: 'nutrition',
  },
  {
    id: 'ind-turmeric',
    category: 'food_nutrition',
    questionHeading: 'Why is turmeric traditionally combined with black pepper in Indian cooking?',
    shortSummary:
      'The Golden Secret (Haldi + Kali Mirch + Ghee): piperine slows liver clearance so curcumin absorbs ~20× better, while warm ghee dissolves fat-loving curcumin.',
    detailedExplanation:
      'Every story in Daadi’s kitchen begins with a little bit of gold—haldi—joined right after by crushed black pepper (kali mirch) bloomed in warm ghee or oil. Inside turmeric lives a shy golden compound called curcumin: most cannot cross the gut wall alone, and the liver acts like a strict gatekeeper tagging and clearing it out. Black pepper carries piperine, which keeps the liver gatekeeper busy; in a classic 1998 study (Shoba G. et al., Planta Medica), pairing 2 g curcumin with just 20 mg piperine boosted blood curcumin roughly 20 times (2,000% more). Because curcumin clumps and sinks in water yet dissolves readily in fat, traditional blooming in hot ghee or oil finishes the kitchen synergy.',
    backgroundContext:
      'Long before pharmacokinetics labs existed, Indian grandmothers combined haldi, freshly cracked kali mirch, and hot ghee or oil in everyday dal tadka and curries for flavor and tradition—kitchen wisdom later confirmed by absorption science.',
    traditionalBelief:
      'Grandmothers taught that haldi should always travel alongside kali mirch and a touch of ghee or cooking oil during tempering.',
    verifiedEvidence:
      'Human pharmacokinetic research (Shoba G. et al., Planta Medica, 1998) demonstrated that adding 20 mg of black-pepper piperine to 2 g of curcumin increased blood bioavailability by roughly 20-fold (~2,000%) by slowing rapid hepatic glucuronidation/clearance and aiding intestinal uptake. Because curcumin is lipophilic (fat-soluble), cooking in oil or ghee dissolves it far better than water alone—while everyday food quantities support wellness alongside balanced diets rather than replacing prescribed treatments.',
    evidenceClassification: 'Scientifically Verified',
    featuredVideoUrl: '/videos/the-golden-secret.mp4',
    featuredVideoTitle: 'The Golden Secret — Why Turmeric Never Travels Without Black Pepper',
    featuredVideoAspect: 'landscape',
    threeLayers: [
      {
        layer: '1 · Shy Curcumin & The Liver Gatekeeper',
        highlights: [
          'Curcumin gives turmeric its golden color, yet poorly crosses the gut wall on its own.',
          'The liver acts as a strict gatekeeper, quickly tagging stray curcumin and clearing it out unless it brings a friend.',
        ],
      },
      {
        layer: '2 · Black Pepper’s Piperine (~2,000% More in the 1998 Study)',
        highlights: [
          'Piperine in black pepper distracts the liver gatekeeper and helps curcumin cross into the bloodstream.',
          'In Shoba G. et al. (Planta Medica, 1998), 2 g curcumin + just 20 mg piperine raised blood curcumin levels ~20× (2,000% more).',
        ],
      },
      {
        layer: '3 · Bloomed in Hot Ghee or Oil (Haldi + Kali Mirch + Ghee)',
        highlights: [
          'In cold water, curcumin clumps and sinks; in hot ghee or cooking oil, fat-loving curcumin dissolves cleanly.',
          '"Old kitchen wisdom. Confirmed by science." — grandmothers united taste, fat solubility, and piperine synergy without needing a lab.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Kitchen wisdom pairing haldi + kali mirch + warm ghee', rating: 'Cultural + Science', tone: 'emerald' },
      { label: 'Poor solo gut uptake & rapid liver gatekeeper clearance', rating: 'Well studied', tone: 'emerald' },
      { label: '2 g curcumin + 20 mg piperine raised blood levels ~20× (1998 study)', rating: 'Scientifically verified', tone: 'teal' },
      { label: 'Curcumin dissolves in fat/oil rather than clumping in water', rating: 'Chemical fact', tone: 'emerald' },
      { label: 'Culinary spice amounts complement meals rather than replace medicine', rating: 'Health context', tone: 'amber' },
    ],
    takeaway:
      'Haldi + Kali Mirch + a little Ghee: old kitchen wisdom confirmed by absorption science—bloomed in warm fat and paired with black pepper’s piperine.',
    references: [
      {
        title: 'Turmeric / Curcumin & Piperine Bioavailability',
        organization: 'National Center for Complementary and Integrative Health (NIH)',
        url: 'https://www.nccih.nih.gov/',
      },
      {
        title: 'Influence of Piperine on Curcumin Pharmacokinetics (Shoba G. et al., 1998)',
        organization: 'Planta Medica / PubMed (NIH)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
      },
    ],
    illustrationKey: 'nutrition',
  },
  {
    id: 'ind-millets',
    category: 'food_nutrition',
    questionHeading: 'What makes traditional Indian millets (Ragi, Jowar, Bajra) nutritional powerhouses?',
    shortSummary:
      'The Three Who Stayed: Ragi (~344 mg Ca / 100 g), Jowar (gluten-free fibre), & Bajra (8 mg iron, 11.6 g protein) thriving on ~300–400 mm water with steady diya-like energy.',
    detailedExplanation:
      'During a rainless summer in Sonpur when thirsty paddy turned pale and wells echoed dry, Meera asked why Aajji’s fields stayed green—meeting three drought-hardy friends: Ragi (finger millet, carrying ~344 mg calcium per 100 g, nearly 3× milk’s ~120 mg), Jowar (naturally gluten-free sorghum rich in fibre for slow bhakri fullness), and Bajra (thriving in sand and scorching sun with 8 mg iron and 11.6 g protein per 100 g). With deep roots drinking just ~300–400 mm water compared to 1,000+ mm for rice, millets release steady evening energy like a glowing diya rather than a quick-sugar flash.',
    backgroundContext:
      'Long before polished white grain dominated plates, farmers relied on Ragi, Jowar, and Bajra across short growing seasons and semi-arid soils—now championed worldwide as climate-resilient "old grains for a warming world."',
    traditionalBelief:
      'Revered by farming families across India for lasting bhakri strength, soil resilience, and steady nourishment from morning work through evening play.',
    verifiedEvidence:
      'ICMR-NIN Indian Food Composition Tables verify per 100 g raw grain: Ragi provides ~344 mg calcium (~3× milk’s ~120 mg), Jowar is naturally gluten-free and high-fibre, and Bajra delivers ~8 mg iron and ~11.6 g protein. Agronomy records confirm millets need roughly ~300–400 mm seasonal rainfall versus 1,000+ mm for paddy rice thanks to deep root systems, while complex carbohydrates produce steadier blood-energy release than refined sugars.',
    evidenceClassification: 'Scientifically Verified',
    featuredVideoUrl: '/videos/the-three-who-stayed-millets.mp4',
    featuredVideoTitle: 'The Three Who Stayed — A Story of Ragi, Jowar & Bajra',
    featuredVideoAspect: 'landscape',
    threeLayers: [
      {
        layer: '1 · Meet The Three Grains (ICMR-NIN Figures per 100 g Raw Grain)',
        highlights: [
          'Ragi (Finger Millet): ~344 mg calcium per 100 g — ~3× the calcium of milk (~120 mg) for strong bones & teeth.',
          'Jowar (Sorghum): Naturally gluten-free and rich in dietary fibre for jowar bhakris that keep tummies happy longer.',
          'Bajra (Pearl Millet): Thrives in sand & scorching sun, delivering 8 mg iron and 11.6 g protein per 100 g.',
        ],
      },
      {
        layer: '2 · Deep Roots & Drought Resilience (~300–400 mm vs 1,000+ mm)',
        highlights: [
          'A single paddy rice crop can require 1,000+ mm of seasonal water; millets thrive on roughly one-third (~300–400 mm).',
          'Deep roots reach hidden moisture across short growing seasons built for heat and dry weather.',
        ],
      },
      {
        layer: '3 · Steady Diya Glow Energy (Slow Glucose vs Quick-Sugar Flash)',
        highlights: [
          'Whole millet fibre and starch release energy steadily all evening—like a diya flame—instead of flaring like a quick-sugar match.',
          '"Small grains. Deep roots. Strong people." — old grains uniquely suited for a warming world.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Ragi ~344 mg Ca / 100 g (~3× milk’s ~120 mg per ICMR-NIN)', rating: 'Scientifically verified', tone: 'emerald' },
      { label: 'Jowar naturally gluten-free & rich in satiating fibre', rating: 'Well studied', tone: 'emerald' },
      { label: 'Bajra 8 mg iron & 11.6 g protein / 100 g + heat tolerance', rating: 'Documented', tone: 'teal' },
      { label: '~300–400 mm millet water need vs 1,000+ mm paddy rice', rating: 'Agronomic fact', tone: 'emerald' },
      { label: 'Steady slow energy curve vs quick-sugar spike', rating: 'Nutrition science', tone: 'teal' },
    ],
    takeaway:
      'Small grains, deep roots, strong people: Ragi, Jowar, and Bajra pack dense minerals, gluten-free fibre, steady energy, and drought resilience into every bhakri or porridge.',
    references: [
      {
        title: 'Nutritive Value of Indian Millets (Indian Food Composition Tables)',
        organization: 'ICMR - National Institute of Nutrition (NIN)',
        url: 'https://www.nin.res.in/',
      },
    ],
    illustrationKey: 'nutrition',
  },
  {
    id: 'ind-fermented-breakfast',
    category: 'food_nutrition',
    questionHeading: 'Why are steamed fermented South Indian breakfasts like Idli & Dosa so easy to digest?',
    shortSummary:
      'The Night Shift: overnight bacteria & yeasts snip proteins into amino acids, brew B1 & B2 vitamins, unlock iron & zinc from phytic acid, and raise CO₂ bubbles.',
    detailedExplanation:
      'At 10 PM, Arjun wonders why Amma is prepping idli batter for breakfast. As Amma explains, idli isn’t made in the morning—it’s crafted over a ~10-hour overnight shift by Lacto and friendly bacteria/yeasts feeding on soaked rice starch and urad dal protein. All night until 6 AM, the microbes snip long proteins into easy-to-absorb amino acids, synthesize thiamine (B1) & riboflavin (B2), break phytic-acid locks to free iron and zinc, and breathe out CO₂ bubbles so morning steaming (no frying, no heavy oil) yields cloud-light idlis and crisp dosas with half the digesting already done.',
    backgroundContext:
      'Guided by four timeless kitchen steps—1. Soak, 2. Grind, 3. Wait (overnight), 4. Steam—"let the night shift do the work" transforms humble rice and urad dal into a staple light breakfast.',
    traditionalBelief:
      'Passed down as a soft, stomach-gentle breakfast ("Mmm. Light as a cloud.") trusted for children, elders, and recovery days.',
    verifiedEvidence:
      'Food microbiology verifies cereal-legume lacto-fermentation hydrolyzes complex proteins and starches into amino acids and simpler sugars, raises B-vitamin content such as thiamine (B1) and riboflavin (B2), degrades phytic acid (freeing iron and zinc for absorption), and aerates batter via gentle CO₂ production—followed by clean steaming without deep frying.',
    evidenceClassification: 'Scientifically Verified',
    featuredVideoUrl: '/videos/the-night-shift-idli-dosa.mp4',
    featuredVideoTitle: 'The Night Shift — How Idli & Dosa Batter Ferments Overnight',
    featuredVideoAspect: 'landscape',
    threeLayers: [
      {
        layer: '1 · Proteins → Amino Acids (Half the Digesting Already Done)',
        highlights: [
          'Long urad dal protein chains and rice starches are heavy work alone; Lacto’s crew snips proteins into small, easy-to-absorb amino acids.',
          'All-night CO₂ bubbles lift the batter so idlis come out pillowy soft ("light as a cloud").',
        ],
      },
      {
        layer: '2 · Extra B Vitamins (Thiamine B1 & Riboflavin B2)',
        highlights: [
          'While feasting from ~10 PM to 6 AM, friendly bacteria and yeasts produce extra B vitamins—including B1 and B2—in every bite.',
          'Steamed with no frying or heavy oil (or spread thin on a hot tawa for dosa).',
        ],
      },
      {
        layer: '3 · Unlocking Iron & Zinc (Breaking Phytic Acid Locks)',
        highlights: [
          'Grains and lentils lock iron (Fe) and zinc (Zn) behind phytic acid; overnight fermentation breaks those locks open.',
          'Four simple steps: 1. Soak -> 2. Grind -> 3. Wait -> 4. Steam — let the night shift do the work.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Overnight bacteria/yeasts snip proteins into amino acids', rating: 'Scientifically verified', tone: 'emerald' },
      { label: 'Fermentation boosts thiamine (B1) & riboflavin (B2)', rating: 'Well studied', tone: 'emerald' },
      { label: 'Breaks phytic acid locks to free iron (Fe) & zinc (Zn)', rating: 'Documented', tone: 'teal' },
      { label: 'Natural CO₂ aeration + oil-free morning steaming', rating: 'Culinary science', tone: 'emerald' },
    ],
    takeaway:
      'Soak, grind, wait overnight, steam: let Lacto’s microbial night shift pre-digest proteins, unlock B vitamins, iron & zinc, and turn breakfast light as a cloud.',
    references: [
      {
        title: 'Traditional Fermented Foods of India — Nutrition Review',
        organization: 'National Library of Medicine (NIH)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
      },
    ],
    illustrationKey: 'nutrition',
  },
  {
    id: 'ind-buttermilk',
    category: 'food_nutrition',
    questionHeading: 'What are the real benefits and limitations of spiced buttermilk (Chaas)?',
    shortSummary:
      'Chaas! The Afternoon Rescue: ~90% water + Na⁺/K⁺ electrolytes, homemade live cultures & jeera-ginger lightness—balanced honestly with salt, dairy lactose, and ORS medical limits.',
    detailedExplanation:
      'At 2 PM in 43°C Ahmedabad heat after six deliveries and a heavy lunch, Kabir feels like a "sleepy balloon" until Kaka churns a glass of fresh curd, cold water, a pinch of salt, roasted jeera, and ginger. Inside that glass is mostly water (~90%) plus gentle sodium (Na⁺) and potassium (K⁺) to replace sweat losses, live probiotic cultures when made at home, and far less sugar than fizzy sodas. Yet before Kabir drinks five glasses a day, he learns three key limits: (1) added salt requires caution for high blood pressure or kidney trouble (and packaged buttermilk can be extra salty without live cultures), (2) it is still dairy with remaining lactose, and (3) chaas is not medicine—vomiting, heavy diarrhea, or heatstroke demand true ORS and a doctor.',
    backgroundContext:
      'Churned in earthen matkas with fresh curd, cool water, roasted cumin (jeera), and ginger, homemade chaas is kept cold and finished the same day as an everyday summer post-lunch cooler instead of sugary sodas.',
    traditionalBelief:
      'Trusted across Indian summers ("Kaka’s afternoon rescue") to cool excess body heat and ease heavy post-thali fullness—best enjoyed as one mindful glass after lunch, never a bucket.',
    verifiedEvidence:
      'Nutritional analysis confirms homemade diluted chaas is ~90% water with modest sodium (Na⁺), potassium (K⁺), and lactic live cultures while remaining far lighter than sugar-sweetened cold drinks. Clinical guidance stresses critical boundaries: restrict sodium in hypertension or kidney disease, check packaged carton labels for high sodium and pasteurized absence of live cultures, respect milk allergies or lactose sensitivity, and treat vomiting, severe diarrhea, or heatstroke immediately with medically formulated ORS and clinical care rather than home drinks.',
    evidenceClassification: 'Scientifically Verified',
    featuredVideoUrl: '/videos/chaas-the-afternoon-rescue.mp4',
    featuredVideoTitle: 'Chaas! — The Afternoon Rescue (Benefits & Caveats)',
    featuredVideoAspect: 'landscape',
    threeLayers: [
      {
        layer: '1 · The Recipe & Hydration (~90% Water, Na⁺ & K⁺)',
        highlights: [
          'Churned from fresh curd + cold water + pinch of salt + roasted jeera + a little ginger.',
          'Provides ~90% water alongside gentle sodium (Na⁺) and potassium (K⁺) to replenish light sweat losses.',
        ],
      },
      {
        layer: '2 · The Good (Live Cultures, Spices & Light vs Soda)',
        highlights: [
          'Homemade fresh-curd chaas carries live probiotic cultures; roasted jeera & ginger calm post-meal heaviness.',
          'Far lighter in calories and free sugar than sugary fizzy cold drinks—keep homemade chaas cold and drink the same day.',
        ],
      },
      {
        layer: '3 · The Caveats (#1 Salt · #2 Dairy Lactose · #3 Not ORS Medicine)',
        highlights: [
          'Watch salt if managing high blood pressure or kidney trouble; check packaged cartons (often high sodium, possibly no live cultures).',
          'Still dairy with some lactose (skip if milk-allergic; start small if sensitive) — and vomiting, heavy diarrhea, or heatstroke need real ORS + a doctor.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Hydrates with ~90% water, mild Na⁺ & K⁺ + live homemade cultures', rating: 'The Good', tone: 'emerald' },
      { label: 'Much lighter & lower sugar than fizzy cold drinks', rating: 'The Good', tone: 'teal' },
      { label: 'Added sodium / salty packaged cartons (watch in high BP or kidney disease)', rating: 'Caveat: Salt', tone: 'amber' },
      { label: 'Still dairy containing lactose (avoid in milk allergy)', rating: 'Caveat: Dairy', tone: 'amber' },
      { label: 'Vomiting, heavy diarrhea or heatstroke (use WHO ORS + doctor)', rating: 'Not medicine', tone: 'rose' },
    ],
    takeaway:
      'One glass after lunch, not a bucket: chaas isn’t a miracle medicine, yet chilled homemade spiced chaas beats fizzy sodas as a light afternoon rescue.',
    references: [
      {
        title: 'Healthy Hydration & Sodium Moderation Guidance',
        organization: 'World Health Organization (WHO)',
        url: 'https://www.who.int/',
      },
    ],
    illustrationKey: 'hydration',
  },

  // C. EVERYDAY LIFESTYLE FACTS
  {
    id: 'ind-morning-light',
    category: 'everyday_lifestyle',
    questionHeading: 'Why is stepping into morning sunlight emphasized across both tradition & sleep science?',
    shortSummary:
      'Kabir & the Morning Sun: resets your SCN body clock (1,000–100,000 lux outdoors vs 100–500 lux indoors), triggers melatonin ~14 h later, and safely supports Vitamin D.',
    detailedExplanation:
      'At 2:07 AM, Kabir is wide awake on his phone because his body clock has drifted out of sync. Early next morning, Dadaji wakes him ("Utho Kabir chalo, suraj se milte hain") to face sunrise with water (Arghya / Surya Namaskar). As sleep science explains, morning daylight reaches specialized non-visual light-sensing cells in the retina wired directly to the brain’s master clock (SCN)—resetting alertness far better outdoors (~1,000–10,000 lux cloudy, up to ~100,000 lux sunny) than indoor rooms (~100–500 lux). Setting the clock early schedules evening melatonin roughly ~14 hours later so Kabir falls asleep calmly by 10:30, while gentle morning sun supports Vitamin D synthesis (never staring straight at the sun).',
    backgroundContext:
      'For generations, Indian mornings opened outdoors on courtyards and rooftops facing sunrise (Arghya / Surya Namaskar)—practices born before indoor LEDs and 2 AM phone screens.',
    traditionalBelief:
      'Traditional sunrise greeting ("Arghya — water offered to the sun, early to rise") cultivates daily discipline, calm energy, and harmony with the solar rhythm.',
    verifiedEvidence:
      'Circadian chronobiology confirms specialized non-image-forming retinal photoreceptors signal the brain’s suprachiasmatic nucleus (SCN) master clock; outdoor daylight delivers ~1,000–100,000 lux compared to ~100–500 lux indoors, anchoring evening melatonin rise roughly ~14 hours later. As the sun climbs higher, moderate UVB exposure triggers skin Vitamin D synthesis—while ophthalmologists stress never looking directly at the sun.',
    evidenceClassification: 'Scientifically Verified',
    featuredVideoUrl: '/videos/kabir-and-the-morning-sun.mp4',
    featuredVideoTitle: 'Kabir & the Morning Sun — Step Into Morning Light',
    featuredVideoAspect: 'landscape',
    threeLayers: [
      {
        layer: '1 · Resets Your Body Clock ("The Clock Listens to the Sky, Not the Bulb")',
        highlights: [
          'Special retinal light-sensing cells (not for seeing—for timing) signal the brain’s SCN master clock: "RESET: it’s morning."',
          'Outdoor light far outshines indoor bulbs: indoor room (~100–500 lux) vs cloudy outdoors (~1,000–10,000 lux) vs sunny morning (up to ~100,000 lux).',
        ],
      },
      {
        layer: '2 · Sleep Arrives on Time (~14 Hours Later)',
        highlights: [
          'Morning light sets the 24-hour timer so melatonin rises reliably ~14 hours later in the evening.',
          'Helps shift 2 AM wide-awake nights back toward calm, timely 10:30 PM sleep without straining.',
        ],
      },
      {
        layer: '3 · Gentle Vitamin D Synthesis & Eye Safety',
        highlights: [
          'As the morning sun climbs higher, UVB + skin synthesize Vitamin D—just a few gentle minutes are enough.',
          'Eye Safety Check: Benefit from outdoor brightness in your field of view—never stare straight at the sun.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Non-visual retinal cells reset the brain’s SCN master clock', rating: 'Scientifically verified', tone: 'emerald' },
      { label: 'Outdoor morning lux (~1k–100k) dwarfs indoor rooms (~100–500)', rating: 'Physics fact', tone: 'emerald' },
      { label: 'Early light schedules evening melatonin rise ~14 h later', rating: 'Well studied', tone: 'teal' },
      { label: 'Moderate morning UVB exposure stimulates Vitamin D', rating: 'Scientifically verified', tone: 'emerald' },
      { label: 'Never stare directly into the sun (protect eyes)', rating: 'Safety rule', tone: 'rose' },
    ],
    takeaway:
      'Tradition knew it, science explains it: step outside into morning light to reset your SCN clock, sleep ~14 hours later, and support gentle Vitamin D—never staring at the sun.',
    references: [
      {
        title: 'Circadian Rhythm & Light Guidance',
        organization: 'CDC / National Institute of General Medical Sciences',
        url: 'https://www.nigms.nih.gov/',
      },
    ],
    illustrationKey: 'sleep',
  },
  {
    id: 'ind-post-meal-sleepy',
    category: 'everyday_lifestyle',
    questionHeading: 'Why do we often feel sleepy right after a heavy afternoon meal?',
    shortSummary:
      'The Case of the 2:30 Slump: Inspector Ullu busts the brain-blood myth and uncovers a team-up between Sugar Spikes (orexin quieted), Rest & Digest, and the Body Clock’s circadian dip.',
    detailedExplanation:
      'At 2:30 PM on a Monday meeting, Kabir nods off at his desk right after a 1:00 PM Exhibit A lunch: a mountain of biryani, two butter naans, gulab jamun, and a sweet cold drink. Inspector Ullu investigates four suspects. First, "The Blood Rush" is cleared as a MYTH—the brain fiercely guards steady blood flow even during exercise. Instead, three real culprits team up: (1) Sugar Spikes from refined carbs raise glucose and quiet orexin (the brain’s stay-awake signal), (2) a big meal switches Body Mode to parasympathetic Rest & Digest slow mode, and (3) the circadian Body Clock has a built-in afternoon dip even without lunch. Case solved: eat a lighter lunch with protein & veggies, go easy on sugar, take a short walk, or grab a 15-minute power nap.',
    backgroundContext:
      'Across Indian households, post-lunch drowsiness ("food coma") was traditionally eased by moderate portions and taking 100 calm steps (shatapavali) after eating rather than eating excessively heavy refined carbs and staying seated.',
    traditionalBelief:
      'Common folklore blames "all the blood rushing out of the brain to the stomach," while traditional practice favors moderate ~80% portions and shatapavali after meals.',
    verifiedEvidence:
      'Physiology disproves major cerebral blood-flow theft (autoregulation keeps brain perfusion steady even during exercise). Real postprandial somnolence reflects a combined effect: rapid glucose rises suppress wakefulness-promoting hypothalamic orexin neurons, large meals elevate parasympathetic "rest-and-digest" tone, and early afternoon sits inside the human circadian post-lunch dip. Lighter protein-and-vegetable lunches, low-sugar choices, short walks, and brief 15-minute naps keep alertness sharp.',
    evidenceClassification: 'Scientifically Verified',
    featuredVideoUrl: '/videos/the-case-of-the-2-30-slump.mp4',
    featuredVideoTitle: 'The Case of the 2:30 Slump — An Inspector Ullu Mystery',
    featuredVideoAspect: 'landscape',
    threeLayers: [
      {
        layer: '1 · Myth Busted: Suspect #1 ("The Blood Rush")',
        highlights: [
          'Claim: "I steal blood from the brain down to the stomach!" — Verdict: MYTH.',
          'Your brain closely guards its own steady blood supply, even during vigorous exercise.',
        ],
      },
      {
        layer: '2 · The Real 3-Part Team (Orexin · Rest & Digest · Body Clock)',
        highlights: [
          'Suspect #2 (Sugar Spike + Insulin): Refined carbs spike glucose, quieting orexin—the brain’s stay-awake signal.',
          'Suspect #3 (Rest & Digest) + Suspect #4 (Body Clock): Heavy meals flip Body Mode to SLOW, deepening the natural early-afternoon circadian dip.',
        ],
      },
      {
        layer: '3 · Case Closed — 4 Steps to Stay Sharp at 2:30 PM',
        highlights: [
          '1. Eat a lighter lunch balanced with protein + veggies; 2. Go easy on sugar & refined carbs.',
          '3. Take a short walk after eating (shatapavali); 4. If possible, take a crisp 15-minute power nap.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Blood stolen from brain after lunch ("Blood Rush")', rating: 'Myth busted', tone: 'rose' },
      { label: 'Glucose spike quiets wakefulness-signal Orexin', rating: 'Scientifically verified', tone: 'emerald' },
      { label: 'Large meals shift autonomic tone into Rest & Digest slow mode', rating: 'Well studied', tone: 'teal' },
      { label: 'Natural circadian post-lunch dip (~1–3 PM) deepens with heavy carbs', rating: 'Circadian fact', tone: 'emerald' },
      { label: 'Lighter protein/veggie lunch, short walk & 15-min nap fix', rating: 'Actionable fix', tone: 'teal' },
    ],
    takeaway:
      'The 2:30 slump is a team job—not brain blood theft: swap ultra-heavy refined carbs for protein & veggies, walk after lunch, or take a 15-minute power nap.',
    references: [
      {
        title: 'Post-Meal Walking & Glucose Control Research',
        organization: 'NIH / PubMed Metabolic Studies',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
      },
    ],
    illustrationKey: 'fitness',
  },
  {
    id: 'ind-seasonal-eating',
    category: 'everyday_lifestyle',
    questionHeading: 'Why do traditional Indian households shift menus across Summer, Monsoon, and Winter?',
    shortSummary:
      'Seasons on the Plate (Ritucharya): ~96% water cucumbers & clay-pot cooling in Summer, hot fresh khichdi & west-coast breeding rest in Monsoon, and warming til, saag & makki in Winter.',
    detailedExplanation:
      'Seated on Amma’s kitchen shelf for forty years, Mitti the clay pot has watched India’s menu shift whenever the sky shifts. In hot Summer (Grishma), Amma serves ~96% water cucumbers, ~92% water watermelon, chaas, curd rice, and raw-mango panna while water seeping through Mitti’s porous clay evaporates and cools without electricity. When warm damp Monsoon (Varsha) arrives, microbes multiply quickly and leafy greens carry mud—so Amma swaps street pani puri and raw salads for hot khichdi & ginger tea while the West Coast honors the June 1–July 31 monsoon fishing ban so fish can breed. When crisp Winter (Shishir) arrives, menus warm up with makki ki roti, sarson ka saag, millet rotis, ghee, sweet carrots, and one sesame-jaggery til laddoo—living Ritucharya: fresh, local, and right on time.',
    backgroundContext:
      'Known in classical Indian household wisdom as Ritucharya ("ritu = season, charya = way of living")—"eat what’s fresh, eat what’s local, and the season does half the cooking."',
    traditionalBelief:
      'Living in step with Grishma (summer), Varsha (monsoon), and Shishir (winter) rather than forcing the exact same heavy or raw menu year-round.',
    verifiedEvidence:
      'Food science, thermodynamics, and ecology confirm every pillar: cucumbers (~96% water) and watermelon (~92%) aid summer hydration; evaporative seepage through porous earthenware genuinely removes latent heat without electricity; warm humid monsoon conditions accelerate bacterial food spoilage and soil-borne contamination on unwashed raw greens (supporting fresh hot cooked meals and June 1–July 31 west-coast fisheries conservation); and higher-energy lipids/complex carbs in winter match cooler thermoregulation.',
    evidenceClassification: 'Scientifically Verified',
    featuredVideoUrl: '/videos/seasons-on-the-plate.mp4',
    featuredVideoTitle: 'Seasons on the Plate — Mitti the Clay Pot on Ritucharya',
    featuredVideoAspect: 'landscape',
    threeLayers: [
      {
        layer: '1 · Summer (Grishma): ~96% Water Foods & Clay Cooling',
        highlights: [
          'Cucumber (~96% water), watermelon (~92%), chaas, curd rice & raw-mango panna turn lunch into hydration.',
          'Mitti the clay pot cools drinking water with zero electricity as microscopic seepage evaporates and carries heat away.',
        ],
      },
      {
        layer: '2 · Monsoon (Varsha): Hot Khichdi & June–July Fishing Rest',
        highlights: [
          'Warm damp air speeds bacterial growth & mud splash on leafy greens — Amma serves hot khichdi + ginger tea instead of raw salads or street stalls.',
          'Matches ecological stewardship: India’s west-coast monsoon fishing ban (1 June – 31 July) lets marine fish breed.',
        ],
      },
      {
        layer: '3 · Winter (Shishir) & Ritucharya ("Fresh · Local · On Time")',
        highlights: [
          'Crisp cold days feature nourishing warmth: makki ki roti, sarson ka saag, millet rotis, ghee, til-gul laddoo & winter carrots.',
          'Ritucharya Principle: Eat what’s fresh, eat what’s local in the market, and let the season do half the cooking.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Cucumber (~96%) & watermelon (~92% water) + chaas aid summer hydration', rating: 'Scientifically verified', tone: 'emerald' },
      { label: 'Porous earthen matka evaporative cooling without electricity', rating: 'Physics fact', tone: 'emerald' },
      { label: 'Warm damp monsoon increases spoilage & leafy-green contamination risk', rating: 'Public health fact', tone: 'teal' },
      { label: 'West-coast monsoon fishing ban (1 Jun – 31 Jul) protects fish breeding', rating: 'Documented policy', tone: 'emerald' },
      { label: 'Ritucharya local seasonal menus match climate & market freshness', rating: 'Cultural + Science', tone: 'teal' },
    ],
    takeaway:
      'Ritucharya — eat with the seasons: fresh, local, and right on time across hydrating summers, clean cooked monsoons, and warming winter harvests.',
    references: [
      {
        title: 'Dietary Diversity & Food Safety Basics',
        organization: 'World Health Organization (WHO)',
        url: 'https://www.who.int/',
      },
    ],
    illustrationKey: 'nutrition',
  },

  // D. INDIAN HISTORY & KNOWLEDGE
  {
    id: 'ind-math',
    category: 'history_knowledge',
    questionHeading: 'How did ancient Indian mathematicians transform global mathematics with Zero & Decimals?',
    shortSummary:
      'The Little Dot That Changed the World: Aryabhata’s place value & jyā (sine), Brahmagupta’s 628 CE zero rules, al-Khwarizmi’s algorithm & Fibonacci’s zephirum.',
    detailedExplanation:
      'When Anu sighs over "10 − 10 = ?", Zero pops off her desk screen to retrace a 1,500-year journey from India through Baghdad to Pisa. In 499 CE, Aryabhata codified base-10 place value ("from place to place, each is ten times the one before", turning 7 into 70 or 700) alongside jyā half-chords of a circle. What began as shunya bindu—an empty placeholder dot—became a full number in 628 CE when Brahmagupta defined zero arithmetic (5 − 5 = 0, 7 + 0 = 7, 3 × 0 = 0), unlocking crisp column math over Roman numerals. Passing through Baghdad’s House of Wisdom under al-Khwarizmi (whose name gave us algorithm, shunya became sifr, and jyā → jiba → jaib → Latin sinus gave us sine) and Fibonacci’s Liber Abaci in 1202 (zephirum → zero), that little dot now drives every price tag, rocket launch, and computer binary bit.',
    backgroundContext:
      'Traced across Sanskrit astronomy and arithmetic (Aryabhata 499 CE, Brahmagupta 628 CE), Baghdad’s House of Wisdom (c. 825 CE), and Renaissance Pisa (Fibonacci, Liber Abaci 1202 CE) into modern global science.',
    traditionalBelief:
      'Called shunya ("empty" / completeness) and written first as a tiny shunya-bindu dot holding an empty place before carrying its own mathematical laws.',
    verifiedEvidence:
      'Surviving manuscripts establish Aryabhata’s base-10 positional system (499 CE) and sine table (jyā), while Brahmagupta’s Brāhmasphuṭasiddhānta (628 CE) preserves the oldest explicit arithmetic laws treating zero as a true number. Historical translations confirm al-Khwarizmi’s treatise (c. 825 CE, root of "algorithm") carried Indian numerals and sifr westward, with Fibonacci (1202 CE, "zephirum" → "zero") spreading positional arithmetic across Europe and jyā evolving through Arabic jaib and Latin sinus into modern trigonometry’s sine.',
    evidenceClassification: 'Historically Documented',
    featuredVideoUrl: '/videos/the-little-dot-zero.mp4',
    featuredVideoTitle: 'शून्य · ZERO — The Little Dot That Changed the World',
    featuredVideoAspect: 'landscape',
    threeLayers: [
      {
        layer: '1 · India (499 & 628 CE): Place Value, Shunya & Zero Rules',
        highlights: [
          '499 CE (Aryabhata): "From place to place, each is ten times the one before" (7 -> 70 -> 700) plus jyā circle half-chords ("bowstring").',
          '628 CE (Brahmagupta): Turned the empty shunya-bindu dot into a real number with rules (5 − 5 = 0, 7 + 0 = 7, 3 × 0 = 0), beating clumsy Roman numerals.',
        ],
      },
      {
        layer: '2 · Baghdad (c. 825 CE) & Pisa (1202 CE): Linguistic Trail',
        highlights: [
          'Al-Khwarizmi -> Algoritmi -> "algorithm"; śūnya -> Arabic ṣifr -> Fibonacci’s zephirum -> "zero".',
          'Aryabhata’s Sanskrit jyā -> jiba -> misread as jaib ("a fold") -> Latin sinus -> modern "sine"!',
        ],
      },
      {
        layer: '3 · Today: Price Tags, Rocket Launches & Binary Computing',
        highlights: [
          'Fibonacci’s Liber Abaci (1202) declared: "With these nine figures, and the sign zero, any number can be written."',
          'Every price tag (₹1,000), rocket countdown (T−0), and digital computer bit (1s & 0s) rests on this Indian breakthrough.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Aryabhata (499 CE) base-10 place value & jyā half-chord tables', rating: 'Historically documented', tone: 'emerald' },
      { label: 'Brahmagupta (628 CE) explicit arithmetic laws for Zero', rating: 'Historically documented', tone: 'emerald' },
      { label: 'Al-Khwarizmi (c. 825 CE) -> "algorithm"; śūnya -> ṣifr -> "zero"', rating: 'Documented trail', tone: 'teal' },
      { label: 'Jyā -> jiba -> jaib -> Latin sinus -> "sine" etymology', rating: 'Verified linguistics', tone: 'emerald' },
      { label: 'Foundation of modern finance, engineering & binary computers', rating: 'Fact', tone: 'teal' },
    ],
    takeaway:
      '"So nothing… is actually everything!" — From shunya-bindu and Brahmagupta’s 628 CE rules through Baghdad and Pisa, India’s little dot runs the modern world.',
    references: [
      {
        title: 'History of Zero & Indian Mathematics',
        organization: 'UNESCO / MacTutor History of Mathematics Archive',
        url: 'https://mathshistory.st-andrews.ac.uk/',
      },
    ],
    illustrationKey: 'study',
  },
  {
    id: 'ind-ayurveda-history',
    category: 'history_knowledge',
    questionHeading: 'What is the documented history of Ayurveda and early surgical observation in India?',
    shortSummary: 'Systematic ancient treatises emphasizing diet, hygiene, herbal pharmacopoeia, and surgery.',
    detailedExplanation:
      'Classical foundational compendia—the Charaka Samhita (internal medicine & lifestyle) and Sushruta Samhita (surgical instruments & anatomy)—systematized clinical observation over two millennia ago.',
    backgroundContext:
      'Ayurveda literally translates to "Science / Knowledge of Life" (Ayur + Veda), focusing heavily on preventive daily routine (dinacharya).',
    traditionalBelief:
      'Health reflects dynamic balance among bodily functions, environment, digestion, and mental calm.',
    verifiedEvidence:
      'Historical medical scholarship recognizes Sushruta Samhita for detailed descriptions of over 100 surgical tools and reconstructive techniques; contemporary medicine advises testing individual herbal compounds clinically rather than assuming all herbs are risk-free.',
    evidenceClassification: 'Historically Documented',
    takeaway:
      'India’s medical heritage pioneered preventive lifestyle thinking—pair traditional diet wisdom with modern medical evidence.',
    references: [
      {
        title: 'Sushruta & Charaka Historical Medical Overview',
        organization: 'National Library of Medicine (NIH)',
        url: 'https://www.nlm.nih.gov/',
      },
    ],
    illustrationKey: 'preventive',
  },
  {
    id: 'ind-water-stepwells',
    category: 'history_knowledge',
    questionHeading: 'How did historical Indian stepwells (Baolis / Vavs) conserve scarce water sustainably?',
    shortSummary: 'Subterranean architectural marvels harvested monsoon aquifers while cooling communities.',
    detailedExplanation:
      'Across Gujarat and Rajasthan, monumental stepped stone wells like Rani ki Vav and Chand Baori reached deep groundwater levels year-round while providing shaded social sanctuaries.',
    backgroundContext:
      'Engineered to withstand decades of alternating monsoons and harsh dry droughts.',
    traditionalBelief:
      'Water reservoirs were honored as sacred civic trusts benefiting travelers and villages alike.',
    verifiedEvidence:
      'Architectural engineering studies confirm subterranean step layouts stabilize soil moisture, minimize surface evaporation compared to wide shallow ponds, and passively cool air 5–8°C below surface heat.',
    evidenceClassification: 'Historically Documented',
    takeaway:
      'Ancient Indian rainwater harvesting and groundwater engineering still inspire modern climate-resilient design.',
    references: [
      {
        title: 'Rani-ki-Vav (The Queen’s Stepwell) World Heritage',
        organization: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/',
      },
    ],
    illustrationKey: 'hydration',
  },
  {
    id: 'ind-nalanda',
    category: 'history_knowledge',
    questionHeading: 'What made Takshashila and Nalanda legendary centers of ancient learning?',
    shortSummary:
      'Two Lamps of Learning: Takshashila’s decentralized city of teachers (c. 6th c. BCE) and Nalanda’s residential university (c. 427 CE) — rigorous debate, Shilabhadra & Xuanzang’s 600+ texts.',
    detailedExplanation:
      'Over 2,500 years ago at the crossroads of Asia, Takshashila (c. 6th century BCE, modern Taxila) had no single walled campus—students around age 16 lived directly with master teachers of medicine, grammar, law, archery, and statecraft, exemplified in Buddhist accounts by Jivaka’s 7-year test searching in vain for a plant with zero healing use. Centuries later (c. 427 CE), the Gupta kings founded Nalanda in Magadha (Bihar): a vast residential university with courtyard dorms, lecture halls, libraries, and a water clock. In the 7th century, Chinese scholar Xuanzang passed the strict gatekeeper debate—where only 2 or 3 in every 10 applicants entered—to study logic, grammar, medicine, philosophy, and the Vedas under Shilabhadra before carrying over 600 texts home to translate. Though raids around 1200 CE extinguished Nalanda’s lamps, Taxila (1980) and Nalanda Mahavihara (2016) endure as UNESCO World Heritage Sites.',
    backgroundContext:
      'Spanning from c. 6th century BCE Takshashila through c. 427 CE Gupta-era Nalanda Mahavihara—two distinct models of scholarship united by courageous debate and questioning.',
    traditionalBelief:
      'Teachers, far-traveled learners crossing mountains and deserts, and fearless critical debate kept learning burning like a lamp across centuries.',
    verifiedEvidence:
      'UNESCO archaeological records confirm both Taxila (inscribed 1980) and Nalanda Mahavihara (inscribed 2016) as historic centers of international scholarship. Classical Buddhist narratives preserve Jivaka’s botanical field test at Takshashila, while 7th-century Chinese pilgrim Xuanzang’s detailed travelogue records Nalanda’s water clock, strict gatekeeper admissions debate (2–3 per 10), curriculum (logic, grammar, medicine, philosophy, Vedas), head abbot Shilabhadra, 600+ manuscripts carried to Chang’an, and c. 1200 CE destruction.',
    evidenceClassification: 'Historically Documented',
    featuredVideoUrl: '/videos/two-lamps-takshashila-nalanda.mp4',
    featuredVideoTitle: 'Two Lamps of Learning — Takshashila & Nalanda',
    featuredVideoAspect: 'landscape',
    threeLayers: [
      {
        layer: '1 · Takshashila (c. 6th Century BCE — No Single Campus)',
        highlights: [
          'Located at a bustling caravan crossroads (modern Taxila, Pakistan) — students (~16) moved directly into famous teachers’ homes.',
          'Taught medicine, grammar, law, archery & statecraft; Buddhist texts tell of Jivaka’s 7-year test finding "no plant without a healing use."',
        ],
      },
      {
        layer: '2 · Nalanda (c. 427 CE — Residential Courtyard University)',
        highlights: [
          'Founded in Magadha (Bihar) with red-brick courtyard rooms, lecture halls, a vast library, and a daily water clock.',
          'Gatekeeper debate admitted just 2–3 in 10 applicants; Xuanzang studied under Shilabhadra alongside peers from China, Korea, Tibet & Central Asia.',
        ],
      },
      {
        layer: '3 · Courage to Question & UNESCO Legacy (1980 / 2016)',
        highlights: [
          'Taught philosophy, logic, grammar, medicine & Vedas — above all, learning by open debate until the answer stood true.',
          'Xuanzang carried 600+ texts home; devastated c. 1200 CE, both Taxila (1980) and Nalanda (2016) are UNESCO World Heritage Sites.',
        ],
      },
    ],
    verdictBreakdown: [
      { label: 'Takshashila decentralized city-of-teachers model (c. 6th c. BCE)', rating: 'Historically documented', tone: 'emerald' },
      { label: 'Nalanda Gupta-founded residential university & water clock (c. 427 CE)', rating: 'UNESCO verified', tone: 'emerald' },
      { label: 'Xuanzang 7th c. record: gatekeeper debate (2–3/10) & 600+ texts', rating: 'Primary chronicle', tone: 'teal' },
      { label: 'Jivaka’s botanical field test ("no plant without healing use")', rating: 'Textual tradition', tone: 'amber' },
      { label: 'Taxila (1980) & Nalanda Mahavihara (2016) heritage sites', rating: 'UNESCO World Heritage', tone: 'emerald' },
    ],
    takeaway:
      'Great teachers, students crossing mountains and deserts, and the courage to question and debate until truth holds clear: the two lamps of Takshashila and Nalanda.',
    references: [
      {
        title: 'Archaeological Site of Nalanda Mahavihara & Taxila',
        organization: 'UNESCO World Heritage Centre',
        url: 'https://whc.unesco.org/en/list/1502/',
      },
    ],
    illustrationKey: 'study',
  },

  // E. SCIENTIFIC FACTS
  {
    id: 'sci-memory',
    category: 'scientific_facts',
    questionHeading: 'How does the human brain actually form and store lasting memories?',
    shortSummary: 'Fast hippocampal indexing converts into durable cortical networks during rest & recall.',
    detailedExplanation:
      'Every time you study a new concept, neurons fire together across synapses, briefly indexing the experience in the hippocampus before gradually integrating into widespread neocortical storage.',
    backgroundContext:
      'Explains scientifically why Active Recall and 7–9 hours of sleep drastically outpace late-night cramming.',
    traditionalBelief:
      'Calm repetition (manana / svadhyaya) followed by quiet rest aids deep remembrance.',
    verifiedEvidence:
      'Neuroscience demonstrates long-term potentiation (LTP) strengthens active synapses while slow-wave sleep replays daytime firing patterns cleanly into long-term memory.',
    evidenceClassification: 'Scientifically Verified',
    takeaway:
      'Test yourself after learning and protect sleep—your brain literally rewires memories overnight.',
    references: [
      {
        title: 'Brain Basics: Memory & Sleep Consolidation',
        organization: 'National Institute of Neurological Disorders and Stroke (NIH)',
        url: 'https://www.ninds.nih.gov/',
      },
    ],
    illustrationKey: 'memory',
  },
  {
    id: 'sci-dreaming',
    category: 'scientific_facts',
    questionHeading: 'Why do humans dream every night—even when we forget most dreams by morning?',
    shortSummary: 'REM dreaming processes emotional experiences and builds unexpected cognitive associations.',
    detailedExplanation:
      'During Rapid Eye Movement (REM) sleep cycles, the brain exhibits high cortical activity with muted stress chemistry (noradrenaline pauses), stitching memories together creatively.',
    backgroundContext:
      'We typically pass through 4–5 REM cycles each night, especially in the early morning hours.',
    traditionalBelief:
      'Often seen across cultures as reflective symbols of daily hopes or unspoken worries.',
    verifiedEvidence:
      'Sleep neuroimaging confirms REM dreaming helps strip raw emotional sting from stressful experiences and integrates remote concepts—cutting sleep short to wake 2 hours early steals heavy REM cycles.',
    evidenceClassification: 'Scientifically Verified',
    takeaway:
      'Full morning sleep cycles restore emotional resilience and creative problem-solving.',
    references: [
      {
        title: 'Sleep Architecture & REM Dream Science',
        organization: 'National Institutes of Health (NIH)',
        url: 'https://www.nhlbi.nih.gov/health/sleep',
      },
    ],
    illustrationKey: 'sleep',
  },
  {
    id: 'sci-music-focus',
    category: 'scientific_facts',
    questionHeading: 'How does music help or hurt student concentration while studying?',
    shortSummary: 'Familiar instrumental audio masks room noise; lyrics compete directly with reading comprehension.',
    detailedExplanation:
      'Whether music boosts study focus depends heavily on lyrics, tempo predictability, and task difficulty.',
    backgroundContext:
      'Understanding auditory interference helps learners pick the right audio environment for deep reading vs repetitive practice.',
    traditionalBelief:
      'Classical ragas and serene instrumental tones calm restless attention.',
    verifiedEvidence:
      'Cognitive studies find lyrical vocals trigger phonological-loop interference—slowing down dense reading or writing—whereas low-volume predictable instrumental music or steady ambient sound helps mask distracting room noise.',
    evidenceClassification: 'Scientifically Verified',
    takeaway:
      'Choose silence or soft instrumental music when reading/writing; save lyrical songs for breaks.',
    references: [
      {
        title: 'Background Audio & Reading Comprehension Research',
        organization: 'American Psychological Association (APA)',
        url: 'https://www.apa.org/',
      },
    ],
    illustrationKey: 'focus',
  },
  {
    id: 'sci-forgetting',
    category: 'scientific_facts',
    questionHeading: 'Why do we forget things so fast—and is forgetting actually useful for intelligence?',
    shortSummary: 'Active pruning clears trivial clutter while spaced retrieval preserves what truly matters.',
    detailedExplanation:
      'German psychologist Hermann Ebbinghaus charted how rapidly unreviewed trivia drops, yet neuroscientists show controlled forgetting prevents noisy overload.',
    backgroundContext:
      'Trying to memorize everything indiscriminately clutters working retrieval speed.',
    traditionalBelief:
      'Revisit foundational lessons gently across days rather than memorizing once.',
    verifiedEvidence:
      'Every time you retrieve an almost-forgotten idea at spaced intervals (Days 1, 3, 7, 14), synaptic retrieval strength jumps—flattening the forgetting curve dramatically.',
    evidenceClassification: 'Scientifically Verified',
    takeaway:
      'Brief spaced reviews at widening gaps beat hours of frantic single-night memorization.',
    references: [
      {
        title: 'Spacing Effect & Forgetting Curve Psychology',
        organization: 'Association for Psychological Science (APS)',
        url: 'https://www.psychologicalscience.org/',
      },
    ],
    illustrationKey: 'memory',
  },
];

export const SEED_DAILY_WISDOM_TIPS: DailyTip[] = [
  {
    id: 'dw-health-hydration',
    domain: 'health',
    categoryTag: 'Hydration',
    title: 'Begin mornings with a full glass of plain water before coffee',
    summary:
      'Overnight breathing naturally leaves your body mildly dehydrated; rehydrating first boosts alertness smoothly.',
    whyItMatters:
      'Even slight fluid deficit impairs short-term working memory, mood stability, and physical energy.',
    howToImplement:
      'Leave a clean glass or stainless bottle beside your bed or kettle every evening.',
    expectedBenefits: 'Clearer morning alertness, smoother digestion, and fewer tension headaches.',
    relatedTopicId: 'nutrition-balanced-eating',
  },
  {
    id: 'dw-health-202020',
    domain: 'health',
    categoryTag: 'Eye Health',
    title: 'Look 20 feet away for 20 seconds every 20 minutes of screens',
    summary:
      'Continuous close screen focus locks ciliary focusing muscles and cuts natural blink rate nearly in half.',
    whyItMatters:
      'Relieves dry, burning eyes and tension headaches during intense coding or study sprints.',
    howToImplement:
      'Glance calmly out toward distant trees or a far wall whenever a study timer chimes.',
    expectedBenefits: 'Lower digital eye strain and steadier afternoon concentration.',
    relatedTopicId: 'eye-health-essentials',
  },
  {
    id: 'dw-health-posture',
    domain: 'health',
    categoryTag: 'Posture & Movement',
    title: 'Stand and roll your shoulders back every 45 minutes',
    summary:
      'Prolonged desk slumping compresses lower-back discs and tightens chest and neck muscles.',
    whyItMatters:
      'Brief 2-minute micro-breaks restore blood flow and prevent evening neck stiffness.',
    howToImplement:
      'Stand up while taking calls or sipping water, reaching arms upward gently for 20 seconds.',
    expectedBenefits: 'Healthier spine posture, eased shoulder tension, and refreshed focus.',
    relatedTopicId: 'physical-fitness-everyday',
  },
  {
    id: 'dw-study-recall',
    domain: 'study',
    categoryTag: 'Active Recall',
    title: 'Write 3 takeaways with your book closed after reading',
    summary:
      'Passive highlighting feels productive while creating weak exam recall; retrieving from scratch locks ideas in.',
    whyItMatters:
      'Effortful retrieval signals your hippocampus which concepts deserve durable cortical storage.',
    howToImplement:
      'Reserve the final 5 minutes of every Pomodoro to test yourself on blank paper.',
    expectedBenefits: 'Stronger long-term exam recall in less total study time.',
    relatedTopicId: 'active-recall-spaced-repetition',
  },
  {
    id: 'dw-study-pomodoro',
    domain: 'study',
    categoryTag: 'Pomodoro & Focus',
    title: 'Use one 25-minute timer to conquer starting dread',
    summary:
      'Big assignments feel overwhelming; starting with just one protected 25-minute sprint breaks inertia.',
    whyItMatters:
      'Working memory recovers cleanly when intense focus alternates with brief screen-free rests.',
    howToImplement:
      'Put your phone in another room, pick one clear sub-task, and hit start.',
    expectedBenefits: 'Lower procrastination, calmer focus, and higher quality daily study output.',
    relatedTopicId: 'pomodoro-technique',
  },
  {
    id: 'dw-study-spacing',
    domain: 'study',
    categoryTag: 'Spaced Repetition',
    title: 'Revisit tough notes on Day 1, Day 3, and Day 7',
    summary:
      'Reviewing key ideas across spaced intervals interrupts the forgetting curve cleanly.',
    whyItMatters:
      'Eliminates stressful all-nighters by building retrieval strength progressively.',
    howToImplement:
      'Use the first 15 minutes of evening study to flip briefly through earlier cards.',
    expectedBenefits: 'Confident recall across semesters with far lower pre-exam anxiety.',
    relatedTopicId: 'exam-preparation-strategies',
  },
  {
    id: 'dw-life-morning',
    domain: 'lifestyle',
    categoryTag: 'Morning Routine',
    title: 'Protect your first 20 waking minutes without social feeds',
    summary:
      'Checking chaotic alerts immediately floods attention with reactive stress before your day begins.',
    whyItMatters:
      'Calm morning light, water, and one clear intention set emotional tone for hours.',
    howToImplement:
      'Use an inexpensive bedside clock instead of opening phone apps in bed.',
    expectedBenefits: 'Calmer emotional poise, deeper focus, and higher personal agency.',
    relatedTopicId: 'sleep-five-simple-tips',
  },
  {
    id: 'dw-life-detox',
    domain: 'lifestyle',
    categoryTag: 'Digital Detox',
    title: 'Create a device charging station outside the bedroom',
    summary:
      'Removing glowing screens from nightstand reach stops effortless midnight scrolling cycles.',
    whyItMatters:
      'Preserves evening melatonin onset and protects deep restorative REM sleep stages.',
    howToImplement:
      'Plug phones into a hallway or desk charger 45 minutes prior to sleep.',
    expectedBenefits: 'Faster sleep onset and significantly fresher morning energy.',
    relatedTopicId: 'concentration-focus-habits',
  },
  {
    id: 'dw-life-organize',
    domain: 'lifestyle',
    categoryTag: 'Positive Habits',
    title: 'Prepare tomorrow’s top 3 priorities before closing your desk',
    summary:
      'Writing tomorrow’s next steps clears nagging evening reminders from working memory.',
    whyItMatters:
      'Lets evenings stay genuinely restful while giving tomorrow morning effortless momentum.',
    howToImplement:
      'Jot 3 realistic check-boxes on a small index card at shutdown time.',
    expectedBenefits: 'Reduced mental clutter, clearer mornings, and steady daily consistency.',
    relatedTopicId: 'time-management-daily-planning',
  },
];

export const REMINDER_TEMPLATES: Array<{
  title: string;
  description: string;
  category: ReminderCategory;
  repeat: 'daily' | 'weekly' | 'none';
}> = [
  { title: 'Drink a glass of water', description: 'Hydration check-in', category: 'health', repeat: 'daily' },
  { title: '20-20-20 Screen & Eye Break', description: 'Look 20 ft away for 20 sec & stretch shoulders', category: 'health', repeat: 'daily' },
  { title: 'Take a 15-minute brisk walk', description: 'Gentle post-meal or afternoon movement', category: 'health', repeat: 'daily' },
  { title: 'Wind down for restful sleep', description: 'Dim lights & place phone on charger outside bed', category: 'health', repeat: 'daily' },
  { title: 'Medication / Supplement Check (Self-Entered)', description: 'Follow your personal prescribed schedule', category: 'health', repeat: 'daily' },
  { title: 'Start 25-Min Pomodoro Study Block', description: 'Phone away, one clear study milestone', category: 'study', repeat: 'daily' },
  { title: '15-Min Spaced Review of Yesterday’s Notes', description: 'Active recall check before new material', category: 'study', repeat: 'daily' },
  { title: 'Coding & Problem-Solving Practice', description: 'Hands-on active practice session', category: 'study', repeat: 'weekly' },
  { title: 'Morning Sunlight & Stretch Routine', description: '10 min daylight + calm breathing before screens', category: 'lifestyle', repeat: 'daily' },
  { title: 'Evening Reading & Journal Reflection', description: 'Capture 1 lesson & 1 small win in My Experience', category: 'lifestyle', repeat: 'daily' },
];

export function getFactOfTheDay(facts: IndianFact[]): IndianFact | undefined {
  if (!facts.length) return undefined;
  const dayNum = Math.floor(Date.now() / 86400000);
  return facts[dayNum % facts.length];
}

export function getRotatingDailyTips(tips: DailyTip[]): {
  health: DailyTip | undefined;
  study: DailyTip | undefined;
  lifestyle: DailyTip | undefined;
} {
  const dayNum = Math.floor(Date.now() / 86400000);
  const pick = (domain: 'health' | 'study' | 'lifestyle') => {
    const list = tips.filter((t) => t.domain === domain);
    return list.length ? list[dayNum % list.length] : undefined;
  };
  return {
    health: pick('health'),
    study: pick('study'),
    lifestyle: pick('lifestyle'),
  };
}

export function getTopicQuizQuestions(topic: HealthTopic): ExpertQuizQuestion[] {
  const slideChecks: ExpertQuizQuestion[] = topic.slides
    .filter((s) => s.knowledgeCheck && s.knowledgeCheck.options.length >= 2)
    .map((s, idx) => {
      const kc = s.knowledgeCheck!;
      const padded: [string, string, string, string] = [
        kc.options[0] || 'Continue daily healthy balance',
        kc.options[1] || 'Seek medical evaluation if persistent',
        kc.options[2] || 'Ignore all rest and warning signs',
        kc.options[3] || 'None of the above',
      ];
      return {
        id: `${topic.id}-slide-q-${idx}`,
        question: kc.question,
        options: padded,
        correctIndex: kc.correctIndex,
        explanation: kc.explanation,
      };
    });

  const baseExtras: ExpertQuizQuestion[] =
    topic.domain === 'study'
      ? [
          {
            id: `${topic.id}-extra-s1`,
            question: `When applying principles from "${topic.title}", which study mindset yields the strongest long-term mastery?`,
            options: [
              'Consistent focused intervals paired with active self-testing and adequate sleep',
              'Multi-tasking across three messaging feeds while skimming chapters',
              'Replacing sleep altogether during exam week',
              'Highlighting every word in two different colors without testing recall',
            ],
            correctIndex: 0,
            explanation:
              'Focused, distraction-free study paired with active recall and restorative sleep builds lasting neural comprehension.',
          },
          {
            id: `${topic.id}-extra-s2`,
            question: 'What is the smartest way to respond when an intense study block starts causing eye or mental fatigue?',
            options: [
              'Power through 6 uninterrupted hours without looking away',
              'Take a brief 5-minute screen-free movement, hydration, and 20-20-20 eye break',
              'Switch immediately to rapid short-form social feeds',
              'Skip meals until midnight',
            ],
            correctIndex: 1,
            explanation:
              'Brief screen-free movement, water, and distant eye viewing reset working memory and ocular comfort safely.',
          },
        ]
      : [
          {
            id: `${topic.id}-extra-h1`,
            question: `Which everyday action best aligns with "${topic.title}" for lasting wellness?`,
            options: [
              'Extreme weekend-only routines mixed with zero weekday sleep',
              'Small, repeatable daily habits practiced gently and consistently',
              'Replacing licensed medical visits with unverified trend cleanses',
              'Ignoring warning signs that interfere with daily functioning',
            ],
            correctIndex: 1,
            explanation:
              'Sustainable small habits build durable health outcomes far more reliably than short-lived extremes.',
          },
          {
            id: `${topic.id}-extra-h2`,
            question: 'How should educational health guidance on Natural Lifestyle be used alongside personal care?',
            options: [
              'As general preventive education while consulting qualified healthcare professionals for personal symptoms or diagnoses',
              'As a full replacement for doctors, diagnostics, or prescriptions',
              'Strictly during hospital emergencies only',
              'Without ever checking reputable medical references',
            ],
            correctIndex: 0,
            explanation:
              'Our platform offers general wellness awareness grounded in WHO/CDC/NHS/Mayo guidance—individual concerns deserve a clinician.',
          },
        ];

  return [...slideChecks, ...baseExtras].slice(0, 4);
}
