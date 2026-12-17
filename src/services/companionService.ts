import type { ExpertProfile, HealthTopic, IndianFact } from '../types/health';

export interface CompanionReply {
  text: string;
  suggestedLinks?: Array<{ label: string; to: string }>;
  sourceMode: 'gemini' | 'grounded-local';
}

export async function askLifestyleCompanion(params: {
  query: string;
  topics: HealthTopic[];
  facts: IndianFact[];
  experts: ExpertProfile[];
}): Promise<CompanionReply> {
  const { query, topics, facts, experts } = params;
  const q = query.trim();
  const ql = q.toLowerCase();

  // Build concise factual context summary for optional live Gemini route
  const contextSummary = [
    `Topics (${topics.length}): ${topics
      .slice(0, 12)
      .map((t) => `${t.title} (${t.domain || 'health'})`)
      .join('; ')}`,
    `Indian Facts (${facts.length}): ${facts
      .slice(0, 8)
      .map((f) => f.questionHeading)
      .join('; ')}`,
    `Experts: ${experts.map((e) => `${e.name} (${e.areaOfExpertise})`).join('; ')}`,
  ].join('\n');

  try {
    const res = await fetch('/api/companion/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: q, contextSummary }),
    });
    if (res.ok) {
      const data = (await res.json()) as { available?: boolean; reply?: string };
      if (data.available && data.reply) {
        return {
          text: data.reply,
          sourceMode: 'gemini',
          suggestedLinks: inferRelevantLinks(ql, topics),
        };
      }
    }
  } catch {
    // Graceful fallback to grounded platform assistant below
  }

  return {
    ...buildGroundedLocalReply(ql, topics, facts, experts),
    sourceMode: 'grounded-local',
  };
}

function inferRelevantLinks(
  ql: string,
  topics: HealthTopic[]
): Array<{ label: string; to: string }> {
  const links: Array<{ label: string; to: string }> = [];
  if (ql.includes('pomodoro') || ql.includes('study') || ql.includes('exam') || ql.includes('schedule')) {
    links.push({ label: 'Pomodoro Lesson', to: '/present/pomodoro-technique' });
    links.push({ label: 'Study Smart Library', to: '/study' });
  }
  if (ql.includes('sleep') || ql.includes('tired')) {
    links.push({ label: 'Sleep Hygiene Lesson', to: '/present/sleep-five-simple-tips' });
  }
  if (ql.includes('india') || ql.includes('tulsi') || ql.includes('turmeric') || ql.includes('curd') || ql.includes('culture')) {
    links.push({ label: 'Explore India Uncovered', to: '/india-uncovered' });
  }
  if (ql.includes('expert') || ql.includes('pal') || ql.includes('huberman') || ql.includes('abdaal')) {
    links.push({ label: 'Wisdom From Experts', to: '/experts' });
  }
  if (links.length === 0 && topics[0]) {
    links.push({ label: 'Explore Dashboard', to: '/' });
  }
  return links.slice(0, 3);
}

