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
      {/* Left: Crisp Display Hero */}
      <div className="space-y-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8ff70] px-3.5 py-1 text-xs font-bold text-[#141518]">
          <Sparkles size={13} />
          AI Pre-Screening
        </span>

        <h1 className="text-4xl font-medium tracking-[-0.03em] text-[#141518] sm:text-5xl">
          Verify real skill{' '}
          <span className="font-bold">before the HR call.</span>
        </h1>

        <div className="flex max-w-sm items-center justify-between rounded-3xl bg-[#eceee9] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#141518]">
              <Zap size={18} />
            </div>
            <div>
              <div className="text-sm font-bold text-[#141518]">Adaptive AI Interview</div>
              <div className="text-xs text-zinc-500">Easy → Medium → Hard</div>
            </div>
          </div>
          <span className="tabular-nums rounded-full bg-[#e8ff70] px-3 py-1 text-xs font-bold text-[#141518]">
            91% Match
          </span>
        </div>
      </div>

      {/* Right: Sign-in Card */}
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h2 className="text-xl font-bold tracking-tight text-[#141518]">Sign in to SkillProof</h2>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setSelectedRole('candidate')}
            className={`flex flex-col items-start gap-2 rounded-2xl p-4 text-left transition-colors ${
              selectedRole === 'candidate'
                ? 'bg-[#e8ff70] text-[#141518]'
                : 'bg-[#f5f6f3] text-zinc-600 hover:bg-[#eceee9]'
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
                ? 'bg-[#e8ff70] text-[#141518]'
                : 'bg-[#f5f6f3] text-zinc-600 hover:bg-[#eceee9]'
            }`}
          >
            <Briefcase size={18} />
            <span className="text-sm font-bold">HR Recruiter</span>
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {selectedRole === 'candidate' ? (
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-zinc-600">
                Candidate Name
              </label>
              <input
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-2xl bg-[#f5f6f3] px-4 py-3 text-sm text-[#141518] focus:bg-[#eceee9] focus:outline-none"
              />
            </div>
          ) : (
            <div className="flex items-center justify-between rounded-2xl bg-[#f5f6f3] px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141518] text-white">
                  <Building2 size={15} />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#141518]">{COMPANY.hr.name}</div>
                  <div className="text-xs text-zinc-500">{COMPANY.name}</div>
                </div>
              </div>
              <span className="rounded-full bg-[#e8ff70] px-2.5 py-0.5 text-[11px] font-bold text-[#141518]">
                HR
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#141518] px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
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
