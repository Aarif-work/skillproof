import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  FileSearch,
  Play,
  Sparkles,
  Users,
} from 'lucide-react';
import { SKILL_PERFORMANCE_DATA } from '../../data/mockData';

function CapsuleMeter({ filled, total = 8 }) {
  return (
    <div className="mt-5 grid grid-cols-8 gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`h-11 rounded-2xl ${
            i < filled
              ? 'bg-[#141518]'
              : 'border border-dashed border-zinc-500/40 bg-transparent'
          }`}
        />
      ))}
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

  const chartData = SKILL_PERFORMANCE_DATA.map((item) => ({
    ...item,
    target: 100 - item.score,
  }));

  const quickLinks = [
    { label: 'Resume Screening', desc: 'Upload PDF, DOCX & OCR', icon: FileSearch, target: 'screening' },
    { label: 'Job Postings', desc: `${jobs.length} active roles`, icon: Briefcase, target: 'jobs' },
    { label: 'Candidates', desc: `${companyCandidates.length} evaluated profiles`, icon: Users, target: 'candidates' },
    { label: 'Company & HR', desc: activeCompany?.name, icon: CheckCircle2, target: 'team' },
  ];

  return (
    <div className="space-y-6">
      {/* Expressive Header with inline icon pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="flex flex-wrap items-center gap-2.5 text-3xl font-medium tracking-[-0.03em] text-[#141518] sm:text-4xl">
          <span>Welcome back,</span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#eceee9] text-[#141518]">
            <Users size={17} />
          </span>
          <span className="font-semibold">{firstName}</span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#e8ff70] text-[#141518]">
            <Sparkles size={17} />
          </span>
        </h1>

        {/* Segmented Pill Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Shortlisted', 'Pending Review'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                statusFilter === tab
                  ? 'bg-[#141518] text-white'
                  : 'bg-white text-[#141518] hover:bg-[#eceee9]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Top Bento Row: Soft Grey + Electric Lime + Dark Featured Card */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Card 1: Soft Grey */}
        <div className="rounded-3xl bg-[#eceee9] p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#141518]">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
              <Users size={15} />
            </span>
            Total Candidates
          </div>
          <div className="mt-5 flex items-baseline gap-2">
            <span className="tabular-nums text-4xl font-bold tracking-tight text-[#141518]">248</span>
            <span className="text-xs font-medium text-zinc-500">/ 300</span>
            <span className="ml-auto rounded-full bg-[#e8ff70] px-2.5 py-0.5 text-xs font-bold text-[#141518]">
              83%
            </span>
          </div>
          <CapsuleMeter filled={6} />
        </div>

        {/* Card 2: Electric Lime */}
        <div className="rounded-3xl bg-[#e8ff70] p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#141518]">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80">
              <CheckCircle2 size={15} />
            </span>
            Completed Assessments
          </div>
          <div className="mt-5 flex items-baseline gap-2">
            <span className="tabular-nums text-4xl font-bold tracking-tight text-[#141518]">210</span>
            <span className="text-xs font-medium text-zinc-700">/ 248</span>
            <span className="ml-auto rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-[#141518]">
              85%
            </span>
          </div>
          <CapsuleMeter filled={7} />
        </div>

        {/* Card 3: Obsidian Dark Featured Card */}
        <div className="flex flex-col justify-between rounded-3xl bg-[#141518] p-6 text-white">
          <div>
            <div className="flex items-center justify-between text-xs font-medium text-zinc-400">
              <span>AI Shortlisted</span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-[#e8ff70]">
                38 Pending
              </span>
            </div>
            <div className="mt-3 text-2xl font-semibold leading-snug tracking-tight">
              <span className="tabular-nums text-[#e8ff70]">97</span> Qualified Candidates Ready
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('screening')}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-xs font-bold text-[#141518] transition-colors hover:bg-[#e8ff70]"
          >
            <span>Screen Resumes</span>
            <Play size={12} fill="currentColor" />
          </button>
        </div>
      </div>

      {/* Lower Bento Grid: Capsule Chart + Candidates + Quick Links */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {/* Skill Performance Capsule Chart */}
          <div className="rounded-3xl bg-[#eceee9] p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-4">
                <h2 className="text-base font-bold text-[#141518]">Skill Statistics</h2>
                <div className="flex items-center gap-3 text-xs font-medium text-zinc-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#e8ff70]" />
                    Verified Score
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#141518]" />
                    Headroom
                  </span>
                </div>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#141518]">
                2026
              </span>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(20,21,24,0.08)" />
                  <XAxis
                    dataKey="skill"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#5c605a' }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#5c605a' }}
                  />
                  <Tooltip />
                  <Bar dataKey="score" stackId="a" fill="#e8ff70" radius={[14, 14, 14, 14]} />
                  <Bar dataKey="target" stackId="a" fill="#141518" radius={[14, 14, 14, 14]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Candidates */}
          <div className="rounded-3xl bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-[#141518]">Recent Candidates</h2>
              <button
                type="button"
                onClick={() => onNavigate('candidates')}
                className="inline-flex items-center gap-1 rounded-full bg-[#eceee9] px-3 py-1.5 text-xs font-semibold text-[#141518] hover:bg-[#e8ff70]"
              >
                View All <ArrowUpRight size={13} />
              </button>
            </div>

            <div className="space-y-2.5">
              {filtered.map((cand) => {
                const job = jobs.find((j) => j.id === cand.jobId);
                return (
                  <div
                    key={cand.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f5f6f3] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#141518] text-xs font-bold text-white">
                        {cand.avatar}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#141518]">{cand.name}</div>
                        <div className="text-xs text-zinc-500">{job?.title}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="tabular-nums rounded-full bg-white px-3 py-1 text-xs font-bold text-[#141518]">
                        {cand.interviewScore}%
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          cand.recommendation === 'Shortlisted'
                            ? 'bg-[#e8ff70] text-[#141518]'
                            : 'bg-white text-zinc-600'
                        }`}
                      >
                        {cand.recommendation}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectCandidate(cand.id)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#141518] hover:bg-[#141518] hover:text-white"
                        aria-label={`View ${cand.name}`}
                      >
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Soft Grey Action Cards */}
        <div className="space-y-3">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.target)}
                className="group flex w-full items-start justify-between rounded-3xl bg-[#eceee9] p-5 text-left transition-colors hover:bg-[#e2e5dd]"
              >
                <div>
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#141518]">
                    <Icon size={16} />
                  </div>
                  <div className="text-sm font-bold text-[#141518]">{item.label}</div>
                  <div className="mt-0.5 text-xs text-zinc-500">{item.desc}</div>
                </div>
                <ArrowUpRight
                  size={17}
                  className="text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#141518]"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
