import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  Compass,
  Film,
  FlaskConical,
  Heart,
  Landmark,
  Leaf,
  Play,
  Search,
  Share2,
  Sparkles,
  Sun,
} from 'lucide-react';
import { IndianStoryPlayer } from '../components/india/IndianStoryPlayer';
import { MotivationalSlideshow } from '../components/india/MotivationalSlideshow';
import { SiteNavbar } from '../components/layout/SiteNavbar';
import { useHealthData } from '../context/HealthDataContext';
import { getFactOfTheDay } from '../data/seedExpertsAndFacts';
import { getStoryScenesForFact, getVideosForIndianFact } from '../data/indianStoriesData';
import type { IndianFact, IndianFactCategory } from '../types/health';

const CATEGORY_META: Array<{
  id: IndianFactCategory | 'all' | 'favorites';
  label: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'all', label: 'All Discoveries', icon: Compass },
  { id: 'traditional_practices', label: 'Indian Traditional Practices', icon: Sparkles },
  { id: 'food_nutrition', label: 'Food & Nutrition Facts', icon: Leaf },
  { id: 'everyday_lifestyle', label: 'Everyday Lifestyle Facts', icon: Sun },
  { id: 'history_knowledge', label: 'Indian History & Knowledge', icon: Landmark },
  { id: 'scientific_facts', label: 'Scientific Facts', icon: FlaskConical },
  { id: 'favorites', label: 'Saved Favorites', icon: Heart },
];

