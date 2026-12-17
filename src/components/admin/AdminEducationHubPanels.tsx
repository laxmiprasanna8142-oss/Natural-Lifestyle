import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Compass,
  Lightbulb,
  PlaySquare,
  Plus,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';
import { REMINDER_TEMPLATES } from '../../data/seedExpertsAndFacts';
import { listLocalLearnersForAdmin } from '../../services/userService';
import type {
  DailyTip,
  ExpertProfile,
  ExpertVideo,
  IndianFact,
  IndianFactCategory,
  LearnerProfile,
  LearningDomain,
  TipDomain,
} from '../../types/health';

function extractYoutubeId(input: string): string {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    const vParam = url.searchParams.get('v');
    if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;
    const parts = url.pathname.split('/').filter(Boolean);
    const last = parts[parts.length - 1];
    if (last && /^[a-zA-Z0-9_-]{11}$/.test(last)) return last;
  } catch {
    // fallback
  }
  return trimmed;
}

export const AdminEducationHubPanels: React.FC = () => {
  const {
    topics,
    categories,
    videos,
    dailyTips,
    experts,
    indianFacts,
    learningState,
    upsertVideo,
    removeVideo,
    upsertDailyTip,
    removeDailyTip,
    upsertExpert,
    removeExpert,
    upsertIndianFact,
    removeIndianFact,
    upsertTopic,
  } = useHealthData();

  const [subTab, setSubTab] = useState<'videos' | 'tips' | 'experts' | 'facts' | 'analytics'>(
    'videos'
  );
  const [learners, setLearners] = useState<LearnerProfile[]>([]);

  // Video form
  const [vidTitle, setVidTitle] = useState('');
  const [vidYoutubeInput, setVidYoutubeInput] = useState('');
  const [vidCreator, setVidCreator] = useState('');
  const [vidCredentials, setVidCredentials] = useState('');
  const [vidDomain, setVidDomain] = useState<LearningDomain>('health');
  const [vidCategoryId, setVidCategoryId] = useState('sleep-health');
  const [vidRelatedTopicId, setVidRelatedTopicId] = useState('');
  const [vidDesc, setVidDesc] = useState('');
  const [vidRefNote, setVidRefNote] = useState('General educational guidance.');

  // Tip form (now supports health | study | lifestyle)
  const [tipDomain, setTipDomain] = useState<TipDomain>('health');
  const [tipCategoryTag, setTipCategoryTag] = useState('Hydration');
  const [tipTitle, setTipTitle] = useState('');
  const [tipSummary, setTipSummary] = useState('');
  const [tipWhy, setTipWhy] = useState('');
  const [tipHow, setTipHow] = useState('');
  const [tipBenefit, setTipBenefit] = useState('');
  const [tipTopicId, setTipTopicId] = useState('');

  // Expert profile quick-add form
  const [expName, setExpName] = useState('');
  const [expArea, setExpArea] = useState('');
  const [expCreds, setExpCreds] = useState('');
  const [expCat, setExpCat] = useState<'health' | 'study'>('health');
  const [expIntro, setExpIntro] = useState('');
  const [expTip, setExpTip] = useState('');
  const [expYoutubeInput, setExpYoutubeInput] = useState('');

  // Indian Fact form
  const [factCategory, setFactCategory] = useState<IndianFactCategory>('traditional_practices');
  const [factQuestion, setFactQuestion] = useState('');
  const [factSummary, setFactSummary] = useState('');
  const [factTradition, setFactTradition] = useState('');
  const [factEvidence, setFactEvidence] = useState('');
  const [factTakeaway, setFactTakeaway] = useState('');

  useEffect(() => {
    setLearners(listLocalLearnersForAdmin());
  }, [subTab]);

  const handleAddVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    const youtubeId = extractYoutubeId(vidYoutubeInput);
    if (!vidTitle.trim() || !youtubeId || !vidCreator.trim()) return;

    const newVid: ExpertVideo = {
      id: `vid-${Date.now()}`,
      title: vidTitle.trim(),
      youtubeId,
      creatorName: vidCreator.trim(),
      creatorCredentials: vidCredentials.trim() || undefined,
      domain: vidDomain,
      categoryId: vidCategoryId,
      description: vidDesc.trim(),
      relatedTopicId: vidRelatedTopicId || undefined,
      referenceNote: vidRefNote.trim(),
      addedAt: new Date().toISOString(),
    };
    await upsertVideo(newVid);
    setVidTitle('');
    setVidYoutubeInput('');
    setVidCreator('');
    setVidCredentials('');
    setVidDesc('');
  };

  const handleAddTip = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tipTitle.trim() || !tipSummary.trim()) return;

    const newTip: DailyTip = {
      id: `tip-${Date.now()}`,
      domain: tipDomain,
      categoryTag: tipCategoryTag.trim() || undefined,
      title: tipTitle.trim(),
      summary: tipSummary.trim(),
      whyItMatters: tipWhy.trim() || 'Supports steady everyday wellness and focus.',
      howToImplement: tipHow.trim() || 'Start with one small consistent step daily.',
      expectedBenefits: tipBenefit.trim() || undefined,
      relatedTopicId: tipTopicId || undefined,
    };
    await upsertDailyTip(newTip);
    setTipTitle('');
    setTipSummary('');
    setTipWhy('');
    setTipHow('');
    setTipBenefit('');
  };

  const handleAddExpert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expName.trim() || !expArea.trim()) return;
    const ytId = expYoutubeInput.trim() ? extractYoutubeId(expYoutubeInput) : '';
    const newExpert: ExpertProfile = {
      id: `exp-${Date.now()}`,
      name: expName.trim(),
      areaOfExpertise: expArea.trim(),
      category: expCat,
      credentials: expCreds.trim() || 'Educator & Specialist',
      photoUrl: ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : undefined,
      accentTone: expCat === 'study' ? 'sky' : 'emerald',
      shortIntro: expIntro.trim() || `Educational perspectives by ${expName.trim()}.`,
      importantTips: expTip.trim() ? [expTip.trim()] : ['Focus on sustainable daily fundamentals.'],
      keyTakeaways: ['Verify guidance carefully and apply gradually.'],
      videos: ytId
        ? [
            {
              title: `${expName.trim()} — Recommended Talk`,
              youtubeId: ytId,
              sourceUrl: `https://www.youtube.com/watch?v=${ytId}`,
            },
          ]
        : [],
      lesson: {
        introduction: expIntro.trim() || `Lesson overview from ${expName.trim()}.`,
        importantAdvice: expTip.trim() || 'Start small and stay consistent.',
        whyItWorks: 'Consistency reinforces healthy physiological and cognitive habits.',
        practicalImplementation: [expTip.trim() || 'Schedule one daily practice window.'],
        quiz: [
          {
            id: `exp-q-${Date.now()}`,
            question: `What core approach characterizes ${expName.trim()}’s guidance?`,
            options: [
              'Consistent evidence-informed daily practice',
              'Ignoring all rest and sleep',
              'Extreme unverified one-day cures',
              'Multitasking continuously',
            ],
            correctIndex: 0,
            explanation: 'Gradual, sustainable daily practice leads to durable improvement.',
          },
        ],
      },
    };
    await upsertExpert(newExpert);
    setExpName('');
    setExpArea('');
    setExpCreds('');
    setExpIntro('');
    setExpTip('');
    setExpYoutubeInput('');
  };

  const handleAddFact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!factQuestion.trim() || !factSummary.trim()) return;
    const newFact: IndianFact = {
      id: `ind-${Date.now()}`,
      category: factCategory,
      questionHeading: factQuestion.trim(),
      shortSummary: factSummary.trim(),
      detailedExplanation: factSummary.trim(),
      backgroundContext: 'Added via Natural Lifestyle Admin CMS.',
      traditionalBelief: factTradition.trim() || 'Passed across households through cultural practice.',
      verifiedEvidence:
        factEvidence.trim() || 'Review contemporary historical/scientific sources for nuances.',
      evidenceClassification: 'Cultural Tradition + Partial Evidence',
      takeaway: factTakeaway.trim() || factSummary.trim(),
      references: [],
      illustrationKey: 'lifestyle',
    };
    await upsertIndianFact(newFact);
    setFactQuestion('');
    setFactSummary('');
    setFactTradition('');
    setFactEvidence('');
    setFactTakeaway('');
  };

  const flaggedTopics = topics.filter((t) => t.flaggedForReview);

  return (
    <section className="rounded-3xl border border-emerald-200/80 bg-white p-6 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Learning Platform CMS — Experts, India Facts, Videos, Daily Wisdom & Analytics
          </h2>
          <p className="text-xs text-slate-500">
            Full dynamic content management across every pillar of Natural Lifestyle.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'videos', label: `Videos (${videos.length})`, icon: PlaySquare },
              { id: 'experts', label: `Experts (${experts.length})`, icon: UserCheck },
              { id: 'facts', label: `India Facts (${indianFacts.length})`, icon: Compass },
              { id: 'tips', label: `Daily Wisdom (${dailyTips.length})`, icon: Lightbulb },
              { id: 'analytics', label: 'Analytics & Review', icon: BarChart3 },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                subTab === id
                  ? 'bg-emerald-700 text-white'
                  : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: EXPERT VIDEOS CRUD */}
      {subTab === 'videos' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={(e) => void handleAddVideo(e)}
            className="lg:col-span-5 rounded-2xl border border-slate-200 bg-[#FAF9F5] p-4 space-y-3 h-fit"
          >
            <h3 className="text-sm font-bold text-slate-900">Add Expert YouTube Video</h3>
            <input
              type="text"
              required
              placeholder="Video Title"
              value={vidTitle}
              onChange={(e) => setVidTitle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              required
              placeholder="YouTube URL or 11-char Video ID"
              value={vidYoutubeInput}
              onChange={(e) => setVidYoutubeInput(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Creator / Doctor / Channel"
                value={vidCreator}
                onChange={(e) => setVidCreator(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Credentials (e.g. MD)"
                value={vidCredentials}
                onChange={(e) => setVidCredentials(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <select
                value={vidDomain}
                onChange={(e) => setVidDomain(e.target.value as LearningDomain)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              >
                <option value="health">Health & Wellness</option>
                <option value="study">Study Smart</option>
              </select>
              <select
                value={vidCategoryId}
                onChange={(e) => setVidCategoryId(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              >
                {categories
                  .filter((c) => c.domain === vidDomain)
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
              </select>
            </div>
            <select
              value={vidRelatedTopicId}
              onChange={(e) => setVidRelatedTopicId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            >
              <option value="">Optional linked lesson...</option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
            <textarea
              rows={2}
              placeholder="Summary description"
              value={vidDesc}
              onChange={(e) => setVidDesc(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Medical / educational attribution note"
              value={vidRefNote}
              onChange={(e) => setVidRefNote(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
            >
              <Plus className="h-3.5 w-3.5" /> Add Video to Library
            </button>
          </form>

          <div className="lg:col-span-7 space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {videos.map((v) => (
              <div
                key={v.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 p-3.5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800">
                      {v.domain}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{v.creatorName}</span>
                    <code className="text-[11px] text-slate-400">{v.youtubeId}</code>
                  </div>
                  <div className="mt-1 text-xs font-bold text-slate-800">{v.title}</div>
                  <div className="text-[11px] text-slate-500 line-clamp-1">{v.description}</div>
                </div>
                <button
                  type="button"
                  onClick={() => void removeVideo(v.id)}
                  className="shrink-0 rounded-xl p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  title="Delete Video"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: EXPERT PROFILES MANAGER */}
      {subTab === 'experts' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={(e) => void handleAddExpert(e)}
            className="lg:col-span-5 rounded-2xl border border-slate-200 bg-[#FAF9F5] p-4 space-y-3 h-fit"
          >
            <h3 className="text-sm font-bold text-slate-900">Add Expert Profile</h3>
            <input
              type="text"
              required
              placeholder="Expert Full Name"
              value={expName}
              onChange={(e) => setExpName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <div className="grid gap-2 sm:grid-cols-2">
              <select
                value={expCat}
                onChange={(e) => setExpCat(e.target.value as 'health' | 'study')}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              >
                <option value="health">Health Expert</option>
                <option value="study">Study Expert</option>
              </select>
              <input
                type="text"
                placeholder="Credentials (e.g. MD / Ph.D.)"
                value={expCreds}
                onChange={(e) => setExpCreds(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Area of Expertise"
              value={expArea}
              onChange={(e) => setExpArea(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Recommended YouTube URL or Video ID"
              value={expYoutubeInput}
              onChange={(e) => setExpYoutubeInput(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <textarea
              rows={2}
              placeholder="Short introduction"
              value={expIntro}
              onChange={(e) => setExpIntro(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Core actionable tip"
              value={expTip}
              onChange={(e) => setExpTip(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
            >
              <Plus className="h-3.5 w-3.5" /> Save Expert Profile
            </button>
          </form>

          <div className="lg:col-span-7 space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {experts.map((exp) => (
              <div
                key={exp.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 p-3.5"
              >
                <div>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800">
                    {exp.category}
                  </span>
                  <div className="mt-1 text-xs font-bold text-slate-900">
                    {exp.name} — {exp.credentials}
                  </div>
                  <div className="text-[11px] text-slate-500">{exp.areaOfExpertise}</div>
                </div>
                <button
                  type="button"
                  onClick={() => void removeExpert(exp.id)}
                  className="shrink-0 rounded-xl p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: INDIA UNCOVERED FACTS */}
      {subTab === 'facts' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={(e) => void handleAddFact(e)}
            className="lg:col-span-5 rounded-2xl border border-slate-200 bg-[#FAF9F5] p-4 space-y-3 h-fit"
          >
            <h3 className="text-sm font-bold text-slate-900">Add India Uncovered Fact</h3>
            <select
              value={factCategory}
              onChange={(e) => setFactCategory(e.target.value as IndianFactCategory)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
            >
              <option value="traditional_practices">Indian Traditional Practices</option>
              <option value="food_nutrition">Food & Nutrition Facts</option>
              <option value="everyday_lifestyle">Everyday Lifestyle Facts</option>
              <option value="history_knowledge">Indian History & Knowledge</option>
              <option value="scientific_facts">Scientific Facts</option>
            </select>
            <input
              type="text"
              required
              placeholder="Question Heading (Why...?)"
              value={factQuestion}
              onChange={(e) => setFactQuestion(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <textarea
              rows={2}
              required
              placeholder="Short clear summary"
              value={factSummary}
              onChange={(e) => setFactSummary(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Traditional belief"
              value={factTradition}
              onChange={(e) => setFactTradition(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Verified scientific / historical evidence"
              value={factEvidence}
              onChange={(e) => setFactEvidence(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Practical takeaway"
              value={factTakeaway}
              onChange={(e) => setFactTakeaway(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
            >
              <Plus className="h-3.5 w-3.5" /> Add Indian / Scientific Fact
            </button>
          </form>

          <div className="lg:col-span-7 space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {indianFacts.map((f) => (
              <div
                key={f.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 p-3.5"
              >
                <div>
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-800">
                    {f.evidenceClassification}
                  </span>
                  <div className="mt-1 text-xs font-bold text-slate-900">{f.questionHeading}</div>
                  <div className="text-[11px] text-slate-500 line-clamp-1">{f.shortSummary}</div>
                </div>
                <button
                  type="button"
                  onClick={() => void removeIndianFact(f.id)}
                  className="shrink-0 rounded-xl p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: DAILY WISDOM TIPS CRUD */}
      {subTab === 'tips' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={(e) => void handleAddTip(e)}
            className="lg:col-span-5 rounded-2xl border border-slate-200 bg-[#FAF9F5] p-4 space-y-3 h-fit"
          >
            <h3 className="text-sm font-bold text-slate-900">Create Daily Wisdom Tip</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              <select
                value={tipDomain}
                onChange={(e) => setTipDomain(e.target.value as TipDomain)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
              >
                <option value="health">Daily Health Tip</option>
                <option value="study">Daily Study Tip</option>
                <option value="lifestyle">Daily Lifestyle Tip</option>
              </select>
              <input
                type="text"
                placeholder="Tag (Hydration, Digital Detox)"
                value={tipCategoryTag}
                onChange={(e) => setTipCategoryTag(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Tip Headline"
              value={tipTitle}
              onChange={(e) => setTipTitle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <textarea
              rows={2}
              required
              placeholder="Short summary"
              value={tipSummary}
              onChange={(e) => setTipSummary(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Why it matters"
              value={tipWhy}
              onChange={(e) => setTipWhy(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="How to implement today"
              value={tipHow}
              onChange={(e) => setTipHow(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Expected benefit"
              value={tipBenefit}
              onChange={(e) => setTipBenefit(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
            <select
              value={tipTopicId}
              onChange={(e) => setTipTopicId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            >
              <option value="">Optional linked lesson...</option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
            >
              <Plus className="h-3.5 w-3.5" /> Save Daily Tip
            </button>
          </form>

          <div className="lg:col-span-7 space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {dailyTips.map((tip) => (
              <div
                key={tip.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 p-3.5"
              >
                <div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      tip.domain === 'study'
                        ? 'bg-emerald-100 text-emerald-900'
                        : tip.domain === 'lifestyle'
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-teal-100 text-teal-900'
                    }`}
                  >
                    {tip.domain} {tip.categoryTag ? `• ${tip.categoryTag}` : ''}
                  </span>
                  <div className="mt-1 text-xs font-bold text-slate-900">{tip.title}</div>
                  <p className="text-[11px] text-slate-600">{tip.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void removeDailyTip(tip.id)}
                  className="shrink-0 rounded-xl p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: PLATFORM ANALYTICS, LEARNERS & REMINDER TEMPLATES */}
      {subTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-5">
            <div className="rounded-2xl bg-[#FAF9F5] p-4 border border-slate-200">
              <div className="text-[11px] font-bold uppercase text-slate-500">Health Modules</div>
              <div className="mt-1 text-2xl font-extrabold text-teal-800">
                {topics.filter((t) => (t.domain || 'health') === 'health').length}
              </div>
            </div>
            <div className="rounded-2xl bg-[#FAF9F5] p-4 border border-slate-200">
              <div className="text-[11px] font-bold uppercase text-slate-500">Study Modules</div>
              <div className="mt-1 text-2xl font-extrabold text-emerald-800">
                {topics.filter((t) => t.domain === 'study').length}
              </div>
            </div>
            <div className="rounded-2xl bg-[#FAF9F5] p-4 border border-slate-200">
              <div className="text-[11px] font-bold uppercase text-slate-500">Expert Profiles</div>
              <div className="mt-1 text-2xl font-extrabold text-slate-900">{experts.length}</div>
            </div>
            <div className="rounded-2xl bg-[#FAF9F5] p-4 border border-slate-200">
              <div className="text-[11px] font-bold uppercase text-slate-500">India Facts</div>
              <div className="mt-1 text-2xl font-extrabold text-amber-800">
                {indianFacts.length}
              </div>
            </div>
            <div className="rounded-2xl bg-[#FAF9F5] p-4 border border-slate-200">
              <div className="text-[11px] font-bold uppercase text-slate-500">Quizzes Completed</div>
              <div className="mt-1 text-2xl font-extrabold text-slate-900">
                {Object.keys(learningState.quizAttempts || {}).length}
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Flagged Topics for Review */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                <AlertTriangle className="h-4 w-4 text-amber-700" />
                Topics Flagged for Editorial / Medical Review ({flaggedTopics.length})
              </div>
              {flaggedTopics.length === 0 ? (
                <p className="text-xs text-slate-600">
                  All modules cleared. Built-in Reminder Templates active: {REMINDER_TEMPLATES.length}.
                </p>
              ) : (
                <div className="space-y-2">
                  {flaggedTopics.map((ft) => (
                    <div
                      key={ft.id}
                      className="flex items-center justify-between rounded-xl bg-white p-3 border border-amber-200 text-xs"
                    >
                      <div>
                        <div className="font-bold text-slate-900">{ft.title}</div>
                        {ft.reviewNotes && (
                          <div className="text-slate-600">{ft.reviewNotes}</div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          void upsertTopic({ ...ft, flaggedForReview: false, reviewNotes: '' })
                        }
                        className="rounded-lg bg-emerald-700 px-2.5 py-1 text-[11px] font-bold text-white"
                      >
                        Clear Flag
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Registered Learner Directory */}
            <div className="rounded-2xl border border-slate-200 bg-[#FAF9F5] p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <Users className="h-4 w-4 text-emerald-700" />
                Registered Learner Profiles ({learners.length})
              </div>
              {learners.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No registered local learner accounts yet. Learners registering at /register appear here.
                </p>
              ) : (
                <div className="space-y-2">
                  {learners.map((u) => (
                    <div
                      key={u.uid}
                      className="flex items-center justify-between rounded-xl bg-white p-2.5 border border-slate-200 text-xs"
                    >
                      <div>
                        <div className="font-bold text-slate-900">{u.displayName}</div>
                        <div className="text-[11px] text-slate-500">{u.email}</div>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                        {u.role}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
