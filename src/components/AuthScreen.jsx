import { useState } from 'react';
import { Briefcase, Building2, Sparkles, User, Zap } from 'lucide-react';
import { COMPANY } from '../data/mockData';

export default function AuthScreen({ onLogin }) {
  const [selectedRole, setSelectedRole] = useState('candidate');
  const [candidateName, setCandidateName] = useState('Alex Rivera');

  const handleGoogleSignIn = () => {
    if (selectedRole === 'candidate') {
      onLogin({
        role: 'candidate',
        name: candidateName.trim() || 'Alex Rivera',
        email: 'alex.rivera@gmail.com',
      });
    } else {
      onLogin({
        role: 'hr',
        name: COMPANY.hr.name,
        email: COMPANY.hr.email,
        companyId: COMPANY.id,
        title: COMPANY.hr.role,
      });
    }
  };

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
      {/* Left: Crisp, minimal hero */}
      <div className="space-y-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
          <Sparkles size={13} />
          AI Pre-Screening
        </span>

        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Verify real skill{' '}
          <span className="text-indigo-600">before the HR call.</span>
        </h1>

        <div className="flex max-w-sm items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Zap size={18} />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900">Adaptive AI Interview</div>
              <div className="text-xs text-slate-500">Easy → Medium → Hard</div>
            </div>
          </div>
          <span className="tabular-nums rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            91% Match
          </span>
        </div>
      </div>

      {/* Right: Sign-in Card (No dropdowns) */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-lg sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">Sign in to SkillProof</h2>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setSelectedRole('candidate')}
            className={`flex flex-col items-start gap-1.5 rounded-xl border p-3.5 text-left transition-colors ${
              selectedRole === 'candidate'
                ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <User
              size={18}
              className={selectedRole === 'candidate' ? 'text-indigo-600' : 'text-slate-400'}
            />
            <span className="text-sm font-semibold">Candidate</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedRole('hr')}
            className={`flex flex-col items-start gap-1.5 rounded-xl border p-3.5 text-left transition-colors ${
              selectedRole === 'hr'
                ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Briefcase
              size={18}
              className={selectedRole === 'hr' ? 'text-indigo-600' : 'text-slate-400'}
            />
            <span className="text-sm font-semibold">HR Recruiter</span>
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {selectedRole === 'candidate' ? (
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Candidate Name
              </label>
              <input
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
              />
            </div>
          ) : (
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                  <Building2 size={16} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{COMPANY.hr.name}</div>
                  <div className="text-xs text-slate-500">{COMPANY.name}</div>
                </div>
              </div>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-600">
                HR
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#fff"
                d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z"
              />
            </svg>
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
}