function buildGroundedLocalReply(
  ql: string,
  topics: HealthTopic[],
  facts: IndianFact[],
  experts: ExpertProfile[]
): { text: string; suggestedLinks: Array<{ label: string; to: string }> } {
  // 1. Symptom / medical emergency or diagnosis check -> Responsible guidance first
  if (
    /(diagnose|medication dose|chest pain|fever|diabetes cure|disease|symptom|pill|prescription|pain)/i.test(
      ql
    )
  ) {
    return {
      text:
        'I cannot diagnose medical conditions or recommend treatments/medications. For persistent, worsening, or urgent symptoms (such as chest pain, high fever, dizziness, or unusual discomfort), please consult a licensed physician or urgent care clinic promptly.\n\nFor general preventive wellness education (hydration, balanced nutrition, sleep routines, and liver/heart awareness grounded in WHO/CDC/Mayo Clinic references), you can explore our Health & Wellness library or ask Dr. Pal / Doctor Mike lessons.',
      suggestedLinks: [
        { label: 'Health & Wellness Library', to: '/health' },
        { label: 'Wisdom From Experts', to: '/experts' },
      ],
    };
  }

  // 2. Personalized study schedule request
  if (/(schedule|timetable|plan my study|study routine|exam plan)/i.test(ql)) {
    return {
      text:
        'Here is a balanced evidence-informed daily study structure combining Pomodoro pacing, active recall, and eye care:\n\n' +
        '• **Morning Daylight & Hydration (15m):** 1 glass water + natural daylight before heavy screens.\n' +
        '• **Deep Block 1 (55m):** Two 25-min Pomodoro sprints on your hardest ("Red") topic + 5-min stretch/20-20-20 eye rests.\n' +
        '• **Active Recall Check (15m):** Close notes and blurt 3–5 main ideas on blank paper.\n' +
        '• **Afternoon Spaced Review (30m):** Revisit Day 1 / Day 3 / Day 7 summary cards.\n' +
        '• **Evening Shutdown:** Log 1 note in My Experience & wind down 45m before 7–9h sleep.',
      suggestedLinks: [
        { label: 'Pomodoro Lesson', to: '/present/pomodoro-technique' },
        { label: 'Set Study Reminders', to: '/reminders' },
      ],
    };
  }

  // 3. Match an Indian cultural / scientific fact
  const matchedFact = facts.find(
    (f) =>
      ql.includes(f.questionHeading.toLowerCase().slice(0, 12)) ||
      f.questionHeading
        .toLowerCase()
        .split(/\s+/)
        .some((w) => w.length > 4 && ql.includes(w))
  );
  if (matchedFact) {
    return {
      text: `**${matchedFact.questionHeading}**\n\n• **Summary:** ${matchedFact.shortSummary}\n• **Traditional View:** ${matchedFact.traditionalBelief}\n• **Verified Evidence (${matchedFact.evidenceClassification}):** ${matchedFact.verifiedEvidence}`,
      suggestedLinks: [{ label: 'Open India Uncovered', to: '/india-uncovered' }],
    };
  }

  // 4. Match an Expert
  const matchedExpert = experts.find((e) =>
    e.name
      .toLowerCase()
      .split(/\s+/)
      .some((w) => w.length > 2 && ql.includes(w))
  );
  if (matchedExpert) {
    return {
      text: `**${matchedExpert.name}** — *${matchedExpert.areaOfExpertise}*\n\nKey advice: ${matchedExpert.lesson.importantAdvice}\n\n• ${matchedExpert.importantTips.slice(0, 2).join('\n• ')}`,
      suggestedLinks: [{ label: 'Read Full Expert Lesson', to: '/experts' }],
    };
  }

  // 5. Match a Health or Study topic
  const matchedTopic = topics.find((t) =>
    t.title
      .toLowerCase()
      .split(/\s+/)
      .some((w) => w.length > 4 && ql.includes(w))
  );
  if (matchedTopic) {
    return {
      text: `**${matchedTopic.title}**\n\n${matchedTopic.subtitle}\n\nThis interactive ${matchedTopic.slides.length}-slide lesson finishes with a reflection check-in and 4-option knowledge quiz so you understand both the theory and practical steps.`,
      suggestedLinks: [{ label: 'Launch Lesson', to: `/present/${matchedTopic.id}` }],
    };
  }

  return {
    text:
      'Hello! I am **Lifestyle Companion**. Ask me to:\n• Build a realistic daily study & wellness schedule\n• Recommend Health or Study Smart lessons\n• Explain any tradition or science fact in **India Uncovered**\n• Summarize takeaways from **Wisdom From Experts** (Dr. Pal, Huberman, Hansaji, Ali Abdaal, Barbara Oakley, Cal Newport, James Clear)\n\n*(Note: For personal health symptoms, always consult a licensed clinician.)*',
    suggestedLinks: [
      { label: 'Daily Wisdom', to: '/daily-wisdom' },
      { label: 'India Uncovered', to: '/india-uncovered' },
      { label: 'Study Smart', to: '/study' },
    ],
  };
}
