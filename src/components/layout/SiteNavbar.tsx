import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  Compass,
  Film,
  HeartHandshake,
  Laptop,
  LayoutDashboard,
  Lightbulb,
  Menu,
  Moon,
  NotebookPen,
  PlaySquare,
  Settings,
  Sparkles,
  Sun,
  Tv,
  UserCheck,
  UserCircle,
  X,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';
import type { ThemePreference } from '../../types/health';
import { BrandLogo } from '../brand/BrandLogo';

export const SiteNavbar: React.FC = () => {
  const { pathname } = useLocation();
  const {
    learnerProfile,
    adminUser,
    reducedMotion,
    toggleReducedMotion,
    themePreference,
    setThemePreference,
    activeReminderAlerts,
    learningState,
  } = useHealthData();
  const [mobileOpen, setMobileOpen] = useState(false);

  const pendingRemindersCount = learningState.reminders.filter(
    (r) => r.enabled && r.status !== 'completed'
  ).length;

  const navLinks = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/health', label: 'Health & Wellness', icon: HeartHandshake },
    { to: '/study', label: 'Study Smart', icon: BookOpen },
    { to: '/experts', label: 'Learn From Experts', icon: PlaySquare },
    { to: '/india-uncovered', label: 'India Uncovered', icon: Compass },
    { to: '/daily-wisdom', label: 'Daily Wisdom', icon: Lightbulb },
    { to: '/reminders', label: 'My Reminders', icon: Bell, badge: pendingRemindersCount },
    { to: '/journal', label: 'My Experience', icon: NotebookPen },
    { to: '/animations', label: 'Animations', icon: Film },
  ];

  const isActive = (to: string) =>
    to === '/' ? pathname === '/' : pathname.startsWith(to);

  const cycleTheme = () => {
    const order: ThemePreference[] = ['light', 'dark', 'system'];
    const idx = order.indexOf(themePreference);
    setThemePreference(order[(idx + 1) % order.length]);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 dark:border-slate-800/80 mac-glass transition-colors">
      {/* Top Row: Brand, Theme, TV Mode, Account, Admin */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 min-w-0 shrink">
          <Link to="/" className="min-w-0 shrink">
            <BrandLogo size="sm" />
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {/* Theme Switcher: Light / Dark / System */}
          <div
            className="hidden sm:inline-flex items-center rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 p-0.5"
            role="group"
            aria-label="Theme preference"
          >
            {(
              [
                { value: 'light', icon: Sun, title: 'Light Mode' },
                { value: 'dark', icon: Moon, title: 'Dark Mode' },
                { value: 'system', icon: Laptop, title: 'System Theme' },
              ] as const
            ).map(({ value, icon: Icon, title }) => (
              <button
                key={value}
                type="button"
                onClick={() => setThemePreference(value)}
                title={title}
                aria-label={title}
                className={`rounded-lg p-1.5 text-xs transition ${
                  themePreference === value
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={cycleTheme}
            title={`Theme: ${themePreference}`}
            className="sm:hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 p-2 text-slate-700 dark:text-slate-200"
          >
            {themePreference === 'dark' ? (
              <Moon className="h-4 w-4" />
            ) : themePreference === 'light' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Laptop className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleReducedMotion}
            title={reducedMotion ? 'Gentle Motion Off (Click to enable)' : 'Reduce Motion'}
            className={`hidden md:inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition ${
              reducedMotion
                ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200'
                : 'border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            <span>{reducedMotion ? 'Calm Static' : 'Motion On'}</span>
          </button>

          <Link
            to="/display"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-white/80 dark:bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-emerald-900 dark:text-emerald-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 transition"
          >
            <Tv className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>TV Mode</span>
          </Link>

          <Link
            to={learnerProfile ? '/account' : '/login'}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-400 transition"
          >
            {learnerProfile ? (
              <>
                <UserCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="max-w-[70px] sm:max-w-[90px] truncate">{learnerProfile.displayName}</span>
              </>
            ) : (
              <>
                <UserCircle className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                <span>Sign In</span>
              </>
            )}
          </Link>

          <Link
            to={adminUser ? '/admin' : '/admin/login'}
            title="Admin Content Studio"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-emerald-600 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-emerald-500 transition"
          >
            <Settings className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Admin</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex lg:hidden items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 p-2 text-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Desktop Second-Tier Mac Pill Ribbon: Complete Discoverability Without Crowding */}
      <nav
        className="hidden lg:block border-t border-slate-200/60 dark:border-slate-800/70 bg-white/40 dark:bg-slate-950/30"
        aria-label="Platform sections"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-6 py-1.5">
          {navLinks.map(({ to, label, icon: Icon, badge }) => (
            <Link
              key={to}
              to={to}
              className={`relative shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                isActive(to)
                  ? 'bg-emerald-700 dark:bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-800/80 hover:text-emerald-800 dark:hover:text-emerald-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
              {badge !== undefined && badge > 0 && (
                <span
                  className={`ml-0.5 rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                    activeReminderAlerts.length > 0
                      ? 'bg-amber-400 text-slate-950'
                      : isActive(to)
                      ? 'bg-white/20 text-white'
                      : 'bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200'
                  }`}
                >
                  {badge}
                </span>
              )}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile & Tablet Slide Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 px-4 py-3 lg:hidden">
          <div className="grid gap-1 sm:grid-cols-2">
            {navLinks.map(({ to, label, icon: Icon, badge }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold ${
                  isActive(to)
                    ? 'bg-emerald-700 text-white'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </span>
                {badge !== undefined && badge > 0 && (
                  <span className="rounded-full bg-emerald-100 dark:bg-emerald-900 px-2 py-0.5 text-[11px] text-emerald-900 dark:text-emerald-100">
                    {badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-slate-200/60 dark:border-slate-800 pt-3">
            <Link
              to="/display"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center rounded-xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-emerald-900 dark:text-emerald-200"
            >
              TV Mode
            </Link>
            <button
              type="button"
              onClick={toggleReducedMotion}
              className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              {reducedMotion ? 'Calm Static' : 'Motion On'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
