import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../components/brand/BrandLogo';
import { useHealthData } from '../context/HealthDataContext';
import { isFirebaseConfigured } from '../lib/firebase';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { adminUser, authLoading, loginAdmin } = useHealthData();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!authLoading && adminUser) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await loginAdmin(email, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError((err as Error).message || 'Authentication failed. Check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail(
      (import.meta.env.VITE_DEMO_ADMIN_EMAIL as string | undefined) ||
        'admin@naturallifestyle.health'
    );
    setPassword(
      (import.meta.env.VITE_DEMO_ADMIN_PASSCODE as string | undefined) || 'NaturalCare2026!'
    );
  };

  return (
    <div className="min-h-screen healthcare-mesh flex flex-col justify-between px-4 py-8 sm:px-6">
      <div className="mx-auto w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-medical-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Natural Lifestyle
        </Link>
      </div>

      <div className="mx-auto my-8 w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 shadow-soft">
        <div className="flex flex-col items-center text-center">
          <BrandLogo size="md" subtitle="Administrator Portal" />
          <h1 className="mt-6 font-display text-2xl font-bold text-slate-900">
            Secure Editorial Sign-In
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Manage health presentations, review medical accuracy, and control TV signage.
          </p>
        </div>

        {!isFirebaseConfigured && (
          <div className="mt-5 rounded-2xl border border-medical-200 bg-medical-50/70 p-3.5 text-xs text-slate-700">
            <div className="flex items-center justify-between gap-2 font-semibold text-medical-800">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" /> Local Preview Mode Active
              </span>
              <button
                type="button"
                onClick={fillDemoCredentials}
                className="rounded-lg bg-medical-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-medical-700"
              >
                Use Demo Login
              </button>
            </div>
            <p className="mt-1 text-slate-600">
              Firebase environment variables are not set yet. Use demo admin credentials to explore
              full CMS persistence locally.
            </p>
          </div>
        )}

        <form onSubmit={(e) => void handleSubmit(e)} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Administrator Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@naturallifestyle.health"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-sm text-slate-900 focus:border-medical-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medical-500/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Password / Passcode
            </label>
            <div className="relative mt-1.5">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter administrator password"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 pr-10 text-sm text-slate-900 focus:border-medical-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medical-500/20"
              />
              <KeyRound className="absolute right-3 top-3 h-4 w-4 text-slate-400" />
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-medical-600 to-tealcare-600 px-5 py-3 text-sm font-semibold text-white shadow-card transition hover:brightness-105 disabled:opacity-60"
          >
            <Lock className="h-4 w-4" />
            {submitting ? 'Signing In…' : 'Sign In to Dashboard'}
          </button>
        </form>
      </div>

      <div className="text-center text-xs text-slate-500">
        Natural Lifestyle Clinical Content Management • Protected Access
      </div>
    </div>
  );
};
