import { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Clock,
  FileSearch,
  Plus,
  Sparkles,
  Users,
} from 'lucide-react';
import SpotlightCard from '../SpotlightCard';

function ProgressRing({ percent, color }) {
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  return (
    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
      <svg className="h-14 w-14 -rotate-90" viewBox="0 0 56 56">
        <circle cx="28" cy="28" r={radius} fill="none" stroke="#eef0ff" strokeWidth="5" />
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="tabular-nums absolute text-xs font-bold text-[#18192b]">{percent}%</span>
    </div>
  );
}

export default function DashboardPage({
  user,
  activeCompany,
  candidates,
  jobs,
  onNavigate,
  onSelectCandidate,
}) {
  const [statusFilter, setStatusFilter] = useState('All');
  const firstName = user?.name?.split(' ')[0] || 'Sarah';
  const companyCandidates = candidates.filter((c) => c.companyId === activeCompany?.id);
  const filtered = companyCandidates.filter(
    (c) => statusFilter === 'All' || c.recommendation === statusFilter
  );

  return (
    <div className="space-y-6">
      {/* Top Row: Greeting + Dashed Add Card + 3 Feature Cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-4">
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#18192b] sm:text-4xl">
            Hi, {firstName}!
            <br />
            What&apos;s your hiring plan today?
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-8">
          <button
            type="button"
            onClick={() => onNavigate('screening')}
            className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#a5a8f0] bg-[#eef0ff]/70 p-6 text-[#251f6b] transition-colors hover:bg-[#e3e6ff]"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#251f6b] text-white shadow-sm">
              <Plus size={18} />
            </div>
            <span className="mt-3 text-xs font-bold">Upload Resume</span>
          </button>

          {[
            { label: 'Screen Resumes', sub: 'PDF, DOCX & OCR', icon: FileSearch, target: 'screening' },
            { label: 'Candidates', sub: `${companyCandidates.length} evaluated`, icon: Users, target: 'candidates' },
            { label: 'Job Postings', sub: `${jobs.length} active roles`, icon: Briefcase, target: 'jobs' },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <SpotlightCard
                key={card.label}
                theme="light"
                spotlightColor="#251f6b"
                intensity={0.18}
                spotlightSize={200}
                onClick={() => onNavigate(card.target)}
                className="flex cursor-pointer flex-col items-start justify-between border border-slate-200/70 p-6 text-left transition-transform hover:-translate-y-0.5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#251f6b] text-white shadow-xs">
                  <Icon size={19} />
                </div>
                <div className="mt-4">
                  <div className="text-sm font-bold text-[#18192b]">{card.label}</div>
                  <div className="mt-0.5 text-xs font-medium text-slate-500">{card.sub}</div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Middle Row: Alerts + Active Roles + Pipeline Metrics */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Card 1: Candidate Alerts */}
        <div className="soft-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#18192b]">Recent Signals</h2>
            <span className="text-xs font-semibold text-[#6e6af6]">Live</span>
          </div>
          <div className="space-y-3">
            {companyCandidates.slice(0, 2).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectCandidate(c.id)}
                className="flex w-full items-center justify-between rounded-2xl bg-[#f6f7fc] p-3.5 text-left transition-colors hover:bg-[#eef0ff]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6e6af6] text-xs font-bold text-white">
                    {c.avatar}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#18192b]">{c.name}</div>
                    <div className="text-[11px] text-slate-500">{c.resumeFile}</div>
                  </div>
                </div>
                <span className="tabular-nums rounded-full bg-white px-2.5 py-1 text-xs font-bold text-[#6e6af6] shadow-2xs">
                  {c.interviewScore}%
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Card 2: Active Roles */}
        <div className="soft-card flex flex-col justify-between p-6">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#18192b]">Active Roles</h2>
              <button
                type="button"
                onClick={() => onNavigate('jobs')}
                className="text-xs font-semibold text-slate-400 hover:text-[#6e6af6]"
              >
                View all
              </button>
            </div>
            {jobs[0] && (
              <div className="rounded-2xl bg-[#f6f7fc] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#6e6af6]">{jobs[0].department}</span>
                  <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-bold text-rose-600">
                    {jobs[0].difficulty}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-bold text-[#18192b]">{jobs[0].title}</div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    {jobs[0].applicantsCount} Applicants
                  </span>
                  <span className="text-[11px] text-slate-400">{jobs[0].experience}</span>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('jobs')}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#c7c9f9] bg-[#f8f8ff] py-2.5 text-xs font-semibold text-[#6e6af6] hover:bg-[#eef0ff]"
          >
            <Plus size={14} />
            Add new job
          </button>
        </div>

        {/* Card 3: Recruitment Overview */}
        <div className="soft-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#18192b]">Pipeline Summary</h2>
            <span className="text-xs font-medium text-slate-400">{activeCompany?.name}</span>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Total Candidates', value: '248', icon: Users, bg: 'bg-[#eef0ff] text-[#6e6af6]' },
              { label: 'Completed Assessments', value: '210', icon: CheckCircle2, bg: 'bg-emerald-50 text-emerald-600' },
              { label: 'Pending Reviews', value: '38', icon: Clock, bg: 'bg-amber-50 text-amber-600' },
            ].map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.label} className="flex items-center justify-between rounded-2xl bg-[#f6f7fc] px-3.5 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${row.bg}`}>
                      <Icon size={15} />
                    </div>
                    <span className="text-xs font-semibold text-slate-700">{row.label}</span>
                  </div>
                  <span className="tabular-nums text-sm font-bold text-[#18192b]">{row.value}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Row: Candidate Progress + Periwinkle CTA Card + Circular Rings */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Candidate Evaluations with progress bars */}
        <div className="soft-card p-6 lg:col-span-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#18192b]">Candidate Evaluations</h2>
            <div className="flex rounded-xl bg-[#f6f7fc] p-1">
              {['All', 'Shortlisted', 'Pending Review'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                    statusFilter === st ? 'bg-white text-[#6e6af6] shadow-2xs' : 'text-slate-500'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map((cand) => (
              <div
                key={cand.id}
                className="flex items-center justify-between gap-3 rounded-2xl bg-[#f6f7fc] px-4 py-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-bold text-[#18192b]">{cand.name}</div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-[#6e6af6]"
                        style={{ width: `${cand.interviewScore}%` }}
                      />
                    </div>
                    <span className="tabular-nums text-[11px] font-bold text-[#18192b]">
                      {cand.interviewScore}%
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCandidate(cand.id)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[#6e6af6] shadow-2xs hover:bg-[#6e6af6] hover:text-white"
                  aria-label={`View ${cand.name}`}
                >
                  <ArrowUpRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Vibrant Midnight Indigo Featured Card */}
        <div className="flex flex-col items-center justify-between rounded-3xl bg-gradient-to-br from-[#251f6b] to-[#3b359e] p-7 text-center text-white shadow-[0_14px_30px_-10px_rgba(37,31,107,0.45)] lg:col-span-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Sparkles size={26} />
          </div>
          <div className="my-4">
            <h3 className="text-lg font-bold">97 Shortlisted</h3>
            <p className="mt-1 text-xs text-white/80">
              AI pre-screening verified technical skills across all applicants.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('screening')}
            className="w-full rounded-2xl bg-white py-3 text-xs font-bold text-[#251f6b] shadow-sm hover:bg-[#eef0ff]"
          >
            Screen Resumes
          </button>
        </div>

        {/* Circular Progress Rings + Quick Review */}
        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-3.5">
            <div className="soft-card flex items-center gap-3 p-4">
              <ProgressRing percent={90} color="#10b981" />
              <div>
                <div className="text-[10px] font-bold uppercase text-emerald-600">Frontend</div>
                <div className="text-xs font-bold text-[#18192b]">React</div>
              </div>
            </div>
            <div className="soft-card flex items-center gap-3 p-4">
              <ProgressRing percent={78} color="#6e6af6" />
              <div>
                <div className="text-[10px] font-bold uppercase text-[#6e6af6]">Backend</div>
                <div className="text-xs font-bold text-[#18192b]">Node / SQL</div>
              </div>
            </div>
          </div>

          <div className="soft-card flex items-center justify-between gap-3 p-5">
            <div>
              <div className="text-sm font-bold text-[#18192b]">Review Queue</div>
              <div className="mt-0.5 text-xs text-slate-500">38 candidates awaiting HR</div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('candidates')}
              className="rounded-xl bg-[#6e6af6] px-4 py-2 text-xs font-bold text-white hover:bg-[#5c58e6]"
            >
              Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
