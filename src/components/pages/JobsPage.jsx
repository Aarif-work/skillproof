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
    toast.success(`Created "${title.trim()}"`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-medium tracking-[-0.03em] text-[#141518]">
          Job <span className="font-bold">Postings</span>
        </h1>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#141518] px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
        >
          <Plus size={15} />
          Create Job
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {companyJobs.map((job, idx) => (
          <div
            key={job.id}
            className={`rounded-3xl p-6 ${idx === 0 ? 'bg-[#e8ff70]' : 'bg-[#eceee9]'}`}
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold text-[#141518]">{job.title}</h2>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      job.status === 'Closed'
                        ? 'bg-white/60 text-zinc-600'
                        : 'bg-[#141518] text-white'
                    }`}
                  >
                    {job.status || 'Active'}
                  </span>
                </div>
                <div className="mt-1 text-xs text-zinc-600">
                  {job.department} · {job.experience} · {job.difficulty || 'Medium'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleJobStatus(job.id)}
                className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#141518] hover:bg-[#141518] hover:text-white"
              >
                {job.status === 'Closed' ? 'Reopen' : 'Close'}
              </button>
            </div>

            <p className="mb-4 text-sm text-zinc-700">{job.description}</p>

            <div className="mb-4 flex flex-wrap gap-1.5">
              {job.requiredSkills.map((sk) => (
                <span key={sk} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#141518]">
                  {sk}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-black/10 pt-3 text-xs text-zinc-700">
              <span className="inline-flex items-center gap-1.5 font-bold">
                <Users size={14} />
                {job.applicantsCount} Applicants
              </span>
              <span>{job.createdBy}</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-base font-bold text-[#141518]">
                <Briefcase size={18} />
                New Job Posting
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f6f3] text-[#141518]"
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
                className="w-full rounded-2xl bg-[#f5f6f3] px-4 py-3 text-sm focus:bg-[#eceee9] focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Department"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="rounded-2xl bg-[#f5f6f3] px-4 py-3 text-sm focus:bg-[#eceee9] focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="rounded-2xl bg-[#f5f6f3] px-4 py-3 text-sm focus:bg-[#eceee9] focus:outline-none"
                />
              </div>
              <input
                type="text"
                placeholder="Required Skills (comma separated)"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="w-full rounded-2xl bg-[#f5f6f3] px-4 py-3 text-sm focus:bg-[#eceee9] focus:outline-none"
              />
              <div className="grid grid-cols-3 gap-2">
                {['Easy', 'Medium', 'Hard'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setDifficulty(lvl)}
                    className={`rounded-full py-2 text-xs font-bold transition-colors ${
                      difficulty === lvl
                        ? 'bg-[#141518] text-white'
                        : 'bg-[#f5f6f3] text-zinc-600 hover:bg-[#eceee9]'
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
                className="w-full rounded-2xl bg-[#f5f6f3] px-4 py-3 text-sm focus:bg-[#eceee9] focus:outline-none"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-full bg-[#f5f6f3] px-5 py-2.5 text-xs font-semibold text-[#141518]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#141518] px-5 py-2.5 text-xs font-semibold text-white"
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
