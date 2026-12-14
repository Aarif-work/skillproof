import { useState } from 'react';
import { toast } from 'sonner';
import { CheckCircle2, FileText, Loader2, Sparkles, Upload } from 'lucide-react';

const AI_STAGES = [
  'Resume uploaded',
  'Text extracted',
  'Skills identified',
  'Job requirements matched',
  'Analysis completed',
];

export default function ScreeningPage({ activeCompany, jobs }) {
  const companyJobs = jobs.filter((j) => j.companyId === activeCompany?.id);
  const [selectedJobId, setSelectedJobId] = useState(companyJobs[0]?.id || '');
  const [isDragging, setIsDragging] = useState(false);
  const [queue, setQueue] = useState([
    {
      id: 'res-1',
      fileName: 'Ananya_Sharma_React.pdf',
      type: 'PDF.js',
      stageIndex: 4,
      matchScore: 92,
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    },
    {
      id: 'res-2',
      fileName: 'Vikram_Patel_FullStack.docx',
      type: 'Mammoth.js',
      stageIndex: 4,
      matchScore: 81,
      skills: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    },
  ]);

  const processFiles = (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;

    files.forEach((file) => {
      const ext = file.name.split('.').pop().toUpperCase();
      const parser = ext === 'DOCX' ? 'Mammoth.js' : ['PNG', 'JPG', 'JPEG'].includes(ext) ? 'Tesseract OCR' : 'PDF.js';
      const id = `res-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

      setQueue((prev) => [
        {
          id,
          fileName: file.name,
          type: parser,
          stageIndex: 0,
          matchScore: null,
          skills: [],
        },
        ...prev,
      ]);

      [1, 2, 3, 4].forEach((stepIdx, i) => {
        setTimeout(() => {
          setQueue((prev) =>
            prev.map((item) =>
              item.id === id
                ? {
                    ...item,
                    stageIndex: stepIdx,
                    matchScore: stepIdx === 4 ? 86 : null,
                    skills: stepIdx >= 2 ? ['React', 'TypeScript', 'REST APIs', 'Git'] : item.skills,
                  }
                : item
            )
          );
          if (stepIdx === 4) {
            toast.success(`Analysis completed for ${file.name}`);
          }
        }, (i + 1) * 450);
      });
    });
  };

  const handleLoadSampleBatch = () => {
    processFiles([
      { name: 'Priya_Menon_Frontend.pdf' },
      { name: 'Karan_Joshi_Scan.png' },
    ]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Resume Screening</h1>
      </div>

      {/* Upload & Job Role Card */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="mb-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Target Job Role
          </div>
          <div className="flex flex-wrap gap-2">
            {companyJobs.map((j) => (
              <button
                key={j.id}
                type="button"
                onClick={() => setSelectedJobId(j.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selectedJobId === j.id
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {j.title}
              </button>
            ))}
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
            processFiles(e.dataTransfer.files);
          }}
          className={`rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
            isDragging ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-300 bg-slate-50/60'
          }`}
        >
          <Upload size={28} className="mx-auto mb-2 text-indigo-600" />
          <div className="text-sm font-semibold text-slate-900">
            Drag &amp; drop multiple resumes here, or browse files
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Supports PDF (PDF.js), DOCX (Mammoth.js), and PNG/JPG (Tesseract OCR)
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            <label className="cursor-pointer rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700">
              Select Files
              <input
                type="file"
                multiple
                accept=".pdf,.docx,.png,.jpg,.jpeg"
                onChange={(e) => processFiles(e.target.files)}
                className="hidden"
              />
            </label>
            <button
              type="button"
              onClick={handleLoadSampleBatch}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Sparkles size={14} className="text-indigo-600" />
              Simulate Batch Upload
            </button>
          </div>
        </div>
      </div>

      {/* Processing Queue */}
      <div className="space-y-4">
        {queue.map((item) => (
          <div key={item.id} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <FileText size={18} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{item.fileName}</div>
                  <div className="text-xs text-slate-500">Parser: {item.type}</div>
                </div>
              </div>

              {item.matchScore !== null ? (
                <span className="tabular-nums rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  {item.matchScore}% Job Match
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                  <Loader2 size={13} className="animate-spin" />
                  Processing...
                </span>
              )}
            </div>

            {/* 5 AI Stages */}
            <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {AI_STAGES.map((stage, idx) => {
                const done = idx <= item.stageIndex;
                return (
                  <div
                    key={stage}
                    className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-[11px] font-medium ${
                      done ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-50 text-slate-400'
                    }`}
                  >
                    <CheckCircle2 size={13} className={done ? 'text-indigo-600' : 'text-slate-300'} />
                    <span className="truncate">{stage}</span>
                  </div>
                );
              })}
            </div>

            {item.skills.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-xs font-medium text-slate-500">Extracted Skills:</span>
                {item.skills.map((sk) => (
                  <span key={sk} className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    {sk}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
