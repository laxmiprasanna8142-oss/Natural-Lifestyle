import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Bell,
  Bot,
  CheckCircle2,
  Send,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';
import { askLifestyleCompanion } from '../../services/companionService';

interface ChatTurn {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  links?: Array<{ label: string; to: string }>;
}

const QUICK_PROMPTS = [
  'Create a balanced daily study schedule',
  'Why is turmeric paired with black pepper?',
  'Explain Dr. Huberman’s morning sunlight advice',
  'How do I build habits without burnout?',
];

export const LifestyleCompanion: React.FC = () => {
  const {
    publishedTopics,
    indianFacts,
    experts,
    activeReminderAlerts,
    dismissReminderAlert,
    completeReminder,
    snoozeReminder,
  } = useHealthData();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hello! I am Lifestyle Companion. Ask me about health habits, study schedules, quiz concepts, or India Uncovered facts.',
      links: [
        { label: 'Daily Wisdom', to: '/daily-wisdom' },
        { label: 'India Uncovered', to: '/india-uncovered' },
      ],
    },
  ]);

  const sendQuery = async (promptText?: string) => {
    const q = (promptText ?? input).trim();
    if (!q || loading) return;
    if (!promptText) setInput('');

    const userTurn: ChatTurn = { id: `u-${Date.now()}`, role: 'user', text: q };
    setMessages((prev) => [...prev, userTurn]);
    setLoading(true);
    try {
      const reply = await askLifestyleCompanion({
        query: q,
        topics: publishedTopics,
        facts: indianFacts,
        experts,
      });
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: reply.text,
          links: reply.suggestedLinks,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Live Reminder Toast Stack */}
      {activeReminderAlerts.length > 0 && (
        <div className="fixed top-20 right-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2">
          {activeReminderAlerts.map((alert) => (
            <div
              key={alert.id}
              className="mac-glass rounded-2xl border border-amber-300/70 dark:border-amber-500/40 p-3.5 shadow-mac"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
                  <Bell className="h-4 w-4 shrink-0 animate-bounce" />
                  <span>Reminder Due</span>
                </div>
                <button
                  type="button"
                  onClick={() => dismissReminderAlert(alert.id)}
                  aria-label="Dismiss reminder alert"
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                {alert.title}
              </div>
              {alert.description && (
                <div className="text-xs text-slate-600 dark:text-slate-300">
                  {alert.description}
                </div>
              )}
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void completeReminder(alert.id)}
                  className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-3 w-3" /> Complete
                </button>
                <button
                  type="button"
                  onClick={() => void snoozeReminder(alert.id, 15)}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
                >
                  Snooze 15m
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Floating Companion Button & Drawer */}
      <div className={`fixed bottom-3 right-3 sm:bottom-5 sm:right-5 ${open ? 'z-50' : 'z-30'}`}>
        {!open ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open Lifestyle Companion"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-3 sm:px-4 py-2.5 sm:py-3 text-xs font-bold text-white shadow-mac hover:brightness-110 transition"
          >
            <Bot className="h-4 w-4" />
            <span className="hidden sm:inline">Lifestyle Companion</span>
            <Sparkles className="h-3.5 w-3.5 text-emerald-100" />
          </button>
        ) : (
          <div className="mac-glass flex h-[480px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-emerald-200/80 dark:border-slate-700 shadow-tv">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800 bg-gradient-to-r from-emerald-700 to-teal-700 px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <Bot className="h-5 w-5" />
                <div>
                  <div className="text-xs font-bold">Lifestyle Companion</div>
                  <div className="text-[10px] text-emerald-100">
                    Study, Wellness & Culture Guide
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Lifestyle Companion"
                className="rounded-lg p-1 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Medical boundary strip */}
            <div className="flex items-center gap-1.5 border-b border-amber-200/50 dark:border-amber-900/40 bg-amber-50/70 dark:bg-amber-950/30 px-3 py-1.5 text-[10px] text-amber-900 dark:text-amber-200">
              <ShieldAlert className="h-3 w-3 shrink-0" />
              <span>Educational guide only — seek clinicians for medical advice.</span>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-emerald-700 text-white'
                        : 'bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-100 border border-slate-200/70 dark:border-slate-700'
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.links && m.links.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {m.links.map((lk) => (
                        <Link
                          key={lk.to + lk.label}
                          to={lk.to}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-900/70 px-2.5 py-1 text-[10px] font-bold text-emerald-900 dark:text-emerald-200 hover:brightness-95"
                        >
                          {lk.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {loading && (
                <div className="text-[11px] italic text-slate-500 dark:text-slate-400">
                  Thinking cleanly...
                </div>
              )}
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-slate-200/60 dark:border-slate-800 px-3 py-2">
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp}
                  type="button"
                  onClick={() => void sendQuery(qp)}
                  className="shrink-0 rounded-full border border-emerald-200 dark:border-emerald-800 bg-white/80 dark:bg-slate-900/80 px-2.5 py-1 text-[10px] font-semibold text-emerald-900 dark:text-emerald-200 hover:bg-emerald-50 dark:hover:bg-emerald-950"
                >
                  {qp}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendQuery();
              }}
              className="flex items-center gap-2 border-t border-slate-200/70 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about sleep, study, or Indian facts..."
                className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-800 dark:text-slate-100 focus:border-emerald-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="rounded-xl bg-emerald-700 p-2 text-white hover:bg-emerald-800 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
};
