import type {
  IndianFact,
  IndianFactVideo,
  IndianStoryScene,
  IndianStorySceneKind,
} from '../types/health';

export interface MotivationalSlide {
  id: string;
  category:
    | 'Health & Wellness'
    | 'Student Motivation'
    | 'Self-Discipline'
    | 'Mental Peace'
    | 'Positive Thinking'
    | 'Personal Development'
    | 'Healthy Habits'
    | 'Success & Consistency';
  headline: string;
  message: string;
  attribution?: string;
  backdropTheme: 'courtyard_dawn' | 'emerald_mist' | 'navy_stars' | 'amber_study' | 'lotus_calm' | 'horizon_path';
}

export const INDIAN_MOTIVATIONAL_SLIDES: MotivationalSlide[] = [
  {
    id: 'mot-health',
    category: 'Health & Wellness',
    headline: 'Your health is an investment, not an expense.',
    message:
      'Every mindful meal, walk in morning light, and hour of calm sleep strengthens your future energy.',
    attribution: 'Natural Lifestyle Wellness Principle',
    backdropTheme: 'courtyard_dawn',
  },
  {
    id: 'mot-student',
    category: 'Student Motivation',
    headline: 'Curiosity turns tough chapters into lifelong wisdom.',
    message:
      'Focus on understanding why an idea works rather than rushing only to memorize.',
    attribution: 'Cognitive Learning Approach',
    backdropTheme: 'amber_study',
  },
  {
    id: 'mot-discipline',
    category: 'Self-Discipline',
    headline: 'Discipline is choosing what you want most over what you want now.',
    message:
      'Silencing distractions for just 25 calm minutes creates pride that lasts all evening.',
    attribution: 'Mindful Productivity Maxim',
    backdropTheme: 'navy_stars',
  },
  {
    id: 'mot-peace',
    category: 'Mental Peace',
    headline: 'Take care of your mind, and your mind will take care of you.',
    message:
      'Pause periodically for three slow breaths and step outside for natural daylight.',
    attribution: 'Mind-Body Balance Note',
    backdropTheme: 'lotus_calm',
  },
  {
    id: 'mot-positive',
    category: 'Positive Thinking',
    headline: 'Notice one quiet cultural or scientific wonder every single day.',
    message:
      'A thankful, observant mind turns ordinary routines—lighting a lamp, sipping water—into joy.',
    attribution: 'Daily Reflection Reminder',
    backdropTheme: 'emerald_mist',
  },
  {
    id: 'mot-growth',
    category: 'Personal Development',
    headline: 'You do not rise to the level of your goals. You fall to the level of your systems.',
    message:
      'Design your home and study desk so healthy, focused choices become the easiest default.',
    attribution: 'James Clear (Atomic Habits)',
    backdropTheme: 'horizon_path',
  },
  {
    id: 'mot-habits',
    category: 'Healthy Habits',
    headline: 'Small progress every day leads to remarkable results.',
    message:
      'Adding one colorful vegetable, a 10-minute walk, or 5 flashcards compounds gently across months.',
    attribution: 'Everyday Growth Principle',
    backdropTheme: 'courtyard_dawn',
  },
  {
    id: 'mot-consistency',
    category: 'Success & Consistency',
    headline: 'If you miss one day, get gently back on track the next.',
    message:
      'Real consistency is built with kindness and persistence—not exhausting all-or-nothing streaks.',
    attribution: 'James Clear (“Never Miss Twice” Habit Rule)',
    backdropTheme: 'navy_stars',
  },
];

