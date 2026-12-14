import { useState } from 'react';
import { Briefcase, Building2, Sparkles, User, Zap } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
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
      <div className="space-y-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#251f6b] px-3.5 py-1 text-xs font-bold text-white">
          <Sparkles size={13} />
          AI Pre-Screening
        </span>

        <h1 className="text-4xl font-bold tracking-tight text-[#18192b] sm:text-5xl">
          Verify real skill{' '}
          <span className="text-[#251f6b]">before the HR call.</span>
        </h1>

        <SpotlightCard
          theme="light"
          spotlightColor="#251f6b"
          intensity={0.18}
          spotlightSize={220}
          className="flex max-w-sm items-center justify-between border border-slate-200/70 p-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#251f6b] text-white">
              <Zap size={18} />
            </div>
            <div>
              <div className="text-sm font-bold text-[#18192b]">Adaptive AI Interview</div>
              <div className="text-xs text-slate-500">Easy → Medium → Hard</div>
            </div>
          </div>
          <span className="tabular-nums rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
            91% Match
          </span>
        </SpotlightCard>
      </div>

      <div className="soft-card border border-slate-200/70 p-8">
        <h2 className="text-xl font-bold text-[#18192b]">Sign in to SkillProof</h2>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setSelectedRole('candidate')}
            className={`flex flex-col items-start gap-2 rounded-2xl p-4 text-left transition-colors ${
              selectedRole === 'candidate'
                ? 'bg-[#251f6b] text-white shadow-sm'
                : 'bg-[#f6f7fc] text-[#18192b] hover:bg-[#eef0ff]'
            }`}
          >
            <User size={18} />
            <span className="text-sm font-bold">Candidate</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedRole('hr')}
            className={`flex flex-col items-start gap-2 rounded-2xl p-4 text-left transition-colors ${
              selectedRole === 'hr'
                ? 'bg-[#251f6b] text-white shadow-sm'
                : 'bg-[#f6f7fc] text-[#18192b] hover:bg-[#eef0ff]'
            }`}
          >
            <Briefcase size={18} />
            <span className="text-sm font-bold">HR Recruiter</span>
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {selectedRole === 'candidate' ? (
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                Candidate Name
              </label>
              <input
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-2xl bg-[#f6f7fc] px-4 py-3 text-sm text-[#18192b] focus:bg-[#eef0ff]/50 focus:outline-none focus:ring-2 focus:ring-[#251f6b]/15"
              />
            </div>
          ) : (
            <div className="flex items-center justify-between rounded-2xl bg-[#f6f7fc] px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#251f6b] text-white">
                  <Building2 size={15} />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#18192b]">{COMPANY.hr.name}</div>
                  <div className="text-xs text-slate-500">{COMPANY.name}</div>
                </div>
              </div>
              <span className="rounded-full bg-[#eef0ff] px-2.5 py-0.5 text-[11px] font-bold text-[#251f6b]">
                HR
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#251f6b] px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3b359e]"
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
