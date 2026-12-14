import { useState } from 'react';
import { toast } from 'sonner';
import { CheckCircle2, FileText, Loader2, Sparkles, Upload } from 'lucide-react';

const AI_STAGES = [
  'Resume uploaded',
  'Text extracted',
  'Skills identified',
  'Job matched',
  'Completed',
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
        { id, fileName: file.name, type: parser, stageIndex: 0, matchScore: null, skills: [] },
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
          if (stepIdx === 4) toast.success(`Completed ${file.name}`);
        }, (i + 1) * 450);
      });
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-[#18192b]">Resume Screening</h1>

      <div className="soft-card p-6">
        <div className="mb-4 flex flex-wrap gap-2">
          {companyJobs.map((j) => (
            <button
              key={j.id}
              type="button"
              onClick={() => setSelectedJobId(j.id)}
              className={`rounded-2xl px-4 py-2 text-xs font-semibold transition-colors ${
                selectedJobId === j.id
                  ? 'bg-[#6e6af6] text-white'
                  : 'bg-[#f6f7fc] text-[#18192b] hover:bg-[#eef0ff]'
              }`}
            >
              {j.title}
            </button>
          ))}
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
          className={`rounded-3xl border-2 border-dashed p-8 text-center transition-colors ${
            isDragging ? 'border-[#6e6af6] bg-[#eef0ff]' : 'border-[#c7c9f9] bg-[#f8f8ff]'
          }`}
        >
          <Upload size={26} className="mx-auto mb-2 text-[#6e6af6]" />
          <div className="text-sm font-bold text-[#18192b]">
            Drop PDF, DOCX, or Image resumes here
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            <label className="cursor-pointer rounded-2xl bg-[#18192b] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2a2b44]">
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
              onClick={() =>
                processFiles([{ name: 'Priya_Menon_Frontend.pdf' }, { name: 'Karan_Joshi_Scan.png' }])
              }
              className="inline-flex items-center gap-1.5 rounded-2xl bg-[#6e6af6] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5c58e6]"
            >
              <Sparkles size={14} />
              Simulate Batch
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {queue.map((item) => (
          <div key={item.id} className="soft-card p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#eef0ff] text-[#6e6af6]">
                  <FileText size={17} />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#18192b]">{item.fileName}</div>
                  <div className="text-xs text-slate-500">{item.type}</div>
                </div>
              </div>

              {item.matchScore !== null ? (
                <span className="tabular-nums rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700">
                  {item.matchScore}% Match
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef0ff] px-3.5 py-1 text-xs font-semibold text-[#6e6af6]">
                  <Loader2 size={13} className="animate-spin" />
                  Processing
                </span>
              )}
            </div>

            <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {AI_STAGES.map((stage, idx) => {
                const done = idx <= item.stageIndex;
                return (
                  <div
                    key={stage}
                    className={`flex items-center gap-1.5 rounded-2xl px-3 py-1.5 text-[11px] font-semibold ${
                      done ? 'bg-[#6e6af6] text-white' : 'bg-[#f6f7fc] text-slate-400'
                    }`}
                  >
                    <CheckCircle2 size={12} className={done ? 'text-white' : 'text-slate-300'} />
                    <span className="truncate">{stage}</span>
                  </div>
                );
              })}
            </div>

            {item.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {item.skills.map((sk) => (
                  <span key={sk} className="rounded-xl bg-[#eef0ff] px-3 py-1 text-xs font-semibold text-[#6e6af6]">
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
