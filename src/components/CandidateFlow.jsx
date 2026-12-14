import { useState } from 'react';
import { toast } from 'sonner';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Brain,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  MapPin,
  Search,
  Sparkles,
  Upload,
  Zap,
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { MCQ_QUESTIONS_BANK } from '../data/mockData';

function ScoreRing({ percent, label, color = '#6e6af6' }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  if (activeTab === 'candidate-history') {
    const myHistory = candidates.filter(
      (c) => c.email === user.email || c.name === user.name
    );

    return (
      <div className="mx-auto max-w-5xl space-y-6 px-6 py-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef0ff] px-3 py-1 text-xs font-bold text-[#6e6af6]">
            <Sparkles size={12} />
            {user.name}
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#18192b]">
            Application History
          </h1>
        </div>

        {myHistory.length === 0 ? (
          <div className="soft-card p-10 text-center">
            <FileText size={32} className="mx-auto mb-3 text-[#6e6af6]" />
            <div className="text-base font-bold text-[#18192b]">No applications yet</div>
            <p className="mt-1 text-sm text-slate-500">
              Select a role, upload your resume, and complete the MCQ test to see your history here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {myHistory.map((item) => {
              const job = jobs.find((j) => j.id === item.jobId);
              return (
                <div
                  key={item.id}
                  className="soft-card flex flex-wrap items-center justify-between gap-4 p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eef0ff] text-[#6e6af6]">
                      <Briefcase size={20} />
                    </div>
                    <div>
                      <div className="text-base font-bold text-[#18192b]">
                        {job?.title || 'Applied Role'}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        Resume: {item.resumeFile} · Match: {item.matchScore}%
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="tabular-nums rounded-full bg-[#eef0ff] px-3.5 py-1.5 text-xs font-bold text-[#6e6af6]">
                      MCQ Score: {item.interviewScore}%
                    </span>
                    <span
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                        item.recommendation === 'Shortlisted'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {item.recommendation}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
        <svg className="h-16 w-16 -rotate-90" viewBox="0 0 68 68">
          <circle cx="34" cy="34" r={radius} fill="none" stroke="#eef0ff" strokeWidth="6" />
          <circle
            cx="34"
            cy="34"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <span className="tabular-nums absolute text-sm font-bold text-[#18192b]">{percent}%</span>
      </div>
      {label && <span className="text-xs font-semibold text-slate-500">{label}</span>}
    </div>
  );
}

export default function CandidateFlow({
  user,
  companies,
  jobs,
  candidates = [],
  activeTab = 'candidate-roles',
  onSubmitCandidate,
  onSwitchToHrReview,
}) {
  // view: 'browse' | 'detail' | 'upload' | 'match' | 'mcq' | 'done'
  const [view, setView] = useState('browse');
  const [roleSearch, setRoleSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [selectedJobId, setSelectedJobId] = useState(jobs[0]?.id || '');

  const [fileName, setFileName] = useState('');
  const [fileType, setFileType] = useState('');
  const [fileSize, setFileSize] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStage, setAnalysisStage] = useState('');

  // MCQ state
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [finalScore, setFinalScore] = useState(0);

  const selectedJob = jobs.find((j) => j.id === selectedJobId) || jobs[0];
  const targetCompany = companies.find((c) => c.id === selectedJob?.companyId) || companies[0];

  const departments = ['All', ...Array.from(new Set(jobs.map((j) => j.department)))];

  const filteredJobs = jobs.filter((j) => {
    const q = roleSearch.toLowerCase();
    const matchesSearch =
      !q ||
      j.title.toLowerCase().includes(q) ||
      j.description.toLowerCase().includes(q) ||
      j.requiredSkills.some((s) => s.toLowerCase().includes(q));
    const matchesDept = deptFilter === 'All' || j.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  const extractedProfile = {
    skills: ['React', 'TypeScript', 'Node.js', 'Firebase', 'Tailwind CSS', 'REST APIs'],
    experience: '3 years · Full-Stack Developer at AppCraft Studio',
    education: 'B.Tech in Computer Science',
    projects: [
      'AI Resume Screener (React + Gemini API)',
      'Real-Time Task Board (Firebase + WebSockets)',
    ],
  };

  const handleOpenRole = (jobId) => {
    setSelectedJobId(jobId);
    setView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const applyFile = (file) => {
    if (!file) return;
    setFileName(file.name);
    const ext = file.name.split('.').pop().toUpperCase();
    setFileType(ext);
    setFileSize(`${Math.max(1, Math.round(file.size / 1024))} KB`);
    toast.success(`Loaded ${file.name}`);
  };

  const handleUseSampleResume = () => {
    setFileName(`${user.name.replace(/\s+/g, '_')}_Resume.pdf`);
    setFileType('PDF');
    setFileSize('142 KB');
    toast.success('Sample resume loaded');
  };

  const handleAnalyzeResume = () => {
    if (!fileName) {
      toast.error('Please upload your resume or use the sample resume first.');
      return;
    }
    setIsAnalyzing(true);
    setAnalysisStage(`Extracting keywords from ${fileType} resume...`);
    setTimeout(() => setAnalysisStage(`Matching keywords with ${selectedJob.title}...`), 350);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisStage('');
      setView('match');
      toast.success('Resume keywords extracted & matched!');
    }, 800);
  };

  const currentQuestion = MCQ_QUESTIONS_BANK[questionIndex];

  const handleNextMcq = () => {
    if (selectedOption === null) {
      toast.error('Please select an answer option.');
      return;
    }

    const isCorrect = selectedOption === currentQuestion.correctIndex;
    const entry = {
      difficulty: currentQuestion.difficulty,
      topic: currentQuestion.topic,
      question: currentQuestion.question,
      answer: `${currentQuestion.options[selectedOption]} (${isCorrect ? 'Correct' : 'Incorrect'})`,
      aiScore: isCorrect ? 100 : 0,
    };

    const updatedAnswers = [...answers, entry];
    const nextCorrect = correctCount + (isCorrect ? 1 : 0);

    setAnswers(updatedAnswers);
    setCorrectCount(nextCorrect);
    setSelectedOption(null);

    if (questionIndex + 1 < MCQ_QUESTIONS_BANK.length) {
      setQuestionIndex(questionIndex + 1);
    } else {
      const pct = Math.round((nextCorrect / MCQ_QUESTIONS_BANK.length) * 100);
      setFinalScore(pct);

      onSubmitCandidate({
        id: `cand-${Date.now()}`,
        companyId: selectedJob.companyId,
        jobId: selectedJob.id,
        name: user.name,
        email: user.email,
        avatar: user.name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2),
        resumeFile: fileName,
        matchScore: 87,
        interviewScore: pct,
        recommendation: pct >= 80 ? 'Shortlisted' : 'Pending Review',
        status: 'Completed',
        extractedProfile,
        skillScores: [
          { skill: 'React & Frontend', score: Math.min(96, pct + 5) },
          { skill: 'Backend & APIs', score: pct },
          { skill: 'Cloud & Security', score: Math.max(60, pct - 5) },
        ],
        explanation: `${user.name} scored ${nextCorrect}/${MCQ_QUESTIONS_BANK.length} (${pct}%) on the technical MCQ pre-screening for ${selectedJob.title} at ${targetCompany?.name}.`,
        transcript: updatedAnswers,
      });

      setView('done');
      toast.success('Your mark and resume have been sent to HR!');
    }
  };

  if (activeTab === 'candidate-history') {
    const myHistory = candidates.filter(
      (c) => c.email === user.email || c.name === user.name
    );

    return (
      <div className="mx-auto max-w-5xl space-y-6 px-6 py-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef0ff] px-3 py-1 text-xs font-bold text-[#6e6af6]">
            <Sparkles size={12} />
            {user.name}
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#18192b]">
            Application History
          </h1>
        </div>

        {myHistory.length === 0 ? (
          <div className="soft-card p-10 text-center">
            <FileText size={32} className="mx-auto mb-3 text-[#6e6af6]" />
            <div className="text-base font-bold text-[#18192b]">No applications yet</div>
            <p className="mt-1 text-sm text-slate-500">
              Select a role, upload your resume, and complete the MCQ test to see your history here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {myHistory.map((item) => {
              const job = jobs.find((j) => j.id === item.jobId);
              return (
                <div
                  key={item.id}
                  className="soft-card flex flex-wrap items-center justify-between gap-4 p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eef0ff] text-[#6e6af6]">
                      <Briefcase size={20} />
                    </div>
                    <div>
                      <div className="text-base font-bold text-[#18192b]">
                        {job?.title || 'Applied Role'}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        Resume: {item.resumeFile} · Match: {item.matchScore}%
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="tabular-nums rounded-full bg-[#eef0ff] px-3.5 py-1.5 text-xs font-bold text-[#6e6af6]">
                      MCQ Score: {item.interviewScore}%
                    </span>
                    <span
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                        item.recommendation === 'Shortlisted'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {item.recommendation}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-6 py-8">
      {/* VIEW 1: BROWSE ALL OPEN ROLE CARDS */}
      {view === 'browse' && (
        <div className="space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef0ff] px-3 py-1 text-xs font-bold text-[#6e6af6]">
                <Building2 size={12} />
                {targetCompany?.name} Careers
              </span>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#18192b]">
                Open Roles at {targetCompany?.name}
              </h1>
            </div>

            <div className="soft-card flex w-full items-center gap-2.5 px-4 py-2.5 sm:w-80">
              <Search size={15} className="text-slate-400" />
              <input
                type="text"
                value={roleSearch}
                onChange={(e) => setRoleSearch(e.target.value)}
                placeholder="Search role or skill..."
                className="w-full bg-transparent text-sm text-[#18192b] placeholder:text-slate-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Department Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {departments.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setDeptFilter(dept)}
                className={`rounded-2xl px-4 py-2 text-xs font-semibold transition-colors ${
                  deptFilter === dept
                    ? 'bg-[#6e6af6] text-white shadow-sm'
                    : 'bg-white text-slate-600 shadow-2xs hover:bg-[#eef0ff] hover:text-[#6e6af6]'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Role Cards Grid with SpotlightCard */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <SpotlightCard
                key={job.id}
                theme="light"
                spotlightColor="#6e6af6"
                intensity={0.22}
                spotlightSize={240}
                onClick={() => handleOpenRole(job.id)}
                className="group flex cursor-pointer flex-col justify-between transition-transform hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eef0ff] text-[#6e6af6]">
                      <Briefcase size={19} />
                    </div>
                    <span className="rounded-full bg-[#f6f7fc] px-3 py-1 text-[11px] font-semibold text-slate-600">
                      {job.experience}
                    </span>
                  </div>

                  <h2 className="mt-4 text-base font-bold text-[#18192b] group-hover:text-[#6e6af6]">
                    {job.title}
                  </h2>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin size={12} />
                    <span>{job.department} · {job.location}</span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    {job.description}
                  </p>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {job.requiredSkills.slice(0, 4).map((sk) => (
                      <span
                        key={sk}
                        className="rounded-xl bg-[#eef0ff] px-2.5 py-1 text-[11px] font-semibold text-[#6e6af6]"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3.5">
                    <span className="text-xs font-semibold text-slate-400">
                      {job.applicantsCount} applicants
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#6e6af6]">
                      View Role <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: INSIDE THAT COMPANY WORK / ROLE DETAIL */}
      {view === 'detail' && selectedJob && (
        <div className="mx-auto max-w-4xl space-y-5">
          <button
            type="button"
            onClick={() => setView('browse')}
            className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-xs font-semibold text-[#18192b] shadow-xs hover:bg-[#eef0ff]"
          >
            <ArrowLeft size={14} />
            Back to Open Roles
          </button>

          <div className="soft-card p-7 sm:p-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#6e6af6] text-white shadow-sm">
                  <Briefcase size={24} />
                </div>
                <div>
                  <span className="rounded-full bg-[#eef0ff] px-3 py-0.5 text-[11px] font-bold text-[#6e6af6]">
                    {selectedJob.department}
                  </span>
                  <h1 className="mt-1.5 text-2xl font-bold text-[#18192b]">{selectedJob.title}</h1>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Building2 size={13} /> {targetCompany?.name}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={13} /> {selectedJob.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={13} /> {selectedJob.experience}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setView('upload')}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#18192b] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#2a2b44]"
              >
                Apply Now
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="soft-card space-y-4 p-6 md:col-span-2">
              <h2 className="text-base font-bold text-[#18192b]">What You&apos;ll Work On</h2>
              <p className="text-sm leading-relaxed text-slate-600">{selectedJob.description}</p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#6e6af6]" />
                  <span>Collaborate with {selectedJob.department} engineers at {targetCompany?.name}.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#6e6af6]" />
                  <span>Complete a quick AI resume keyword check and 5-question technical MCQ.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#6e6af6]" />
                  <span>Your score and resume go directly to {targetCompany?.hr?.name} (HR Lead).</span>
                </li>
              </ul>
            </div>

            <div className="soft-card flex flex-col justify-between p-6">
              <div>
                <h2 className="mb-3 text-base font-bold text-[#18192b]">Required Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {selectedJob.requiredSkills.map((sk) => (
                    <span
                      key={sk}
                      className="rounded-xl bg-[#eef0ff] px-3 py-1.5 text-xs font-semibold text-[#6e6af6]"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setView('upload')}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6e6af6] py-3 text-xs font-bold text-white hover:bg-[#5c58e6]"
              >
                Next: Upload Resume <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: UPLOAD RESUME */}
      {view === 'upload' && (
        <div className="mx-auto max-w-3xl space-y-5">
          <button
            type="button"
            onClick={() => setView('detail')}
            className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-xs font-semibold text-[#18192b] shadow-xs hover:bg-[#eef0ff]"
          >
            <ArrowLeft size={14} />
            Back to Role Details
          </button>

          <div className="soft-card p-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-[#6e6af6]">Step 1 of 3 · {selectedJob?.title}</span>
                <h2 className="mt-0.5 text-xl font-bold text-[#18192b]">Upload Your Resume</h2>
              </div>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                applyFile(e.dataTransfer.files?.[0]);
              }}
              className={`rounded-3xl border-2 border-dashed p-9 text-center transition-colors ${
                isDragging ? 'border-[#6e6af6] bg-[#eef0ff]' : 'border-[#c7c9f9] bg-[#f8f8ff]'
              }`}
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6e6af6] text-white shadow-sm">
                <Upload size={20} />
              </div>
              <div className="text-sm font-bold text-[#18192b]">
                {fileName || 'Drag & drop your resume to extract keywords'}
              </div>
              <div className="mt-1 text-xs text-slate-500">PDF · DOCX · PNG / JPG (OCR)</div>

              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl bg-[#18192b] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2a2b44]">
                  <FileText size={14} />
                  Choose File
                  <input
                    type="file"
                    accept=".pdf,.docx,.png,.jpg,.jpeg"
                    onChange={(e) => applyFile(e.target.files?.[0])}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={handleUseSampleResume}
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-4 py-2.5 text-xs font-semibold text-[#6e6af6] shadow-xs hover:bg-[#eef0ff]"
                >
                  <Sparkles size={14} />
                  Use Sample Resume
                </button>
              </div>

              {fileType && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700">
                  <CheckCircle2 size={13} />
                  Ready: {fileType} {fileSize && `· ${fileSize}`}
                </div>
              )}
            </div>

            {analysisStage && (
              <div className="mt-4 rounded-2xl bg-[#eef0ff] px-4 py-3 text-xs font-bold text-[#6e6af6]">
                {analysisStage}
              </div>
            )}

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={handleAnalyzeResume}
                disabled={isAnalyzing}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#6e6af6] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#5c58e6] disabled:opacity-50"
              >
                {isAnalyzing ? 'Extracting Keywords...' : 'Extract Keywords & Continue'}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 4: EXTRACTED KEYWORDS & MATCH */}
      {view === 'match' && (
        <div className="mx-auto max-w-4xl space-y-5">
          <div className="soft-card flex flex-wrap items-center justify-between gap-4 p-6">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#eef0ff] px-3 py-1 text-xs font-bold text-[#6e6af6]">
                <Brain size={13} />
                Step 2 of 3 · Extracted Keywords
              </span>
              <h2 className="mt-2 text-xl font-bold text-[#18192b]">{selectedJob?.title}</h2>
            </div>
            <ScoreRing percent={87} label="Keyword Match" color="#10b981" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="soft-card p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase text-slate-400">
                <Sparkles size={14} className="text-[#6e6af6]" />
                Matched Keywords
              </div>
              <div className="flex flex-wrap gap-1.5">
                {extractedProfile.skills.map((s) => (
                  <span key={s} className="rounded-xl bg-[#eef0ff] px-2.5 py-1 text-xs font-semibold text-[#6e6af6]">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="soft-card p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase text-slate-400">
                <GraduationCap size={14} className="text-[#6e6af6]" />
                Experience &amp; Edu
              </div>
              <p className="text-xs font-semibold text-[#18192b]">{extractedProfile.experience}</p>
              <p className="mt-1.5 text-xs text-slate-500">{extractedProfile.education}</p>
            </div>

            <div className="soft-card p-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase text-slate-400">
                <Briefcase size={14} className="text-[#6e6af6]" />
                Projects Found
              </div>
              <ul className="list-disc space-y-1.5 pl-4 text-xs text-slate-600">
                {extractedProfile.projects.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button
              type="button"
              onClick={() => setView('upload')}
              className="rounded-2xl bg-white px-5 py-2.5 text-xs font-semibold text-[#18192b] shadow-xs hover:bg-[#eef0ff]"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setView('mcq')}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#6e6af6] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#5c58e6]"
            >
              Start MCQ Assessment ({MCQ_QUESTIONS_BANK.length} Questions)
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* VIEW 5: TECHNICAL MCQ QUIZ */}
      {view === 'mcq' && (
        <div className="mx-auto max-w-3xl">
          <div className="soft-card p-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef0ff] px-3 py-1 text-xs font-bold text-[#6e6af6]">
                <Zap size={13} />
                Step 3 of 3 · MCQ {questionIndex + 1} of {MCQ_QUESTIONS_BANK.length}
              </span>
              <span className="rounded-full bg-[#f6f7fc] px-3 py-1 text-xs font-bold text-slate-600">
                {currentQuestion.topic} · {currentQuestion.difficulty}
              </span>
            </div>

            <div className="mb-6 h-2 overflow-hidden rounded-full bg-[#eef0ff]">
              <div
                className="h-full rounded-full bg-[#6e6af6] transition-all duration-300"
                style={{ width: `${((questionIndex + 1) / MCQ_QUESTIONS_BANK.length) * 100}%` }}
              />
            </div>

            <h3 className="text-lg font-bold leading-snug text-[#18192b]">
              {currentQuestion.question}
            </h3>

            <div className="mt-5 space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const selected = selectedOption === idx;
                if (activeTab === 'candidate-history') {
    const myHistory = candidates.filter(
      (c) => c.email === user.email || c.name === user.name
    );

    return (
      <div className="mx-auto max-w-5xl space-y-6 px-6 py-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef0ff] px-3 py-1 text-xs font-bold text-[#6e6af6]">
            <Sparkles size={12} />
            {user.name}
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#18192b]">
            Application History
          </h1>
        </div>

        {myHistory.length === 0 ? (
          <div className="soft-card p-10 text-center">
            <FileText size={32} className="mx-auto mb-3 text-[#6e6af6]" />
            <div className="text-base font-bold text-[#18192b]">No applications yet</div>
            <p className="mt-1 text-sm text-slate-500">
              Select a role, upload your resume, and complete the MCQ test to see your history here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {myHistory.map((item) => {
              const job = jobs.find((j) => j.id === item.jobId);
              return (
                <div
                  key={item.id}
                  className="soft-card flex flex-wrap items-center justify-between gap-4 p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eef0ff] text-[#6e6af6]">
                      <Briefcase size={20} />
                    </div>
                    <div>
                      <div className="text-base font-bold text-[#18192b]">
                        {job?.title || 'Applied Role'}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        Resume: {item.resumeFile} · Match: {item.matchScore}%
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="tabular-nums rounded-full bg-[#eef0ff] px-3.5 py-1.5 text-xs font-bold text-[#6e6af6]">
                      MCQ Score: {item.interviewScore}%
                    </span>
                    <span
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                        item.recommendation === 'Shortlisted'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {item.recommendation}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedOption(idx)}
                    className={`flex w-full items-center gap-3 rounded-2xl p-4 text-left text-sm font-medium transition-all ${
                      selected
                        ? 'bg-[#6e6af6] text-white shadow-sm'
                        : 'bg-[#f6f7fc] text-[#18192b] hover:bg-[#eef0ff]'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                        selected ? 'bg-white text-[#6e6af6]' : 'bg-white text-slate-600'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleNextMcq}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#18192b] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2a2b44]"
              >
                {questionIndex + 1 < MCQ_QUESTIONS_BANK.length ? 'Next Question' : 'Submit Assessment'}
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 6: FINAL MARK & SENT TO HR */}
      {view === 'done' && (
        <div className="mx-auto max-w-2xl">
          <div className="soft-card p-9 text-center">
            <div className="mx-auto mb-4 flex justify-center">
              <ScoreRing percent={finalScore} color="#10b981" />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700">
              <CheckCircle2 size={13} />
              Score: {correctCount} / {MCQ_QUESTIONS_BANK.length} Correct
            </span>
            <h2 className="mt-3 text-2xl font-bold text-[#18192b]">
              Your Mark &amp; Resume Were Sent to HR!
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              Your score ({finalScore}%) and resume for <strong>{selectedJob?.title}</strong> have been
              delivered to <strong>{targetCompany?.name}</strong> HR. They will contact you soon.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {onSwitchToHrReview && (
                <button
                  type="button"
                  onClick={() => onSwitchToHrReview(selectedJob.companyId)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#6e6af6] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#5c58e6]"
                >
                  View in HR Dashboard
                  <ArrowRight size={15} />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setView('browse');
                  setQuestionIndex(0);
                  setAnswers([]);
                  setCorrectCount(0);
                  setSelectedOption(null);
                }}
                className="rounded-2xl bg-[#f6f7fc] px-5 py-3 text-sm font-semibold text-[#18192b] hover:bg-[#eef0ff]"
              >
                Browse More Roles
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