// Strictly verified real YouTube videos checked via oEmbed (never fabricated)
export const INDIAN_FACT_VIDEOS: Record<string, IndianFactVideo[]> = {
  'ind-tulsi': [
    {
      title: '5 Unknown Holy Basil Benefits That Will Surprise You',
      creatorName: 'Tipsy Healthtender',
      youtubeId: 'WLRmdFJvzYE',
      sourceUrl: 'https://www.youtube.com/watch?v=WLRmdFJvzYE',
      note: 'General botanical overview; use as herbal culinary knowledge alongside clinical care.',
    },
  ],
  'ind-curd': [
    {
      title: 'The Gut-Friendly Drink You Can Make at Home! (Probiotic Gut Health)',
      creatorName: 'Dr. Pal Manickam',
      youtubeId: 'dywClpZeNDk',
      sourceUrl: 'https://www.youtube.com/watch?v=dywClpZeNDk',
      note: 'Physician-led discussion of fermented dairy probiotics and gut microbiome support.',
    },
  ],
  'ind-turmeric': [
    {
      title: 'Is Turmeric Milk Really Healthy?',
      creatorName: 'Dr. Pal Manickam',
      youtubeId: '3_ZVloOLtXY',
      sourceUrl: 'https://www.youtube.com/watch?v=3_ZVloOLtXY',
      note: 'Dr. Pal explores turmeric (curcumin) in warm milk and separates science from myth.',
    },
  ],
  'ind-millets': [
    {
      title: 'Should You Eat Millets Every Day?',
      creatorName: 'Gut Feeling with Dr Pal - Podcast',
      youtubeId: 'aPKd06zBsew',
      sourceUrl: 'https://www.youtube.com/watch?v=aPKd06zBsew',
      note: 'Clinical nutrition conversation on dietary fiber, glycemic steadiness, and millets.',
    },
    {
      title: 'Balanced Fiber & Whole-Food Grocery Choices',
      creatorName: 'Dr. Pal Manickam',
      youtubeId: 'LnOnRKsn98A',
      sourceUrl: 'https://www.youtube.com/watch?v=LnOnRKsn98A',
    },
  ],
  'ind-buttermilk': [
    {
      title: 'The Gut-Friendly Drink You Can Make at Home!',
      creatorName: 'Dr. Pal Manickam',
      youtubeId: 'dywClpZeNDk',
      sourceUrl: 'https://www.youtube.com/watch?v=dywClpZeNDk',
    },
  ],
  'ind-fermented-breakfast': [
    {
      title: 'Understanding Metabolic Health, Visceral Fat & Prevention',
      creatorName: 'Dr. Pal Manickam',
      youtubeId: 'lCqfy4-J9cY',
      sourceUrl: 'https://www.youtube.com/watch?v=lCqfy4-J9cY',
    },
  ],
  'ind-morning-light': [
    {
      title: 'How does your body know what time it is? — Circadian Rhythm',
      creatorName: 'TED-Ed (Marco A. Sotomayor)',
      youtubeId: 'Y8ZXOfWUbms',
      sourceUrl: 'https://www.youtube.com/watch?v=Y8ZXOfWUbms',
    },
    {
      title: 'Essentials: Sleep Toolkit for Optimizing Sleep & Sleep-Wake Timing',
      creatorName: 'Dr. Andrew Huberman',
      youtubeId: 'RTgJSQtvo88',
      sourceUrl: 'https://www.youtube.com/watch?v=RTgJSQtvo88',
    },
  ],
  'ind-math': [
    {
      title: 'The Man Who Made Zero a Number (Brahmagupta)',
      creatorName: 'PastSplice History',
      youtubeId: 'OZKNlgQnOjY',
      sourceUrl: 'https://www.youtube.com/watch?v=OZKNlgQnOjY',
    },
  ],
  'ind-water-stepwells': [
    {
      title: 'Rani ki Vav: A Stepwell Engineering Marvel',
      creatorName: 'HISTORY TV18',
      youtubeId: 'TqWONmur-Q0',
      sourceUrl: 'https://www.youtube.com/watch?v=TqWONmur-Q0',
    },
  ],
  'ind-nalanda': [
    {
      title: 'Nalanda Mahavihara • UNESCO World Heritage Monument',
      creatorName: 'Ancient Echoes',
      youtubeId: 'TSpwijwZFeM',
      sourceUrl: 'https://www.youtube.com/watch?v=TSpwijwZFeM',
    },
  ],
  'sci-memory': [
    {
      title: 'How memories form and how we lose them',
      creatorName: 'TED-Ed (Catharine Young)',
      youtubeId: 'yOgAbKJGrTA',
      sourceUrl: 'https://www.youtube.com/watch?v=yOgAbKJGrTA',
    },
  ],
  'sci-dreaming': [
    {
      title: 'Why do we dream?',
      creatorName: 'TED-Ed (Amy Adkins)',
      youtubeId: '2W85Dwxx218',
      sourceUrl: 'https://www.youtube.com/watch?v=2W85Dwxx218',
    },
  ],
  'sci-forgetting': [
    {
      title: 'How memories form and how we lose them',
      creatorName: 'TED-Ed (Catharine Young)',
      youtubeId: 'yOgAbKJGrTA',
      sourceUrl: 'https://www.youtube.com/watch?v=yOgAbKJGrTA',
    },
  ],
};

function makeStandardTail(
  fact: IndianFact,
  startNum: number,
  env: string
): IndianStoryScene[] {
  return [
    {
      id: `${fact.id}-sc-${startNum}`,
      sceneNumber: startNum,
      heading: 'Belief vs. Verified Evidence',
      caption: fact.evidenceClassification,
      narrationText: `Comparing tradition and evidence: Tradition holds that ${fact.traditionalBelief} Meanwhile, verified research shows: ${fact.verifiedEvidence}`,
      visualKind: 'evidence_scale',
      environmentLabel: `${env} — Evidence Check`,
      durationSec: 11,
    },
    {
      id: `${fact.id}-sc-${startNum + 1}`,
      sceneNumber: startNum + 1,
      heading: 'Key Wisdom Takeaway',
      caption: fact.takeaway,
      narrationText: `Key takeaway: ${fact.takeaway}`,
      visualKind: 'takeaway_lantern',
      environmentLabel: `${env} — Summary`,
      durationSec: 9,
    },
  ];
}

const CUSTOM_STORY_ARCS: Record<
  string,
  Omit<IndianStoryScene, 'id' | 'sceneNumber'>[]
