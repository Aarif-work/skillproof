import { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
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
  const [statusFilter, setStatusFilter] = useState('All');

  const companyJobs = jobs.filter((j) => j.companyId === activeCompany?.id);
  const companyCandidates = candidates.filter((c) => c.companyId === activeCompany?.id);

  const filtered = companyCandidates.filter((c) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.extractedProfile?.skills?.some((s) => s.toLowerCase().includes(q));
    const matchesJob = jobFilter === 'All' || c.jobId === jobFilter;
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesSearch && matchesJob && matchesStatus;
  });

  const detailCandidate = companyCandidates.find((c) => c.id === selectedCandidateId);

  if (detailCandidate) {
    const job = jobs.find((j) => j.id === detailCandidate.jobId);
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => onSelectCandidate(null)}
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#141518] shadow-2xs hover:bg-[#eceee9]"
        >
          <ArrowLeft size={14} />
          Back to Candidates
        </button>

        <div className="flex flex-col justify-between gap-4 rounded-3xl bg-white p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#141518] text-base font-bold text-white">
              {detailCandidate.avatar}
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#141518]">{detailCandidate.name}</h1>
              <p className="text-sm text-zinc-500">
                {detailCandidate.email} · {job?.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-[#eceee9] px-4 py-2 text-center">
              <div className="text-[11px] font-medium text-zinc-600">Match</div>
              <div className="tabular-nums text-xl font-bold text-[#141518]">{detailCandidate.matchScore}%</div>
            </div>
            <div className="rounded-2xl bg-[#e8ff70] px-4 py-2 text-center">
              <div className="text-[11px] font-medium text-[#141518]">AI Score</div>
              <div className="tabular-nums text-xl font-bold text-[#141518]">{detailCandidate.interviewScore}%</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="rounded-3xl bg-[#141518] p-6 text-white">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold text-[#e8ff70]">
                <Sparkles size={15} />
                AI Analysis · {detailCandidate.recommendation}
              </div>
              <p className="text-sm leading-relaxed text-zinc-200">{detailCandidate.explanation}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-[#eceee9] p-5">
                <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#141518]">
                  <Briefcase size={15} />
                  Experience
                </div>
                <p className="text-sm text-zinc-700">{detailCandidate.extractedProfile?.experience}</p>
              </div>
              <div className="rounded-3xl bg-[#eceee9] p-5">
                <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#141518]">
                  <GraduationCap size={15} />
                  Education
                </div>
                <p className="text-sm text-zinc-700">{detailCandidate.extractedProfile?.education}</p>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6">
              <h3 className="mb-3 text-sm font-bold text-[#141518]">Projects &amp; Skills</h3>
              <ul className="mb-4 list-disc space-y-1.5 pl-5 text-sm text-zinc-600">
                {detailCandidate.extractedProfile?.projects?.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {detailCandidate.extractedProfile?.skills?.map((sk) => (
                  <span key={sk} className="rounded-full bg-[#eceee9] px-3 py-1 text-xs font-semibold text-[#141518]">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6">
              <h3 className="mb-4 text-sm font-bold text-[#141518]">Interview Transcript</h3>
              {detailCandidate.transcript?.length ? (
                <div className="space-y-3">
                  {detailCandidate.transcript.map((item, idx) => (
                    <div key={idx} className="rounded-2xl bg-[#f5f6f3] p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-xs font-bold text-[#141518]">{item.topic}</span>
                        <span className="rounded-full bg-[#e8ff70] px-2.5 py-0.5 text-xs font-bold text-[#141518]">
                          {item.difficulty} · {item.aiScore}%
                        </span>
                      </div>
                      <p className="mb-1 text-sm font-semibold text-[#141518]">{item.question}</p>
                      <p className="text-sm text-zinc-600">{item.answer}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-500">Summary recorded.</p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl bg-[#eceee9] p-5 text-center">
              <FileText size={26} className="mx-auto mb-2 text-[#141518]" />
              <div className="text-xs font-bold text-[#141518]">{detailCandidate.resumeFile}</div>
              <div className="mt-1 text-[11px] text-zinc-500">Parsed Resume</div>
            </div>

            <div className="rounded-3xl bg-white p-5">
              <h3 className="mb-3 text-sm font-bold text-[#141518]">Skill Scores</h3>
              <div className="space-y-3">
                {detailCandidate.skillScores?.map((s) => (
                  <div key={s.skill}>
                    <div className="mb-1 flex justify-between text-xs font-semibold">
                      <span>{s.skill}</span>
                      <span className="tabular-nums">{s.score}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#eceee9]">
                      <div className="h-full rounded-full bg-[#141518]" style={{ width: `${s.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#e8ff70] p-3 text-xs font-bold text-[#141518]">
                <CheckCircle2 size={15} />
                {detailCandidate.matchScore}% Job Skill Match
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-medium tracking-[-0.03em] text-[#141518]">
          Candidate <span className="font-bold">Directory</span>
        </h1>

        <div className="flex flex-wrap gap-1.5">
          {['All', 'Completed', 'In Progress'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                statusFilter === st
                  ? 'bg-[#141518] text-white'
                  : 'bg-white text-[#141518] hover:bg-[#eceee9]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white p-4">
        <div className="relative min-w-[220px] flex-1">
          <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name or skill..."
            className="w-full rounded-full bg-[#f5f6f3] py-2 pl-10 pr-4 text-sm focus:bg-[#eceee9] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setJobFilter('All')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
              jobFilter === 'All' ? 'bg-[#141518] text-white' : 'bg-[#f5f6f3] text-[#141518]'
            }`}
          >
            All Roles
          </button>
          {companyJobs.map((j) => (
            <button
              key={j.id}
              type="button"
              onClick={() => setJobFilter(j.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                jobFilter === j.id ? 'bg-[#141518] text-white' : 'bg-[#f5f6f3] text-[#141518]'
              }`}
            >
              {j.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {filtered.map((cand) => {
          const job = jobs.find((j) => j.id === cand.jobId);
          return (
            <div
              key={cand.id}
              className="flex items-center justify-between gap-4 rounded-3xl bg-white p-5 transition-colors hover:bg-[#eceee9]/60"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#141518] text-xs font-bold text-white">
                  {cand.avatar}
                </div>
                <div>
                  <div className="text-sm font-bold text-[#141518]">{cand.name}</div>
                  <div className="text-xs text-zinc-500">{job?.title}</div>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {cand.extractedProfile?.skills?.slice(0, 3).map((sk) => (
                      <span key={sk} className="rounded-full bg-[#f5f6f3] px-2.5 py-0.5 text-[11px] font-medium text-zinc-700">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                <span
                  className={`tabular-nums rounded-full px-3 py-1 text-xs font-bold ${
                    cand.recommendation === 'Shortlisted'
                      ? 'bg-[#e8ff70] text-[#141518]'
                      : 'bg-[#f5f6f3] text-[#141518]'
                  }`}
                >
                  {cand.interviewScore}%
                </span>
                <button
                  type="button"
                  onClick={() => onSelectCandidate(cand.id)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#141518] px-3 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800"
                >
                  Profile <ArrowUpRight size={12} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