export const IndiaUncoveredPage: React.FC = () => {
  const { indianFacts, learningState, toggleFavoriteFact } = useHealthData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<
    IndianFactCategory | 'all' | 'favorites'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [shareNotice, setShareNotice] = useState<string | null>(null);
  const playerRef = useRef<HTMLDivElement | null>(null);

  const factOfDay = useMemo(() => getFactOfTheDay(indianFacts), [indianFacts]);
  const requestedFactId = searchParams.get('fact');
  const [selectedFactId, setSelectedFactId] = useState<string | null>(
    requestedFactId || (factOfDay?.featuredVideoUrl ? factOfDay.id : 'ind-diya')
  );

  useEffect(() => {
    if (requestedFactId && indianFacts.some((f) => f.id === requestedFactId)) {
      setSelectedFactId(requestedFactId);
    }
  }, [requestedFactId, indianFacts]);

  const activeFact: IndianFact | undefined = useMemo(() => {
    if (selectedFactId) {
      return indianFacts.find((f) => f.id === selectedFactId) ?? factOfDay ?? indianFacts[0];
    }
    return factOfDay?.featuredVideoUrl
      ? factOfDay
      : indianFacts.find((f) => Boolean(f.featuredVideoUrl)) ?? factOfDay ?? indianFacts[0];
  }, [indianFacts, selectedFactId, factOfDay]);

  const filteredFacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return indianFacts.filter((f) => {
      if (activeCategory === 'favorites') {
        if (!learningState.favoriteFactIds.includes(f.id)) return false;
      } else if (activeCategory !== 'all' && f.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        f.questionHeading.toLowerCase().includes(q) ||
        f.shortSummary.toLowerCase().includes(q) ||
        f.verifiedEvidence.toLowerCase().includes(q)
      );
    });
  }, [indianFacts, activeCategory, learningState.favoriteFactIds, searchQuery]);

  const handleSelectStory = (fact: IndianFact) => {
    setSelectedFactId(fact.id);
    setSearchParams({ fact: fact.id }, { replace: true });
    playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleShareFact = async (fact: IndianFact) => {
    const text = `${fact.questionHeading}\n\n${fact.shortSummary}\n\nEvidence Classification: ${fact.evidenceClassification}\n— Natural Lifestyle: India Uncovered`;
    try {
      if (navigator.share) {
        await navigator.share({ title: fact.questionHeading, text });
        setShareNotice('Shared successfully!');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        setShareNotice('Fact summary copied to clipboard!');
      }
    } catch {
      setShareNotice('Ready to share.');
    }
    setTimeout(() => setShareNotice(null), 2800);
  };

  return (
    <div className="min-h-screen app-canvas text-slate-900 dark:text-slate-100">
      <SiteNavbar />

      <main className="mx-auto max-w-7xl overflow-x-hidden px-3 py-6 pb-20 sm:px-6 sm:py-8 lg:px-8">
        {/* Two-Column Responsive Layout: Left = Motivational Slideshow (Top on Mobile), Right = Story Theater & Discovery */}
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 items-start">
          {/* LEFT COLUMN (Motivational Carousel + Themes) */}
          <div className="min-w-0 w-full lg:col-span-4">
            <MotivationalSlideshow />
          </div>

          {/* RIGHT COLUMN (Heading, Active Animated Story Player, Filters, Interactive Cards) */}
          <div className="min-w-0 w-full lg:col-span-8 space-y-6 sm:space-y-7">
            {/* Heading & Fact of the Day Quick Strip */}
            <header className="mac-glass rounded-3xl p-6 shadow-mac space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 dark:bg-amber-950/70 px-3 py-1 text-xs font-bold text-amber-900 dark:text-amber-200">
                    <Compass className="h-3.5 w-3.5" />
                    India Uncovered — Animated Documentary Stories
                  </span>
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                    India Uncovered – The Science & Stories Behind Our Traditions
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Watch illustrated multi-scene animated stories explaining everyday Indian practices, nutrition, ancient history, and neuroscience—transparently separating cultural beliefs from verified research.
                  </p>
                </div>

                {shareNotice && (
                  <div className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white">
                    {shareNotice}
                  </div>
                )}
              </div>

              {factOfDay && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300/60 dark:border-amber-700/50 bg-amber-50/75 dark:bg-amber-950/30 p-3.5">
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 dark:text-amber-200">
                        ☀ Featured Fact of the Day
                      </span>
                      {factOfDay.featuredVideoUrl && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-200/80 dark:bg-amber-900 px-2 py-0.5 text-[10px] font-bold text-amber-950 dark:text-amber-100">
                          <Film className="h-3 w-3" /> HD Film
                        </span>
                      )}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                      {factOfDay.questionHeading}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectStory(factOfDay)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" /> Watch Story
                  </button>
                </div>
              )}
            </header>

            {/* Active Multi-Scene Animated Story Player & Watch-and-Explore */}
            {activeFact && (
              <div ref={playerRef}>
                <IndianStoryPlayer
                  fact={activeFact}
                  isFavorite={learningState.favoriteFactIds.includes(activeFact.id)}
                  onToggleFavorite={() => void toggleFavoriteFact(activeFact.id)}
                  onShare={() => void handleShareFact(activeFact)}
                />
              </div>
            )}

            {/* Category Filters & Search */}
            <section className="mac-glass rounded-3xl p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Browse All {filteredFacts.length} Cultural & Scientific Stories
                </h2>
                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search traditions, foods, science..."
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-9 pr-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {CATEGORY_META.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveCategory(id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                      activeCategory === id
                        ? 'bg-emerald-700 text-white shadow-sm'
                        : 'bg-white/80 dark:bg-slate-900/75 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Story Cards Grid */}
            {filteredFacts.length === 0 ? (
              <div className="mac-glass rounded-3xl p-10 text-center text-sm text-slate-500">
                No discoveries match this filter yet.
              </div>
            ) : (
              <section className="grid gap-5 sm:grid-cols-2">
                {filteredFacts.map((fact) => {
                  const isFav = learningState.favoriteFactIds.includes(fact.id);
                  const isSelected = activeFact?.id === fact.id;
                  const meta = CATEGORY_META.find((c) => c.id === fact.category);
                  const sceneCount = getStoryScenesForFact(fact).length;
                  const videoCount = getVideosForIndianFact(fact).length;

                  return (
                    <article
                      key={fact.id}
                      className={`mac-glass mac-card flex flex-col justify-between rounded-3xl p-5 shadow-sm border transition ${
                        isSelected
                          ? 'border-emerald-500 ring-2 ring-emerald-500/20'
                          : 'border-slate-200/70 dark:border-slate-800'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap gap-1.5">
                            <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 text-[10px] font-bold text-emerald-900 dark:text-emerald-200">
                              {meta?.label || fact.category}
                            </span>
                            {fact.featuredVideoUrl ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-slate-950">
                                <Film className="h-3 w-3" /> HD Film
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                                <Film className="h-3 w-3 text-emerald-600" /> {sceneCount} scenes
                              </span>
                            )}
                            {videoCount > 0 && (
                              <span className="rounded-full bg-sky-100 dark:bg-sky-950 px-2 py-0.5 text-[10px] font-bold text-sky-800 dark:text-sky-200">
                                {videoCount} video
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => void toggleFavoriteFact(fact.id)}
                            aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'}
                            className={`rounded-lg p-1.5 transition ${
                              isFav
                                ? 'bg-rose-500 text-white'
                                : 'text-slate-400 hover:text-rose-500'
                            }`}
                          >
                            <Bookmark className="h-3.5 w-3.5 fill-current" />
                          </button>
                        </div>

                        <span className="inline-block rounded-full bg-amber-100/80 dark:bg-amber-950/60 px-2.5 py-0.5 text-[10px] font-bold text-amber-900 dark:text-amber-200">
                          {fact.evidenceClassification}
                        </span>

                        <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                          {fact.questionHeading}
                        </h3>

                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {fact.shortSummary}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center gap-2 border-t border-slate-200/70 dark:border-slate-800 pt-3">
                        <button
                          type="button"
                          onClick={() => handleSelectStory(fact)}
                          className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                            isSelected
                              ? 'bg-slate-900 dark:bg-emerald-600 text-white'
                              : 'bg-emerald-700 text-white hover:bg-emerald-800'
                          }`}
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                          {isSelected ? 'Currently Playing Above' : 'Discover the Reason'}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleShareFact(fact)}
                          aria-label="Share fact"
                          className="rounded-xl border border-slate-200 dark:border-slate-700 p-2 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800"
                        >
                          <Share2 className="h-4 w-4" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