> = {
  'ind-tulsi': [
    {
      heading: 'Scene 1 — Culture: Morning Care, Evening Lamp & Tulsi Vivah',
      caption: 'Faith turned daily care into a habit — keeping a helpful herb close at every door.',
      dialogue: [
        { speaker: 'Bee', line: 'Psst… you’re not a rose or a mango tree either. So why do humans give YOU a throne?' },
        { speaker: 'Tulsi', line: 'Sit, little one. My story has three layers: Culture, Chemistry, and Ecology.' },
      ],
      narrationText:
        'For millions of families, Tulsi is cherished alongside Goddess Lakshmi and Lord Vishnu—watered each morning, lit with an evening lamp, and honored at Tulsi Vivah in Kartik.',
      visualKind: 'tulsi_courtyard_water',
      environmentLabel: 'Layer 1 • Culture',
      durationSec: 10,
    },
    {
      heading: 'Scene 2 — Chemistry: Eugenol (C₁₀H₁₂O₂), Ursolic & Rosmarinic Acid',
      caption: 'Why does Tulsi smell like cloves? Lab studies explore antimicrobial & partial stress support.',
      dialogue: [
        { speaker: 'Bee', line: 'Okay… but why do you smell like cloves?' },
        { speaker: 'Tulsi', line: 'That is eugenol—plus ursolic and rosmarinic acid! Small human stress trials are promising, not proven.' },
      ],
      narrationText:
        'Tulsi owes its signature aroma to eugenol—the exact aromatic molecule found in cloves—alongside ursolic and rosmarinic acid studied in laboratories.',
      visualKind: 'tulsi_molecules',
      environmentLabel: 'Layer 2 • Chemistry',
      durationSec: 10,
    },
    {
      heading: 'Scene 3 — Ecology & Reality Check: Pollinators, Nets & 24h Oxygen Myth',
      caption: 'Part prayer, part pharmacy, part garden — feeding bees while debunking 24-hour oxygen myths.',
      dialogue: [
        { speaker: 'Mosquito', line: 'Bzz… nice house. One little pot on the porch is not a full shield!' },
        { speaker: 'Tulsi', line: 'True—humans use nets, repellent, and no standing water! And no plant gives oxygen in the dark.' },
      ],
      narrationText:
        'While lab Tulsi oil repels mosquitoes, real protection needs mosquito nets and removing standing water. Meanwhile, purple blossoms feed bees—and photosynthesis pauses in the dark.',
      visualKind: 'tulsi_grandma_story',
      environmentLabel: 'Layer 3 • Home Ecology',
      durationSec: 10,
    },
  ],
  'ind-diya': [
    {
      heading: 'Scene 1 — 1 · Sandhya: A Prayer You Can See',
      caption: 'When the lights go out at dusk, Dadi lights an earthen clay diya beside Meera.',
      dialogue: [
        { speaker: 'Meera', line: 'Dadi! A tiny clay lamp? My phone torch is way brighter!' },
        { speaker: 'Dadi', line: 'At sandhya when day meets night: "Tamaso mā jyotirgamaya"—lead me from darkness to light.' },
      ],
      narrationText:
        'At sandhya, when day meets night, lighting a soft warm lamp at the door marks a tranquil twilight boundary—a prayer you can see.',
      visualKind: 'diya_dusk_home',
      environmentLabel: 'Layer 1 • Sandhya Twilight',
      durationSec: 9,
    },
    {
      heading: 'Scene 2 — 2 · The Craft: River Clay, Cotton & Soil',
      caption: 'Shaped by the village potter with cotton wick and mustard oil or ghee — zero waste.',
      dialogue: [
        { speaker: 'Meera', line: 'And when a clay diya breaks, Dadi?' },
        { speaker: 'Dadi', line: 'It goes right back to the soil. No plastic, no waste.' },
      ],
      narrationText:
        'For thousands of years before electricity, riverbank clay shaped by the village potter, a hand-rolled cotton wick, and mustard oil or ghee illuminated evenings sustainably.',
      visualKind: 'diya_dusk_home',
      environmentLabel: 'Layer 2 • Earthen Craft',
      durationSec: 9,
    },
    {
      heading: 'Scene 3 — 3 · The Science & Myth Check: ~1,800 K Glow vs Soot',
      caption: 'Warm amber low-blue light supports wind-down; keep a window open since smoke does not clean air.',
      dialogue: [
        { speaker: 'Meera', line: 'Wait—so diya smoke doesn’t purify the air like Mummy says?' },
        { speaker: 'Dadi', line: 'Every flame makes a little soot—keep a window open, while the warm 1,800 K glow lets the body slow down.' },
      ],
      narrationText:
        'Unlike 6,000 K blue-rich phone torches that signal daytime and delay melatonin, a ~1,800 K diya flame shines warm amber—and flame-gazing (trataka) offers partial calm, never medicine or air purification.',
      visualKind: 'diya_circadian_amber',
      environmentLabel: 'Layer 3 • Science & Verdict',
      durationSec: 10,
    },
  ],
  'ind-rangoli': [
    {
      heading: 'Scene 1 — Chinti the Ant & Morning Dots (1 · Dots, 2 · Lines, 3 · Symmetry)',
      caption: 'Before sunrise, Paati links grid dots with continuous 4-way and 8-way symmetrical curves.',
      dialogue: [
        { speaker: 'Meera', line: 'Paati, why do we draw a rangoli at the door every morning? Nobody even looks!' },
        { speaker: 'Paati', line: 'Somebody always looks. Grandmothers solved spatial math puzzles here long before textbooks.' },
      ],
      narrationText:
        'At dawn, clean thresholds come alive with dots and looping curves folded four ways and eight ways into living spatial geometry.',
      visualKind: 'rangoli_threshold',
      environmentLabel: 'Layer 1 • Symmetry for the Mind',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Colour = Welcome & Rice Flour Breakfast',
      caption: 'Vibrant welcome colours for guests plus coarse rice flour feeding Chinti the Ant & sparrows first.',
      dialogue: [
        { speaker: 'Meera', line: 'Paati! Ants! They are eating it!' },
        { speaker: 'Paati', line: 'Good—that is why I draw with rice flour, not chalk. They eat first before we eat.' },
      ],
      narrationText:
        'Unbleached coarse rice flour greets every guest warmly while feeding backyard ants and birds first—vanishing naturally by evening with zero waste.',
      visualKind: 'rangoli_geometry_nature',
      environmentLabel: 'Layers 2 & 3 • Welcome & Ecology',
      durationSec: 9,
    },
  ],
  'ind-footwear': [
    {
      heading: 'Scene 1 — Arre Ruko! The Doorstep Border',
      caption: 'After rushing home in rain-soaked shoes, Dadi reminds Mira why shoes pause outside.',
      dialogue: [
        { speaker: 'Mira', line: 'But why, Dadi? It’s only a little mud!' },
        { speaker: 'Dadi', line: 'This doorstep is a border. We sit, eat, pray, and little Chintu crawls on this floor all day.' },
      ],
      narrationText:
        'Stepping from muddy streets across the veranda threshold separates hurried roads outside from clean floor-level family life inside.',
      visualKind: 'footwear_threshold',
      environmentLabel: 'Layer 1 & 2 • Doorstep Sanctuary',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Microbiology 101: >400,000 Bacteria Per Shoe',
      caption: 'University of Arizona sampling counted over 400,000 bacteria on average on shoe exteriors.',
      narrationText:
        'Environmental microbiology confirms street soles carry over 400,000 bacteria and indoor dust—making a doorstep shoe rack effortless family hygiene.',
      visualKind: 'footwear_microbes_shield',
      environmentLabel: 'Layer 3 • Microbiology Evidence',
      durationSec: 9,
    },
  ],
  'ind-bells': [
    {
      heading: 'Scene 1 — Ring & Listen: Cutting Through the Noisy Street',
      caption: 'One clear ring quiets horns, shouts, and phone pings ("HONK! PING! BUZZ").',
      dialogue: [
        { speaker: 'Meera', line: 'Paati, it’s so noisy! Why do we ring the bell before we go in?' },
        { speaker: 'Paati', line: 'Don’t ask. Ring it… and listen. One clear, strong sound, and the little noises step aside.' },
      ],
      narrationText:
        'Stepping from a loud street of horns and phone alerts, ringing the temple bell once creates an instant auditory pause.',
      visualKind: 'bell_temple_arch',
      environmentLabel: 'Layer 1 • Acoustic Doorway',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Why Bronze Sings: Copper, Tin & Calm Focus',
      caption: 'Bronze sustains its warm hum into silence ("Outside: hurry | Inside: quiet").',
      dialogue: [
        { speaker: 'Paati', line: 'Copper and tin keep singing long after you let go—follow the hum all the way into silence.' },
        { speaker: 'Chinti the Ant', line: 'I was sitting on the bell—I felt that in all six legs!' },
      ],
      narrationText:
        'Cast bronze sustains a gradual acoustic decay that anchors scattered thoughts into quiet presence—"I am here now"—even without unproven 7-second brain-sync myths.',
      visualKind: 'bell_acoustics_focus',
      environmentLabel: 'Layers 2 & 3 • Resonance & Presence',
      durationSec: 9,
    },
  ],
  'ind-sankranti': [
    {
      heading: 'Scene 1 — Pre-Dawn Rooftop: Solar Rashi Chakra & Uttarayan',
      caption: 'Around January 14–15, the Sun steps into Makar and days begin growing longer.',
      dialogue: [
        { speaker: 'Meera', line: 'Dadi, it’s so cold! Why are we up on the roof before the sun?' },
        { speaker: 'Dadi', line: 'Today the Sun steps into Makar and follows Uttarayan—soon days grow longer and winter lets go.' },
      ],
      narrationText:
        'Following the solar Rashi Chakra around January 14–15, Makar Sankranti marks lengthening daylight alongside newly harvested grain and sugarcane.',
      visualKind: 'sankranti_kites_sun',
      environmentLabel: 'Layer 1 • The Sun',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Til-Gul Sweets & Sunny Terrace Kites',
      caption: 'Warming sesame-jaggery laddoos ("Til-gul ghya, god god bola!") plus morning sunlight kites.',
      dialogue: [
        { speaker: 'Meera', line: 'And these laddoos and kites, Dadi?' },
        { speaker: 'Dadi', line: 'Rich sesame & jaggery warm us indoors while kites pull everyone up into morning sunshine!' },
      ],
      narrationText:
        'Nutrient-dense sesame-jaggery sweets support winter energy while joyous rooftop kite play ("Kai po che!") encourages outdoor Vitamin D sunshine.',
      visualKind: 'sankranti_sesame_jaggery',
      environmentLabel: 'Layers 2 & 3 • Sweets & Sky',
      durationSec: 9,
    },
  ],
  'ind-curd': [
    {
      heading: 'Scene 1 — Nani’s Bedtime Jaman Ritual & Live Cultures',
      caption: 'One spoon of yesterday’s dahi (jaman) ferments milk overnight into tangy live cultures.',
      dialogue: [
        { speaker: 'Nani', line: 'Bas ek chammach kal ka dahi… aur subah tak jam jayega.' },
        { speaker: 'Meera', line: 'Nani, today is so hot! Why does cool dahi make spicy food feel better?' },
      ],
      narrationText:
        'A spoonful of starter ("jaman") seeds friendly bacteria overnight, turning milk into probiotic dahi while milk proteins soothe chilli heat.',
      visualKind: 'curd_thali',
      environmentLabel: 'Layer 1 & 2 • Jaman & Cooling Thali',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Pre-Broken Lactose & Gentle Protein',
      caption: 'Fermentation breaks down lactose and milk proteins so dahi is easier to digest than plain milk.',
      dialogue: [
        { speaker: 'Meera', line: 'Nani, shall I save a spoon for tomorrow?' },
        { speaker: 'Nani', line: 'Yes, dear—one small spoon carries tomorrow’s jaman forward.' },
      ],
      narrationText:
        'Because fermentation pre-breaks lactose and proteins into smaller pieces, fresh curd nourishes the gut gently alongside bioavailable calcium.',
      visualKind: 'curd_probiotics',
      environmentLabel: 'Layer 3 • Gentle Digestion',
      durationSec: 9,
    },
  ],
  'ind-turmeric': [
    {
      heading: 'Scene 1 — Shy Curcumin & The Strict Liver Gatekeeper',
      caption: 'Haldi enters the kitchen pot while curcumin struggles past the gut wall and liver alone.',
      dialogue: [
        { speaker: 'Meera', line: 'Daadi! Why do you always add black pepper after the haldi? Every single time!' },
        { speaker: 'Daadi', line: 'Curcumin barely crosses the gut wall—unless it brings piperine and blooms in warm ghee.' },
      ],
      narrationText:
        'Golden curcumin struggles past the gut wall and is quickly cleared by the liver gatekeeper unless paired with black pepper’s piperine.',
      visualKind: 'turmeric_spice_box',
      environmentLabel: 'Layer 1 • Gut & Liver Gatekeeper',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — 1998 Study (~20× Absorption) & Fat-Soluble Ghee',
      caption: '2 g curcumin + 20 mg piperine raised blood curcumin ~20× (Shoba G. et al., 1998).',
      narrationText:
        'Scientific trials confirm adding 20 mg piperine multiplies blood curcumin ~20-fold, while blooming in hot ghee or oil dissolves curcumin that would otherwise clump in water.',
      visualKind: 'turmeric_piperine',
      environmentLabel: 'Layers 2 & 3 • Piperine & Ghee',
      durationSec: 9,
    },
  ],
  'ind-millets': [
    {
      heading: 'Scene 1 — Rainless Sonpur & Aajji’s Three Friends',
      caption: 'Ragi (~344 mg Ca), Jowar (gluten-free fibre), & Bajra (8 mg Fe, 11.6 g protein) stay vibrant in drought.',
      dialogue: [
        { speaker: 'Meera', line: 'Aajji, why is your field still green when the paddy and well went dry?' },
        { speaker: 'Aajji', line: 'Meet my three old friends: Ragi, Jowar, and Bajra—deep roots thriving on a third of the water!' },
      ],
      narrationText:
        'Using roughly 300–400 mm seasonal water versus 1,000+ mm for rice, Ragi, Jowar, and Bajra supply extraordinary calcium, iron, protein, and gluten-free fibre.',
      visualKind: 'millets_harvest',
      environmentLabel: 'Layer 1 & 2 • Deep Roots & Minerals',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Hot Jowar Bhakri & Steady Diya Energy',
      caption: 'Slow-release nutrition glows steadily all evening unlike quick-sugar spikes.',
      narrationText:
        'ICMR-NIN Indian Food Composition Tables back why millet bhakris fuel steady energy until nightfall: small grains, deep roots, strong people.',
      visualKind: 'millets_nutrition_bars',
      environmentLabel: 'Layer 3 • Steady Diya Energy',
      durationSec: 9,
    },
  ],
  'ind-fermented-breakfast': [
    {
      heading: 'Scene 1 — 10:00 PM Kitchen: Lacto & Crew Report for Night Shift',
      caption: 'Overnight fermentation snips proteins into amino acids and synthesizes B1 & B2 vitamins.',
      dialogue: [
        { speaker: 'Arjun', line: 'Amma, it’s ten at night. Why are you making breakfast already?' },
        { speaker: 'Amma', line: 'Idli is made overnight by a team you never see—snipped proteins, B vitamins, and unlocked minerals.' },
      ],
      narrationText:
        'From 10 PM until sunrise, Lacto’s friendly bacteria break proteins into easy amino acids, brew B1 and B2 vitamins, and break phytic acid locks.',
      visualKind: 'idli_steam_kitchen',
      environmentLabel: 'Layer 1 & 2 • Night Shift Biology',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — 6:00 AM Cloud-Light Idli & Unlocking Iron/Zinc',
      caption: 'CO₂ bubbles aerate the batter before clean oil-free steaming (Soak · Grind · Wait · Steam).',
      dialogue: [
        { speaker: 'Arjun', line: 'So bacteria pre-digested my breakfast? Mmm. Light as a cloud.' },
        { speaker: 'Amma', line: 'Soak, grind, wait overnight, then steam—let the night shift do the work.' },
      ],
      narrationText:
        'Releasing trapped CO₂ overnight lifts idli batter gently before clean steaming—leaving half the digestion done before your first bite.',
      visualKind: 'fermentation_bubbles',
      environmentLabel: 'Layer 3 • Mineral Unlock & Steam',
      durationSec: 9,
    },
  ],
  'ind-buttermilk': [
    {
      heading: 'Scene 1 — 43°C Ahmedabad Afternoon & Kaka’s Churned Chaas',
      caption: 'Fresh curd, water, jeera, and ginger hydrate (~90% water, Na⁺/K⁺) far lighter than sugary sodas.',
      dialogue: [
        { speaker: 'Kabir', line: 'Kaka, I’m so full and hot at 43°C—that chaas feels like magic! I’ll drink five glasses!' },
        { speaker: 'Kaka', line: 'Cold water, fresh curd, roasted jeera, ginger—one glass after lunch refreshes best!' },
      ],
      narrationText:
        'Made fresh from curd, cool water, roasted cumin, and ginger, homemade chaas delivers ~90% water, gentle sodium/potassium, and live cultures without soda sugar.',
      visualKind: 'chaas_earthen_pot',
      environmentLabel: 'Layer 1 & 2 • Hydration & Cultures',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Hold On, Superhero: The Three Honest Caveats',
      caption: 'Watch added salt/packaged labels, dairy lactose, and always choose ORS + a doctor for severe illness.',
      dialogue: [
        { speaker: 'Mentor', line: 'Hold on, superhero! Watch salt with blood pressure, skip if milk-allergic, and never replace ORS.' },
        { speaker: 'Kabir', line: 'One glass after lunch—not a bucket! Got it.' },
      ],
      narrationText:
        'Clinicians remind us chaas still carries dairy lactose and salt—keep portions modest in hypertension or kidney care, read packaged labels, and use ORS plus medical care for vomiting or heatstroke.',
      visualKind: 'curd_probiotics',
      environmentLabel: 'Layer 3 • Salt, Dairy & ORS Limits',
      durationSec: 9,
    },
  ],
  'ind-morning-light': [
    {
      heading: 'Scene 1 — 2:07 AM Awake vs Dadaji’s Sunrise Call',
      caption: 'Indoor screens (~100–500 lux) scramble clocks; outdoor sunrise (~1,000–100,000 lux) resets SCN timing.',
      dialogue: [
        { speaker: 'Kabir', line: 'Neend hi nahi aati… every night my clock stays wide awake at 2 AM!' },
        { speaker: 'Dadaji', line: 'Utho Kabir chalo, suraj se milte hain—your clock listens to the sky, not the bulb.' },
      ],
      narrationText:
        'Stepping outdoors into sunrise lets specialized non-visual retinal cells reset your SCN master clock with 1,000 to 100,000 lux brightness.',
      visualKind: 'morning_sun_terrace',
      environmentLabel: 'Layer 1 • SCN Reset & Lux',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Melatonin ~14 Hours Later & Safe Vitamin D',
      caption: 'Morning light locks timely 10:30 sleep plus gentle skin UVB (never staring directly at sun).',
      dialogue: [
        { speaker: 'Kabir', line: 'Dadaji, uthiye! Suraj intezaar kar raha hai!' },
        { speaker: 'Dadaji', line: 'Shabaash, beta—tradition knew it, and sleep science explains it.' },
      ],
      narrationText:
        'Anchoring morning light prompts evening melatonin ~14 hours later while moderate daytime sun supports Vitamin D safely without staring at the sun.',
      visualKind: 'diya_circadian_amber',
      environmentLabel: 'Layers 2 & 3 • 14h Clock & Vitamin D',
      durationSec: 9,
    },
  ],
  'ind-post-meal-sleepy': [
    {
      heading: 'Scene 1 — 2:30 PM Slump & Inspector Ullu Busts the Blood Myth',
      caption: 'Your brain guards steady blood flow; the real culprits are Sugar Spikes, Rest & Digest, and Body Clock.',
      dialogue: [
        { speaker: 'Priya', line: 'Kabir! Wake up. The client is literally asking you a question!' },
        { speaker: 'Inspector Ullu', line: 'Brain blood theft is a myth—glucose quiets orexin while a big lunch deepens your circadian dip.' },
      ],
      narrationText:
        'Contrary to myth, the brain keeps steady blood supply; refined-carb glucose surges quiet orexin and amplify Rest & Digest alongside the afternoon body-clock dip.',
      visualKind: 'afternoon_nap_meal',
      environmentLabel: 'Layer 1 & 2 • Inspector Ullu Case',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Case Closed: Protein, Veggies, Walk & 15-Min Nap',
      caption: 'Four practical fixes keep Kabir wide awake at 2:30 PM next day.',
      narrationText:
        'A lighter lunch with protein and veggies, less refined sugar, a short post-meal walk, and a crisp 15-minute power nap solve the 2:30 slump cleanly.',
      visualKind: 'millets_nutrition_bars',
      environmentLabel: 'Layer 3 • Stay Sharp Plan',
      durationSec: 9,
    },
  ],
  'ind-seasonal-eating': [
    {
      heading: 'Scene 1 — Mitti the Clay Pot Across Grishma & Varsha',
      caption: 'Porous clay cooling + ~96% water cucumbers in summer; hot fresh khichdi & June–July fishing rest in monsoon.',
      dialogue: [
        { speaker: 'Kabir', line: 'Amma! It’s boiling outside—what’s for lunch, and why no corner pani puri in the rain?' },
        { speaker: 'Mitti', line: 'When damp monsoon air grows germs fast, Amma serves hot khichdi—plus west-coast boats rest from June 1 to July 31.' },
      ],
      narrationText:
        'From ~96% water summer cucumbers and evaporative earthen clay cooling to piping hot monsoon khichdi, menus adapt smartly to heat and microbes.',
      visualKind: 'seasonal_monsoon_plates',
      environmentLabel: 'Layers 1 & 2 • Summer & Monsoon',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Winter Shishir Warmth & Ritucharya',
      caption: 'Makki roti, sarson ka saag, sweet carrots, and one til laddoo — "Eat what’s fresh and local."',
      dialogue: [
        { speaker: 'Kabir', line: 'So tomorrow’s menu is… whatever the market has?' },
        { speaker: 'Amma', line: 'Ab samjhe! Eat with the seasons: fresh, local, right on time.' },
      ],
      narrationText:
        'Ritucharya honors fresh, local seasonal harvests—hydrating foods in dry heat, freshly cooked hygiene in rains, and warming whole grains in winter.',
      visualKind: 'fermentation_bubbles',
      environmentLabel: 'Layer 3 • Winter & Ritucharya',
      durationSec: 9,
    },
  ],
  'ind-math': [
    {
      heading: 'Scene 1 — 499 & 628 CE: Aryabhata’s Place Value & Brahmagupta’s Rules',
      caption: 'From shunya-bindu placeholder to 5 − 5 = 0, column math, and jyā (bowstring) circle chords.',
      dialogue: [
        { speaker: 'Anu', line: 'Ugh. Zero is just… nothing. Why do we even need it?' },
        { speaker: 'Zero', line: 'Brahmagupta gave me rules in 628 CE—making column arithmetic effortless next to Roman numerals.' },
      ],
      narrationText:
        'Starting with Aryabhata’s base-10 place value (499 CE) and Brahmagupta’s 628 CE arithmetic laws, shunya unlocked modern mathematics.',
      visualKind: 'math_zero_scroll',
      environmentLabel: 'Layer 1 • India 499–628 CE',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Baghdad, Pisa & Digital Computing ("Nothing Is Everything")',
      caption: 'Al-Khwarizmi -> algorithm, śūnya -> ṣifr -> zero, and jyā -> sinus -> sine power rockets & code.',
      narrationText:
        'Carried through Baghdad’s House of Wisdom and Fibonacci’s Liber Abaci (1202), India’s little dot powers price tags, rocket launches, and binary code.',
      visualKind: 'nalanda_scholars_hall',
      environmentLabel: 'Layers 2 & 3 • Global Journey',
      durationSec: 9,
    },
  ],
  'ind-ayurveda-history': [
    {
      heading: 'Scene 1 — Charaka & Sushruta Manuscripts',
      caption: 'Ancient medical compendia systematically recorded diet, sleep, and surgical craft.',
      narrationText:
        'Over two millennia ago, the Charaka and Sushruta Samhitas cataloged daily preventive habits alongside intricate botanical observations.',
      visualKind: 'ayurveda_herbal_manuscript',
      environmentLabel: 'Classical Medical Library',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Respecting Heritage Alongside Clinical Rigor',
      caption: 'Preventive routine insights inspire wellness while herbs need modern testing.',
      narrationText:
        'Historical scholarship celebrates Sushruta’s surgical pioneers—while modern medicine advises testing herbal remedies clinically for safe dosing.',
      visualKind: 'tulsi_molecules',
      environmentLabel: 'Integrated Historical Context',
      durationSec: 9,
    },
  ],
  'ind-water-stepwells': [
    {
      heading: 'Scene 1 — Descending Into Shaded Sandstone Steps',
      caption: 'Hundreds of cool symmetrical stone terraces drop gently toward deep groundwater.',
      narrationText:
        'In arid Western India, villagers walked down carved subterranean staircases inside baolis and vavs to reach protected cool water all year.',
      visualKind: 'stepwell_baoli_cutaway',
      environmentLabel: 'Historic Gujarat Stepwell',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Evaporation Shield & Aquifer Recharge',
      caption: 'Deep vertical shafts keep water cool and trap seasonal monsoon runoff sustainably.',
      narrationText:
        'Architectural engineering confirms deep shaded shafts dramatically lower surface evaporation while passively cooling surrounding stone walls by several degrees.',
      visualKind: 'stepwell_baoli_cutaway',
      environmentLabel: 'Hydrology Engineering Cross-Section',
      durationSec: 9,
    },
  ],
  'ind-nalanda': [
    {
      heading: 'Scene 1 — Takshashila (c. 6th c. BCE): City of Teachers & Jivaka',
      caption: 'No single campus — young scholars stayed with masters of medicine, grammar, law & statecraft.',
      narrationText:
        'At Takshashila, students around age sixteen sought master scholars across town—where Jivaka searched for days and learned no plant lacked healing value.',
      visualKind: 'nalanda_scholars_hall',
      environmentLabel: 'Layer 1 • Takshashila Crossroads',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Nalanda (c. 427 CE): Xuanzang, Gate Debates & UNESCO Heritage',
      caption: 'Only 2–3 in 10 passed gatekeeper debate; Xuanzang carried 600+ texts home after studying under Shilabhadra.',
      narrationText:
        'Founded in Bihar around 427 CE with courtyard dorms and a water clock, Nalanda welcomed international scholars from China, Korea, Tibet, and Central Asia before both sites became UNESCO World Heritage ruins.',
      visualKind: 'math_zero_scroll',
      environmentLabel: 'Layers 2 & 3 • Nalanda & Legacy',
      durationSec: 9,
    },
  ],
  'sci-memory': [
    {
      heading: 'Scene 1 — Sparking Neurons & Hippocampal Filing',
      caption: 'Fresh ideas light rapid temporary connections inside the brain’s hippocampus.',
      narrationText:
        'As you read actively or solve problems aloud, electric pulses fire across hippocampal synapses creating fragile fresh memory traces.',
      visualKind: 'brain_synapse_memory',
      environmentLabel: 'Neural Circuitry Canvas',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Deep Sleep & Active Recall Consolidation',
      caption: 'Overnight waves transfer indexed traces smoothly into sturdy cortical memory.',
      narrationText:
        'Sleep neuroscience proves slow-wave sleep replays daytime firing patterns cleanly into long-term cortical memory—especially when reinforced by recall.',
      visualKind: 'brain_synapse_memory',
      environmentLabel: 'Overnight Consolidation View',
      durationSec: 9,
    },
  ],
  'sci-dreaming': [
    {
      heading: 'Scene 1 — Entering Rapid Eye Movement (REM) Nightscape',
      caption: 'As morning nears, vivid dream stages weave daytime emotions safely without stress chemicals.',
      narrationText:
        'During REM dreaming cycles, visual and emotional brain hubs glow brightly while adrenaline-related stress signals drop quiet.',
      visualKind: 'rem_dream_nightscape',
      environmentLabel: 'REM Sleep Architecture',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Emotional Sorting & Creative Links',
      caption: 'Dreams soften tough emotional memories and test unexpected associative links.',
      narrationText:
        'Neuroimaging indicates REM sleep integrates daytime events calmly, helping you wake emotionally steadier and creatively refreshed.',
      visualKind: 'brain_synapse_memory',
      environmentLabel: 'Sleep Neuroscience Lab',
      durationSec: 9,
    },
  ],
  'sci-music-focus': [
    {
      heading: 'Scene 1 — Vocals vs. Gentle Instrumental Sound',
      caption: 'Lyrical songs pull verbal attention away from dense textbook sentences.',
      narrationText:
        'While studying a tough chapter, spoken lyrics compete for the exact language channel your brain needs to comprehend reading.',
      visualKind: 'music_focus_waves',
      environmentLabel: 'Study Acoustics Space',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Clean Instrumental Masking Strategy',
      caption: 'Soft predictable instrumentals mask noisy hallways without stealing verbal bandwidth.',
      narrationText:
        'Choosing quiet instrumentals or ambient rain during reading preserves full working-memory comprehension.',
      visualKind: 'music_focus_waves',
      environmentLabel: 'Cognitive Phonological Loop',
      durationSec: 9,
    },
  ],
  'sci-forgetting': [
    {
      heading: 'Scene 1 — The Steep Ebbinghaus Drop',
      caption: 'Unreviewed trivia slips steeply within hours so the brain stays uncluttered.',
      narrationText:
        'Right after a single passive lecture, rapid natural forgetting begins clearing minor unorganized noise.',
      visualKind: 'forgetting_curve_graph',
      environmentLabel: 'Memory Retention Curve',
      durationSec: 8,
    },
    {
      heading: 'Scene 2 — Flattening the Curve on Days 1, 3 & 7',
      caption: 'Short recall checkpoints lift memory stability higher every round.',
      narrationText:
        'Practising 5-minute active recall on Day 1, Day 3, and Day 7 tells your brain to lock the concept in long-term.',
      visualKind: 'forgetting_curve_graph',
      environmentLabel: 'Spaced Repetition Graph',
      durationSec: 9,
    },
  ],
};

