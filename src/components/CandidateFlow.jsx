import { useState } from 'react';
import { toast } from 'sonner';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  FileText,
  Sparkles,
  Upload,
  Zap,
} from 'lucide-react';
import { ADAPTIVE_QUESTIONS_BANK } from '../data/mockData';

const STEPS = ['Upload Resume', 'AI Match', 'Interview', 'Done'];

export default function CandidateFlow({
  user,
  companies,
  jobs,
  onSubmitCandidate,
  onSwitchToHrReview,
}) {
  const [step, setStep] = useState(0);
  const [selectedJobId, setSelectedJobId] = useState(jobs[0]?.id || '');
  const [fileName, setFileName] = useState('');
  const [fileType, setFileType] = useState('');
  const [fileSize, setFileSize] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStage, setAnalysisStage] = useState('');

  const [questionIndex, setQuestionIndex] = useState(0);
  const [difficulty, setDifficulty] = useState('Medium');
  const [answer, setAnswer] = useState('');
  const [transcript, setTranscript] = useState([]);

  const selectedJob = jobs.find((j) => j.id === selectedJobId) || jobs[0];
  const targetCompany = companies.find((c) => c.id === selectedJob?.companyId);

  const extractedProfile = {
    skills: ['React', 'TypeScript', 'Node.js', 'Firebase', 'Tailwind CSS'],
    experience: '3 years · Full-Stack Developer at AppCraft Studio',
    education: 'B.Tech in Computer Science',
    projects: [
      'AI Resume Screener (React + Gemini API)',
      'Real-Time Task Board (Firebase + WebSockets)',
    ],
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
      toast.error('Please upload a resume or use the sample resume.');
      return;
    }
    setIsAnalyzing(true);
    setAnalysisStage(`Extracting text (${fileType})...`);
    setTimeout(() => setAnalysisStage('Matching skills with Gemini AI...'), 350);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisStage('');
      setStep(1);
      toast.success('Resume matched');
    }, 800);
  };

  const currentQuestion = ADAPTIVE_QUESTIONS_BANK[questionIndex];

  const handleSubmitAnswer = () => {
    if (answer.trim().length < 15) {
      toast.error('Please enter at least 15 characters.');
      return;
    }

    const wordCount = answer.trim().split(/\s+/).length;
    const nextDifficulty = wordCount > 22 ? 'Hard' : wordCount < 10 ? 'Easy' : 'Medium';
    const aiScore = wordCount > 22 ? 90 : wordCount > 14 ? 82 : 71;

    const updatedTranscript = [
      ...transcript,
      {
        difficulty,
        topic: currentQuestion.topic,
        question: currentQuestion.question,
        answer: answer.trim(),
        aiScore,
      },
    ];

    setTranscript(updatedTranscript);
    setAnswer('');

    if (questionIndex + 1 < ADAPTIVE_QUESTIONS_BANK.length) {
      setDifficulty(nextDifficulty);
      setQuestionIndex(questionIndex + 1);
      toast.info(`Difficulty adjusted to ${nextDifficulty}`);
    } else {
      const avgScore = Math.round(
        updatedTranscript.reduce((acc, item) => acc + item.aiScore, 0) / updatedTranscript.length
      );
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
        interviewScore: avgScore,
        recommendation: avgScore >= 85 ? 'Shortlisted' : 'Pending Review',
        status: 'Completed',
        extractedProfile,
        skillScores: [
          { skill: 'React & Frontend', score: Math.min(96, avgScore + 4) },
          { skill: 'System & State', score: avgScore },
          { skill: 'Problem Solving', score: Math.max(70, avgScore - 3) },
        ],
        explanation: `${user.name} completed the adaptive pre-screening for ${selectedJob.title} at ${targetCompany?.name}.`,
        transcript: updatedTranscript,
      });
      setStep(3);
      toast.success('Assessment complete!');
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      {/* Compact Stepper */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-3.5 shadow-xs">
        {STEPS.map((label, idx) => {
          const active = idx === step;
          const done = idx < step;
          return (
            <div key={label} className="flex items-center gap-2">
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                  done
                    ? 'bg-emerald-600 text-white'
                    : active
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {done ? '✓' : idx + 1}
              </div>
              <span
                className={`text-xs font-semibold ${
                  active ? 'text-slate-900' : 'text-slate-400'
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Step 0: Upload */}
      {step === 0 && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Select Role &amp; Upload Resume</h2>
          <p className="mt-1 text-sm text-slate-500">PDF, DOCX, or Image (OCR) supported.</p>

          <div className="mt-5">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {jobs.map((job) => {
                const active = selectedJobId === job.id;
                return (
                  <button
                    key={job.id}
                    type="button"
                    onClick={() => setSelectedJobId(job.id)}
                    className={`rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? 'border-indigo-600 bg-indigo-50/70'
                        : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100/70'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-900">{job.title}</div>
                    <div className="mt-1 text-[11px] text-slate-500">{job.experience}</div>
                  </button>
                );
              })}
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
            className={`mt-5 rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
              isDragging ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-300 bg-slate-50/60'
            }`}
          >
            <Upload size={26} className="mx-auto mb-2 text-indigo-600" />
            <div className="text-sm font-semibold text-slate-900">
              {fileName || 'Drop resume here or browse'}
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2.5">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Sparkles size={14} className="text-indigo-600" />
                Use Sample
              </button>
            </div>
            {fileType && (
              <div className="mt-3 text-xs font-medium text-emerald-700">
                Ready: {fileType} {fileSize && `· ${fileSize}`}
              </div>
            )}
          </div>

          {analysisStage && (
            <div className="mt-4 rounded-xl bg-indigo-50 px-4 py-2.5 text-xs font-semibold text-indigo-700">
              {analysisStage}
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={handleAnalyzeResume}
              disabled={isAnalyzing}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze & Match'}
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Step 1: AI Match */}
      {step === 1 && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-600">
                <Brain size={12} />
                AI Match
              </span>
              <h2 className="mt-1.5 text-lg font-bold text-slate-900">{selectedJob?.title}</h2>
            </div>
            <div className="rounded-xl bg-emerald-50 px-4 py-2 text-center">
              <div className="text-[11px] font-semibold text-emerald-700">Match Score</div>
              <div className="tabular-nums text-2xl font-bold text-emerald-700">87%</div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4">
              <div className="mb-2 text-[11px] font-bold uppercase text-slate-400">Skills</div>
              <div className="flex flex-wrap gap-1.5">
                {extractedProfile.skills.map((s) => (
                  <span key={s} className="rounded-md bg-white px-2.5 py-1 text-xs font-medium text-slate-700 shadow-2xs">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <div className="mb-2 text-[11px] font-bold uppercase text-slate-400">Projects</div>
              <ul className="list-disc space-y-1 pl-4 text-xs text-slate-600">
                {extractedProfile.projects.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex justify-between">
            <button
              type="button"
              onClick={() => setStep(0)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Start Interview
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Adaptive Interview */}
      {step === 2 && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
              <Zap size={12} />
              Question {questionIndex + 1} / {ADAPTIVE_QUESTIONS_BANK.length}
            </span>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
              Difficulty: {difficulty}
            </span>
          </div>

          <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full bg-indigo-600 transition-all"
              style={{ width: `${((questionIndex + 1) / ADAPTIVE_QUESTIONS_BANK.length) * 100}%` }}
            />
          </div>

          <h3 className="text-base font-bold text-slate-900">{currentQuestion.question}</h3>

          <textarea
            rows={5}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Write your technical answer..."
            className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
          />

          <div className="mt-4 flex items-center justify-between">
            <span className="tabular-nums text-xs text-slate-500">
              {answer.trim() ? answer.trim().split(/\s+/).length : 0} words
            </span>
            <button
              type="button"
              onClick={handleSubmitAnswer}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              {questionIndex + 1 < ADAPTIVE_QUESTIONS_BANK.length ? 'Next Question' : 'Finish'}
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Done */}
      {step === 3 && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-10 text-center shadow-sm">
          <CheckCircle2 size={42} className="mx-auto mb-3 text-emerald-600" />
          <h2 className="text-xl font-bold text-slate-900">Assessment Completed</h2>
          <p className="mt-1 text-sm text-slate-500">
            Results shared with {targetCompany?.name}.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {onSwitchToHrReview && (
              <button
                type="button"
                onClick={() => onSwitchToHrReview(selectedJob.companyId)}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                View in HR Dashboard
                <ArrowRight size={15} />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setQuestionIndex(0);
                setTranscript([]);
                setDifficulty('Medium');
              }}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              New Application
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
