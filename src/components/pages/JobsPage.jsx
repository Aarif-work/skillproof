import { useState } from 'react';
import { toast } from 'sonner';
import { Briefcase, Plus, Users, X } from 'lucide-react';
import SpotlightCard from '../SpotlightCard';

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
    toast.success(`Created "${title.trim()}"`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#18192b]">Job Postings</h1>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#18192b] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2a2b44]"
        >
          <Plus size={15} />
          Add new job
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {companyJobs.map((job) => (
          <SpotlightCard
            key={job.id}
            theme="light"
            spotlightColor="#6e6af6"
            intensity={0.2}
            spotlightSize={240}
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold text-[#18192b]">{job.title}</h2>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      job.status === 'Closed'
                        ? 'bg-slate-100 text-slate-600'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {job.status || 'Active'}
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {job.department} · {job.experience} · {job.difficulty || 'Medium'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleJobStatus(job.id)}
                className="rounded-xl bg-[#f6f7fc] px-3 py-1.5 text-xs font-semibold text-[#18192b] hover:bg-[#eef0ff] hover:text-[#6e6af6]"
              >
                {job.status === 'Closed' ? 'Reopen' : 'Close'}
              </button>
            </div>

            <p className="mb-4 text-sm text-slate-600">{job.description}</p>

            <div className="mb-4 flex flex-wrap gap-1.5">
              {job.requiredSkills.map((sk) => (
                <span key={sk} className="rounded-xl bg-[#eef0ff] px-3 py-1 text-xs font-semibold text-[#6e6af6]">
                  {sk}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-bold text-[#18192b]">
                <Users size={14} className="text-[#6e6af6]" />
                {job.applicantsCount} Applicants
              </span>
              <span>{job.createdBy}</span>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18192b]/35 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-base font-bold text-[#18192b]">
                <Briefcase size={18} className="text-[#6e6af6]" />
                New Job Posting
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f6f7fc] text-[#18192b]"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <input
                type="text"
                placeholder="Job Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-2xl bg-[#f6f7fc] px-4 py-3 text-sm focus:bg-[#eef0ff]/50 focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Department"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="rounded-2xl bg-[#f6f7fc] px-4 py-3 text-sm focus:bg-[#eef0ff]/50 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="rounded-2xl bg-[#f6f7fc] px-4 py-3 text-sm focus:bg-[#eef0ff]/50 focus:outline-none"
                />
              </div>
              <input
                type="text"
                placeholder="Required Skills (comma separated)"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="w-full rounded-2xl bg-[#f6f7fc] px-4 py-3 text-sm focus:bg-[#eef0ff]/50 focus:outline-none"
              />
              <div className="grid grid-cols-3 gap-2">
                {['Easy', 'Medium', 'Hard'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setDifficulty(lvl)}
                    className={`rounded-2xl py-2 text-xs font-bold transition-colors ${
                      difficulty === lvl
                        ? 'bg-[#6e6af6] text-white'
                        : 'bg-[#f6f7fc] text-slate-600 hover:bg-[#eef0ff]'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
              <textarea
                rows={3}
                placeholder="Job Description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-2xl bg-[#f6f7fc] px-4 py-3 text-sm focus:bg-[#eef0ff]/50 focus:outline-none"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-2xl bg-[#f6f7fc] px-5 py-2.5 text-xs font-semibold text-[#18192b]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-[#18192b] px-5 py-2.5 text-xs font-semibold text-white"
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