function inferVisualForUnknownFact(fact: IndianFact): IndianStorySceneKind {
  if (fact.category === 'food_nutrition') return 'curd_thali';
  if (fact.category === 'history_knowledge') return 'ayurveda_herbal_manuscript';
  if (fact.category === 'scientific_facts') return 'brain_synapse_memory';
  if (fact.category === 'everyday_lifestyle') return 'morning_sun_terrace';
  return 'tulsi_courtyard_water';
}

export function getStoryScenesForFact(fact: IndianFact): IndianStoryScene[] {
  if (fact.storyScenes && fact.storyScenes.length > 0) {
    return fact.storyScenes;
  }

  const customSteps = CUSTOM_STORY_ARCS[fact.id];
  if (customSteps) {
    const base: IndianStoryScene[] = customSteps.map((s, idx) => ({
      ...s,
      id: `${fact.id}-sc-${idx + 1}`,
      sceneNumber: idx + 1,
    }));
    const env = base[0]?.environmentLabel || 'Story Studio';
    return [...base, ...makeStandardTail(fact, base.length + 1, env)];
  }

  // Fallback builder for Admin-created new Indian Facts (each gets its own content-driven 4-scene story)
  const fallbackKind = inferVisualForUnknownFact(fact);
  return [
    {
      id: `${fact.id}-sc-1`,
      sceneNumber: 1,
      heading: 'Scene 1 — The Everyday Question',
      caption: fact.questionHeading,
      narrationText: `${fact.questionHeading} ${fact.shortSummary}`,
      visualKind: fallbackKind,
      environmentLabel: 'Cultural & Science Prelude',
      durationSec: 9,
    },
    {
      id: `${fact.id}-sc-2`,
      sceneNumber: 2,
      heading: 'Scene 2 — Deeper Explanation',
      caption: fact.detailedExplanation,
      narrationText: `${fact.detailedExplanation} ${fact.backgroundContext}`,
      visualKind: fallbackKind,
      environmentLabel: 'Story Context',
      durationSec: 10,
    },
    ...makeStandardTail(fact, 3, 'Evidence Check'),
  ];
}

export function getVideosForIndianFact(fact: IndianFact): IndianFactVideo[] {
  if (fact.videos && fact.videos.length > 0) return fact.videos;
  return INDIAN_FACT_VIDEOS[fact.id] || [];
}
