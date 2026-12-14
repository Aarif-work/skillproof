import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Eye,
  FileUp,
  Search,
  Sparkles,
  Users,
  UsersRound,
} from 'lucide-react';
import { ASSESSMENT_OVERVIEW_DATA, SKILL_PERFORMANCE_DATA } from '../../data/mockData';

export default function DashboardPage({
  user,
  activeCompany,
  candidates,
  jobs,
  onNavigate,
  onSelectCandidate,
}) {
  const [tableSearch, setTableSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const pageSize = 4;

  const firstName = user?.name?.split(' ')[0] || 'Sarah';

  const companyCandidates = candidates.filter((c) => c.companyId === activeCompany?.id);
  const filtered = companyCandidates.filter((c) => {
    const q = tableSearch.toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.extractedProfile?.skills?.some((s) => s.toLowerCase().includes(q));
    const matchesStatus = statusFilter === 'All' || c.recommendation === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const stats = [
    { label: 'Total Candidates', value: '248', delta: '+14% vs last month', icon: Users, accent: 'text-indigo-600 bg-indigo-50' },
    { label: 'Completed Assessments', value: '210', delta: '84.6% completion', icon: CheckCircle2, accent: 'text-blue-600 bg-blue-50' },
    { label: 'Shortlisted Candidates', value: '97', delta: '39.1% pass rate', icon: Sparkles, accent: 'text-emerald-600 bg-emerald-50' },
    { label: 'Pending Reviews', value: '38', delta: 'Needs HR sign-off', icon: Clock, accent: 'text-amber-600 bg-amber-50' },
  ];

  const quickActions = [
    { label: 'Upload Resumes', desc: 'Bulk PDF, DOCX & OCR', icon: FileUp, target: 'screening' },
    { label: 'Create New Job', desc: 'Set skills & weights', icon: Briefcase, target: 'jobs' },
    { label: 'Review Candidates', desc: 'AI scores & transcripts', icon: ClipboardCheck, target: 'candidates' },
    { label: 'Manage HR Team', desc: 'Roles & companies', icon: UsersRound, target: 'team' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Welcome back, {firstName}!
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('screening')}
          className="inline-flex items-center gap-2 self-start rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
        >
          <FileUp size={16} />
          Screen Resumes
        </button>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">{stat.label}</span>
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${stat.accent}`}>
                  <Icon size={17} />
                </div>
              </div>
              <div className="tabular-nums mt-3 text-3xl font-bold tracking-tight text-slate-900">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-slate-500">{stat.delta}</div>
            </div>
          );
        })}
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* A. Assessment Overview Donut */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Assessment Overview</h2>
              <p className="text-xs text-slate-500">210 total completed assessments</p>
            </div>
            <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600">
              Last 30 days
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ASSESSMENT_OVERVIEW_DATA}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={78}
                    paddingAngle={3}
                  >
                    {ASSESSMENT_OVERVIEW_DATA.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3">
              {ASSESSMENT_OVERVIEW_DATA.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-slate-600">{item.name}</span>
                  </div>
                  <span className="tabular-nums font-semibold text-slate-900">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* B. Skill Performance Bar Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Skill Performance</h2>
              <p className="text-xs text-slate-500">Average verified candidate score by skill</p>
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
              AI Evaluated
            </span>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SKILL_PERFORMANCE_DATA} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="skill" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip />
                <Bar dataKey="score" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((act) => {
          const Icon = act.icon;
          return (
            <button
              key={act.label}
              type="button"
              onClick={() => onNavigate(act.target)}
              className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4 text-left shadow-xs transition-colors hover:border-indigo-300 hover:bg-indigo-50/30"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Icon size={18} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{act.label}</div>
                  <div className="text-xs text-slate-500">{act.desc}</div>
                </div>
              </div>
              <ArrowRight size={15} className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600" />
            </button>
          );
        })}
      </div>

      {/* Recent Candidates Table */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Recent Candidates</h2>
            <p className="text-xs text-slate-500">AI-screened applicants for {activeCompany?.name}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={tableSearch}
                onChange={(e) => {
                  setTableSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Filter candidates..."
                className="rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="flex rounded-xl bg-slate-100 p-1">
              {['All', 'Shortlisted', 'Pending Review'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setStatusFilter(st);
                    setPage(1);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    statusFilter === st
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="pb-3 pr-4">Candidate</th>
                <th className="pb-3 pr-4">Applied Job</th>
                <th className="pb-3 pr-4">Resume Match</th>
                <th className="pb-3 pr-4">Assessment</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-sm text-slate-500">
                    No candidates match your filter for {activeCompany?.name}.
                  </td>
                </tr>
              ) : (
                paginated.map((cand) => {
                  const job = jobs.find((j) => j.id === cand.jobId);
                  return (
                    <tr key={cand.id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                            {cand.avatar}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900">{cand.name}</div>
                            <div className="text-xs text-slate-500">{cand.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 pr-4 text-xs font-medium text-slate-700">
                        {job?.title || 'General Role'}
                      </td>
                      <td className="tabular-nums py-3.5 pr-4 font-semibold text-slate-900">
                        {cand.matchScore}%
                      </td>
                      <td className="tabular-nums py-3.5 pr-4 font-semibold text-indigo-600">
                        {cand.interviewScore}%
                      </td>
                      <td className="py-3.5 pr-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            cand.recommendation === 'Shortlisted'
                              ? 'bg-emerald-50 text-emerald-700'
                              : cand.recommendation === 'Pending Review'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {cand.recommendation}
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => onSelectCandidate(cand.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <Eye size={13} />
                          View Profile
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span>
            Showing {paginated.length} of {filtered.length} candidates
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium text-slate-700 disabled:opacity-40"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium text-slate-700 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
