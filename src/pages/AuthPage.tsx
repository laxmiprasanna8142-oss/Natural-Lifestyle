import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  KeyRound,
  LogOut,
  ShieldCheck,
  UserCircle,
  UserPlus,
} from 'lucide-react';
import { SiteNavbar } from '../components/layout/SiteNavbar';
import { useHealthData } from '../context/HealthDataContext';

interface AuthPageProps {
  initialMode?: 'login' | 'register' | 'account';
}

export const AuthPage: React.FC<AuthPageProps> = ({ initialMode = 'login' }) => {
  const navigate = useNavigate();
  const {
    learnerProfile,
    learningState,
    backendMode,
    loginLearner,
    registerLearner,
    logoutLearner,
    resetPasswordLearner,
    updateLearner,
  } = useHealthData();

  const [mode, setMode] = useState<'login' | 'register' | 'reset'>(
    initialMode === 'register' ? 'register' : 'login'
  );
  const [displayName, setDisplayName] = useState(learnerProfile?.displayName || '');
  const [email, setEmail] = useState(learnerProfile?.email || '');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await loginLearner({ email, password });
        navigate('/');
      } else if (mode === 'register') {
        await registerLearner({ email, password, displayName });
        navigate('/');
      } else {
        const msg = await resetPasswordLearner(email);
        setNotice(msg);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete request.');
    } finally {
      setSubmitting(false);
    }
  };

  if (learnerProfile) {
    return (
      <div className="min-h-screen app-canvas text-slate-900 dark:text-slate-100">
        <SiteNavbar />
        <main className="mx-auto max-w-3xl px-4 py-10 space-y-6">
          <section className="mac-glass rounded-3xl p-6 sm:p-8 shadow-mac space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
                  <UserCircle className="h-7 w-7" />
                </div>
                <div>
                  <h1 className="font-display text-xl font-bold text-slate-900">
                    {learnerProfile.displayName}
                  </h1>
                  <p className="text-xs text-slate-500">{learnerProfile.email}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => void logoutLearner().then(() => navigate('/'))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-[#FAF9F5] p-4 border border-slate-200">
                <div className="text-xs font-semibold text-slate-500">Completed Topics</div>
                <div className="mt-1 text-2xl font-extrabold text-emerald-800">
                  {learningState.completedTopicIds.length}
                </div>
              </div>
              <div className="rounded-2xl bg-[#FAF9F5] p-4 border border-slate-200">
                <div className="text-xs font-semibold text-slate-500">Saved Reflections</div>
                <div className="mt-1 text-2xl font-extrabold text-emerald-800">
                  {Object.keys(learningState.reflections).length}
                </div>
              </div>
              <div className="rounded-2xl bg-[#FAF9F5] p-4 border border-slate-200">
                <div className="text-xs font-semibold text-slate-500">Journal Entries</div>
                <div className="mt-1 text-2xl font-extrabold text-emerald-800">
                  {learningState.journalEntries.length}
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void updateLearner({ displayName }).then(() =>
                  setNotice('Profile display name updated.')
                );
              }}
              className="flex flex-wrap items-end gap-3 pt-2"
            >
              <div className="flex-1 min-w-[200px]">
                <label className="block text-xs font-bold text-slate-700">
                  Preferred Display Name
                </label>
                <input
                  type="text"
                  value={displayName || learnerProfile.displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-[#FAF9F5] px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-800"
              >
                Save Name
              </button>
            </form>

            {notice && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" /> {notice}
              </div>
            )}

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 text-emerald-700" />
              <span>
                Your habits, reflections, and private journal entries are strictly isolated to your account ({backendMode} store).
              </span>
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen app-canvas text-slate-900 dark:text-slate-100">
      <SiteNavbar />
      <main className="mx-auto max-w-md px-4 py-12">
        <div className="mac-glass rounded-3xl p-6 sm:p-8 shadow-mac">
          <div className="flex gap-2 rounded-2xl bg-[#FAF9F5] p-1 border border-slate-200">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`flex-1 rounded-xl py-2 text-xs font-bold transition ${
                mode === 'login' ? 'bg-emerald-700 text-white' : 'text-slate-600'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
              }}
              className={`flex-1 rounded-xl py-2 text-xs font-bold transition ${
                mode === 'register' ? 'bg-emerald-700 text-white' : 'text-slate-600'
              }`}
            >
              Create Account
            </button>
          </div>

          <h1 className="mt-5 font-display text-xl font-bold text-slate-900">
            {mode === 'login'
              ? 'Welcome Back to Natural Lifestyle'
              : mode === 'register'
              ? 'Create Your Personal Learning Space'
              : 'Reset Learner Password'}
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Save reflections, private journal entries, daily habits, and study streaks under your own profile.
          </p>

          <form onSubmit={(e) => void handleSubmit(e)} className="mt-5 space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-bold text-slate-700">Full Name</label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-[#FAF9F5] px-3 py-2 text-sm"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-[#FAF9F5] px-3 py-2 text-sm"
              />
            </div>

            {mode !== 'reset' && (
              <div>
                <label className="block text-xs font-bold text-slate-700">Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-[#FAF9F5] px-3 py-2 text-sm"
                />
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                {error}
              </div>
            )}
            {notice && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
                {notice}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50"
            >
              {mode === 'register' ? (
                <>
                  <UserPlus className="h-4 w-4" /> Create Account
                </>
              ) : mode === 'reset' ? (
                <>
                  <KeyRound className="h-4 w-4" /> Send Reset Request
                </>
              ) : (
                'Sign In to Dashboard'
              )}
            </button>
          </form>

          <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
            {mode !== 'reset' ? (
              <button
                type="button"
                onClick={() => setMode('reset')}
                className="font-semibold text-emerald-800 hover:underline"
              >
                Forgot password?
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMode('login')}
                className="font-semibold text-emerald-800 hover:underline"
              >
                Back to Sign In
              </button>
            )}
            <Link to="/admin/login" className="hover:underline">
              Admin Portal
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};
