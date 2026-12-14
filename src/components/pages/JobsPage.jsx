import { useState } from 'react';
import { toast } from 'sonner';
import { Briefcase, Plus, Users, X } from 'lucide-react';

export default function JobsPage({ user, activeCompany, jobs, onAddJob, onToggleJobStatus }) {
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState('Engineering');
  const [experience, setExperience] = useState('2–4 years');
  const [skills, setSkills] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [description, setDescription] = useState('');

  const companyJobs = jobs.filter((j) => j.companyId === activeCompany?.id);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !skills.trim()) {
      toast.error('Please enter a job title and required skills.');
      return;
    }
    const skillList = skills.split(',').map((s) => s.trim()).filter(Boolean);
    const weight = Math.round(100 / Math.max(1, skillList.length));
    const skillWeights = {};
    skillList.forEach((s) => {
      skillWeights[s] = weight;
    });

    onAddJob({
      id: `job-${Date.now()}`,
      companyId: activeCompany.id,
      title: title.trim(),
      department,
      location: 'Remote / Hybrid',
      experience,
      requiredSkills: skillList,
      skillWeights,
      difficulty,
      status: 'Active',
      description: description.trim() || `Pre-screening role created by ${user.name}.`,
      applicantsCount: 0,
      createdBy: user.name,
    });
    setTitle('');
    setSkills('');
    setDescription('');
    setShowModal(false);
    toast.success(`Created job posting "${title.trim()}"`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Job Postings</h1>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 self-start rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
        >
          <Plus size={16} />
          Create Job
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {companyJobs.map((job) => (
          <div key={job.id} className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-slate-900">{job.title}</h2>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      job.status === 'Closed'
                        ? 'bg-slate-100 text-slate-600'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {job.status || 'Active'}
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {job.department} · {job.experience} · Difficulty: <span className="font-semibold text-slate-700">{job.difficulty || 'Medium'}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleJobStatus(job.id)}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                {job.status === 'Closed' ? 'Reopen' : 'Close'}
              </button>
            </div>

            <p className="mb-4 text-sm text-slate-600">{job.description}</p>

            <div className="mb-4 flex flex-wrap gap-1.5">
              {job.requiredSkills.map((sk) => (
                <span key={sk} className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
                  {sk}
                  {job.skillWeights?.[sk] ? ` (${job.skillWeights[sk]}%)` : ''}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                <Users size={14} className="text-indigo-600" />
                {job.applicantsCount} Applicants
              </span>
              <span>Created by {job.createdBy}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Create Job Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-base font-bold text-slate-900">
                <Briefcase size={18} className="text-indigo-600" />
                Create New Job Posting
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <input
                type="text"
                placeholder="Job Title (e.g. Senior Python Engineer)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Department"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Experience Level"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <input
                type="text"
                placeholder="Required Skills (comma separated: Python, FastAPI, SQL)"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
              <div>
                <div className="mb-1.5 text-xs font-semibold text-slate-600">Assessment Difficulty</div>
                <div className="grid grid-cols-3 gap-2">
                  {['Easy', 'Medium', 'Hard'].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setDifficulty(lvl)}
                      className={`rounded-xl border py-2 text-xs font-semibold transition-colors ${
                        difficulty === lvl
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                rows={3}
                placeholder="Job Description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                >
                  Publish Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
