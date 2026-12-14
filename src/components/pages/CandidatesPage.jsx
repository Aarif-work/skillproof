import { useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  FileText,
  GraduationCap,
  Search,
  Sparkles,
} from 'lucide-react';

export default function CandidatesPage({
  activeCompany,
  candidates,
  jobs,
  selectedCandidateId,
  onSelectCandidate,
}) {
  const [search, setSearch] = useState('');
  const [jobFilter, setJobFilter] = useState('All');
  const [skillFilter, setSkillFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const companyJobs = jobs.filter((j) => j.companyId === activeCompany?.id);
  const companyCandidates = candidates.filter((c) => c.companyId === activeCompany?.id);

  const filtered = companyCandidates.filter((c) => {
    const q = search.toLowerCase();
    const matchesSearch = !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q);
    const matchesJob = jobFilter === 'All' || c.jobId === jobFilter;
    const matchesSkill =
      !skillFilter.trim() ||
      c.extractedProfile?.skills?.some((s) =>
        s.toLowerCase().includes(skillFilter.toLowerCase())
      );
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesSearch && matchesJob && matchesSkill && matchesStatus;
  });

  const detailCandidate = companyCandidates.find((c) => c.id === selectedCandidateId);

  if (detailCandidate) {
    const job = jobs.find((j) => j.id === detailCandidate.jobId);
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => onSelectCandidate(null)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft size={14} />
          Back to Candidates
        </button>

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-bold text-white">
              {detailCandidate.avatar}
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">{detailCandidate.name}</h1>
              <p className="text-sm text-slate-500">
                {detailCandidate.email} · Applied for <span className="font-medium text-slate-700">{job?.title}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-slate-50 px-4 py-2 text-center">
              <div className="text-[11px] font-medium text-slate-500">Resume Match</div>
              <div className="tabular-nums text-xl font-bold text-slate-900">{detailCandidate.matchScore}%</div>
            </div>
            <div className="rounded-xl bg-indigo-50 px-4 py-2 text-center">
              <div className="text-[11px] font-medium text-indigo-600">AI Assessment</div>
              <div className="tabular-nums text-xl font-bold text-indigo-600">{detailCandidate.interviewScore}%</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left 2 columns: AI Analysis, Skills, Experience, Projects, Assessment History */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-indigo-700">
                <Sparkles size={16} />
                AI Resume Analysis &amp; Hiring Recommendation ({detailCandidate.recommendation})
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{detailCandidate.explanation}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Briefcase size={15} className="text-indigo-600" />
                  Experience
                </div>
                <p className="text-sm text-slate-600">{detailCandidate.extractedProfile?.experience}</p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <GraduationCap size={15} className="text-indigo-600" />
                  Education
                </div>
                <p className="text-sm text-slate-600">{detailCandidate.extractedProfile?.education}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <h3 className="mb-3 text-sm font-semibold text-slate-900">Projects &amp; Extracted Skills</h3>
              <ul className="mb-4 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
                {detailCandidate.extractedProfile?.projects?.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {detailCandidate.extractedProfile?.skills?.map((sk) => (
                  <span key={sk} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Assessment History */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <h3 className="mb-4 text-sm font-semibold text-slate-900">Assessment History &amp; Transcript</h3>
              {detailCandidate.transcript?.length ? (
                <div className="space-y-3">
                  {detailCandidate.transcript.map((item, idx) => (
                    <div key={idx} className="rounded-xl border border-slate-200/80 bg-slate-50 p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-xs font-semibold text-indigo-600">{item.topic}</span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                          {item.difficulty} · {item.aiScore}%
                        </span>
                      </div>
                      <p className="mb-1.5 text-sm font-medium text-slate-900">{item.question}</p>
                      <p className="text-sm text-slate-600">{item.answer}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">Transcript summary recorded; no individual Q&amp;A entries attached.</p>
              )}
            </div>
          </div>

          {/* Right column: Resume Preview & Job Matching */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
                <FileText size={16} className="text-indigo-600" />
                Resume Preview
              </div>
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
                <FileText size={28} className="mx-auto mb-2 text-indigo-600" />
                <div className="text-xs font-semibold text-slate-800">{detailCandidate.resumeFile}</div>
                <div className="mt-1 text-[11px] text-slate-500">Parsed &amp; Indexed in Firestore</div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
              <h3 className="mb-3 text-sm font-semibold text-slate-900">Job Matching &amp; Skill Scores</h3>
              <div className="space-y-3">
                {detailCandidate.skillScores?.map((s) => (
                  <div key={s.skill}>
                    <div className="mb-1 flex justify-between text-xs font-medium">
                      <span className="text-slate-700">{s.skill}</span>
                      <span className="tabular-nums font-bold text-slate-900">{s.score}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-indigo-600"
                        style={{ width: `${s.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-medium text-emerald-700">
                <CheckCircle2 size={15} />
                Matched {detailCandidate.matchScore}% of required job skills
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Candidates</h1>
      </div>

      {/* Filters (No dropdowns) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative min-w-[200px] flex-1">
            <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search candidate..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
          <input
            type="text"
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
            placeholder="Filter by skill..."
            className="w-44 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl bg-slate-100 p-1">
            {['All', 'Completed', 'In Progress'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                  statusFilter === st
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
          <div className="flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setJobFilter('All')}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                jobFilter === 'All'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Roles
            </button>
            {companyJobs.map((j) => (
              <button
                key={j.id}
                type="button"
                onClick={() => setJobFilter(j.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  jobFilter === j.id
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {j.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50/60 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Candidate</th>
                <th className="px-5 py-3.5">Job Role</th>
                <th className="px-5 py-3.5">Top Skills</th>
                <th className="px-5 py-3.5">Match</th>
                <th className="px-5 py-3.5">Assessment</th>
                <th className="px-5 py-3.5 text-right">Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-sm text-slate-500">
                    No candidates match the selected filters.
                  </td>
                </tr>
              ) : (
                filtered.map((cand) => {
                  const job = jobs.find((j) => j.id === cand.jobId);
                  return (
                    <tr key={cand.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                            {cand.avatar}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900">{cand.name}</div>
                            <div className="text-xs text-slate-500">{cand.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-xs font-medium text-slate-700">{job?.title}</td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-1">
                          {cand.extractedProfile?.skills?.slice(0, 3).map((sk) => (
                            <span key={sk} className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                              {sk}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="tabular-nums px-5 py-4 font-semibold text-slate-900">{cand.matchScore}%</td>
                      <td className="px-5 py-4">
                        <span className="tabular-nums font-semibold text-indigo-600">{cand.interviewScore}%</span>{' '}
                        <span className="text-xs text-slate-400">({cand.status})</span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => onSelectCandidate(cand.id)}
                          className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-100"
                        >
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
      </div>
    </div>
  );
}
