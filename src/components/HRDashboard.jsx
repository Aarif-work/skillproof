import { useState } from 'react';
import { toast } from 'sonner';
import {
  Briefcase,
  Building2,
  FileText,
  Plus,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';

export default function HRDashboard({
  user,
  companies,
  activeCompanyId,
  jobs,
  candidates,
  onAddJob,
  onAddHrMember,
  onAddCompany,
}) {
  const [activeTab, setActiveTab] = useState('candidates');
  const [selectedCandidateId, setSelectedCandidateId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [recFilter, setRecFilter] = useState('All');

  // New Company Form
  const [newCompName, setNewCompName] = useState('');
  const [newCompIndustry, setNewCompIndustry] = useState('');

  // New Job Form
  const [jobTitle, setJobTitle] = useState('');
  const [jobSkills, setJobSkills] = useState('');
  const [jobLocation, setJobLocation] = useState('Remote');

  // New HR Member Form
  const [newHrName, setNewHrName] = useState('');
  const [newHrEmail, setNewHrEmail] = useState('');
  const [newHrRole, setNewHrRole] = useState('Technical Recruiter');

  const activeCompany = companies.find((c) => c.id === activeCompanyId) || companies[0];
  const companyJobs = jobs.filter((j) => j.companyId === activeCompany.id);
  const companyCandidates = candidates.filter((c) => c.companyId === activeCompany.id);
  const filteredCandidates = companyCandidates.filter((c) => {
    const matchesSearch =
      !searchQuery.trim() ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.extractedProfile?.skills?.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesRec = recFilter === 'All' || c.recommendation === recFilter;
    return matchesSearch && matchesRec;
  });

  const selectedCandidate =
    filteredCandidates.find((c) => c.id === selectedCandidateId) || filteredCandidates[0] || null;

  const avgMatch = companyCandidates.length
    ? Math.round(companyCandidates.reduce((a, c) => a + c.matchScore, 0) / companyCandidates.length)
    : 0;
  const strongHires = companyCandidates.filter((c) => c.recommendation === 'Strong Hire').length;

  const handleCreateJob = (e) => {
    e.preventDefault();
    if (!jobTitle.trim() || !jobSkills.trim()) {
      toast.error('Please enter a job title and required skills.');
      return;
    }
    onAddJob({
      id: `job-${Date.now()}`,
      companyId: activeCompany.id,
      title: jobTitle.trim(),
      department: 'Engineering',
      location: jobLocation,
      experience: '2–5 years',
      requiredSkills: jobSkills.split(',').map((s) => s.trim()).filter(Boolean),
      description: `Pre-screening role created by ${user.name} at ${activeCompany.name}.`,
      applicantsCount: 0,
      createdBy: user.name,
    });
    setJobTitle('');
    setJobSkills('');
    toast.success(`Job posted for ${activeCompany.name}`);
  };

  const handleInviteHr = (e) => {
    e.preventDefault();
    if (!newHrName.trim() || !newHrEmail.trim()) {
      toast.error('Please enter name and email.');
      return;
    }
    onAddHrMember(activeCompany.id, {
      id: `hr-${Date.now()}`,
      name: newHrName.trim(),
      email: newHrEmail.trim(),
      role: newHrRole,
    });
    setNewHrName('');
    setNewHrEmail('');
    toast.success(`Added ${newHrName} to ${activeCompany.name} HR team`);
  };

  const handleCreateCompany = (e) => {
    e.preventDefault();
    if (!newCompName.trim() || !newCompIndustry.trim()) {
      toast.error('Please enter company name and industry.');
      return;
    }
    onAddCompany({
      id: `comp-${Date.now()}`,
      name: newCompName.trim(),
      industry: newCompIndustry.trim(),
      plan: 'Enterprise',
      hrTeam: [
        {
          id: `hr-${Date.now()}`,
          name: user.name,
          email: user.email,
          role: 'Workspace Admin',
        },
      ],
    });
    setNewCompName('');
    setNewCompIndustry('');
    toast.success(`Created & switched to ${newCompName.trim()}`);
  };

  return (
    <div className="animate-enter" style={{ maxWidth: 1200, margin: '28px auto', padding: '0 24px' }}>
      {/* Company Workspace Header */}
      <div
        className="card"
        style={{
          padding: '20px 24px',
          marginBottom: 22,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{activeCompany.name}</h1>
            <span className="badge badge-blue">{activeCompany.plan} Plan</span>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-subtle)', margin: 0 }}>
            {activeCompany.industry} · {activeCompany.hrTeam.length} HR Team Members ·{' '}
            {companyJobs.length} Active Jobs
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { id: 'candidates', label: 'Candidate Pipeline', icon: Users },
            { id: 'jobs', label: 'Job Postings', icon: Briefcase },
            { id: 'team', label: 'HR Team & Multi-Company', icon: Building2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={active ? 'btn-primary' : 'btn-secondary'}
                style={{ padding: '8px 14px', fontSize: 13 }}
              >
                <Icon size={15} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 14,
          marginBottom: 22,
        }}
      >
        {[
          { label: 'Pre-Screened Candidates', value: companyCandidates.length, sub: 'In pipeline' },
          { label: 'Avg Resume Match', value: `${avgMatch}%`, sub: 'Against job skills' },
          { label: 'Strong Hire Signals', value: strongHires, sub: 'AI recommended' },
          { label: 'Active Job Roles', value: companyJobs.length, sub: `${activeCompany.hrTeam.length} HR reviewers` },
        ].map((kpi) => (
          <div key={kpi.label} className="card" style={{ padding: '16px 20px' }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-subtle)', marginBottom: 6 }}>
              {kpi.label}
            </div>
            <div className="tabular-nums" style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }}>
              {kpi.value}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* TAB 1: Candidate Pipeline */}
      {activeTab === 'candidates' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 380px) 1fr', gap: 20, alignItems: 'start' }}>
          <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-subtle)', padding: '4px 4px 0' }}>
              PRE-SCREENED CANDIDATES ({filteredCandidates.length})
            </div>

            <div style={{ position: 'relative' }}>
              <Search size={14} color="var(--text-subtle)" style={{ position: 'absolute', left: 10, top: 11 }} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name or skill..."
                style={{
                  width: '100%',
                  padding: '8px 10px 8px 30px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  fontSize: 13,
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: 6 }}>
              {['All', 'Strong Hire', 'Consider'].map((f) => (
                <button
                  key={f}
                  onClick={() => setRecFilter(f)}
                  className={recFilter === f ? 'badge badge-blue' : 'badge badge-slate'}
                  style={{ cursor: 'pointer', padding: '4px 10px' }}
                >
                  {f}
                </button>
              ))}
            </div>

            {filteredCandidates.length === 0 ? (
              <div style={{ padding: 24, textAlign: 'center', fontSize: 13, color: 'var(--text-subtle)' }}>
                No matching candidates for {activeCompany.name}.
              </div>
            ) : (
              filteredCandidates.map((cand) => {
                const isSelected = selectedCandidate?.id === cand.id;
                const job = jobs.find((j) => j.id === cand.jobId);
                return (
                  <button
                    key={cand.id}
                    onClick={() => setSelectedCandidateId(cand.id)}
                    style={{
                      textAlign: 'left',
                      padding: 12,
                      borderRadius: 'var(--radius-md)',
                      border: `1px solid ${isSelected ? 'var(--primary)' : 'var(--border)'}`,
                      background: isSelected ? 'var(--primary-soft)' : 'var(--surface)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: '50%',
                          background: isSelected ? 'var(--primary)' : 'var(--surface-subtle)',
                          color: isSelected ? '#fff' : 'var(--text)',
                          fontSize: 12,
                          fontWeight: 700,
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {cand.avatar}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{cand.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-subtle)' }}>{job?.title}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="tabular-nums" style={{ fontWeight: 700, fontSize: 15, color: 'var(--primary)' }}>
                        {cand.interviewScore}%
                      </div>
                      <span
                        className={`badge ${
                          cand.recommendation === 'Strong Hire' ? 'badge-green' : 'badge-amber'
                        }`}
                        style={{ fontSize: 11 }}
                      >
                        {cand.recommendation}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Candidate Detail & Explainable AI */}
          {selectedCandidate && (
            <div className="card animate-enter" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
                <div>
                  <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 4px' }}>
                    {selectedCandidate.name}
                  </h2>
                  <div style={{ fontSize: 13, color: 'var(--text-subtle)' }}>
                    {selectedCandidate.email} · <FileText size={13} style={{ verticalAlign: 'middle' }} />{' '}
                    {selectedCandidate.resumeFile}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <div style={{ textAlign: 'center', padding: '8px 14px', background: 'var(--bg)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ fontSize: 11, color: 'var(--text-subtle)' }}>Resume Match</div>
                    <div className="tabular-nums" style={{ fontSize: 18, fontWeight: 700 }}>
                      {selectedCandidate.matchScore}%
                    </div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '8px 14px', background: 'var(--success-soft)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ fontSize: 11, color: 'var(--success)' }}>AI Interview</div>
                    <div className="tabular-nums" style={{ fontSize: 18, fontWeight: 700, color: 'var(--success)' }}>
                      {selectedCandidate.interviewScore}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Explainable AI Summary */}
              <div
                style={{
                  padding: 16,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--primary-soft)',
                  marginBottom: 20,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13, color: 'var(--primary)', marginBottom: 6 }}>
                  <Sparkles size={15} />
                  Explainable AI Evaluation
                </div>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--text)' }}>
                  {selectedCandidate.explanation}
                </p>
              </div>

              {/* Skill-wise Breakdown */}
              <h3 style={{ fontSize: 14, fontWeight: 600, margin: '0 0 12px' }}>Skill-Wise Verification</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 22 }}>
                {selectedCandidate.skillScores.map((s) => (
                  <div key={s.skill} style={{ padding: 12, border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 500, marginBottom: 6 }}>
                      <span>{s.skill}</span>
                      <span className="tabular-nums" style={{ fontWeight: 700 }}>{s.score}%</span>
                    </div>
                    <div style={{ height: 6, background: 'var(--surface-subtle)', borderRadius: 999, overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${s.score}%`,
                          height: '100%',
                          background: s.score >= 85 ? 'var(--success)' : 'var(--primary)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Transcript */}
              {selectedCandidate.transcript.length > 0 && (
                <>
                  <h3 style={{ fontSize: 14, fontWeight: 600, margin: '0 0 10px' }}>
                    Adaptive Interview Transcript
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {selectedCandidate.transcript.map((item, idx) => (
                      <div key={idx} style={{ padding: 14, background: 'var(--bg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                          <span className="badge badge-slate">{item.topic}</span>
                          <span className="badge badge-blue">{item.difficulty} · Score {item.aiScore}%</span>
                        </div>
                        <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 6 }}>{item.question}</div>
                        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{item.answer}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Job Postings */}
      {activeTab === 'jobs' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20, alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {companyJobs.map((job) => (
              <div key={job.id} className="card" style={{ padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <div>
                    <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 4px' }}>{job.title}</h3>
                    <div style={{ fontSize: 13, color: 'var(--text-subtle)' }}>
                      {job.department} · {job.location} · Posted by {job.createdBy}
                    </div>
                  </div>
                  <span className="badge badge-blue">{job.experience}</span>
                </div>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: '0 0 12px' }}>{job.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {job.requiredSkills.map((sk) => (
                    <span key={sk} className="badge badge-slate">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <form className="card" onSubmit={handleCreateJob} style={{ padding: 20 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 14px' }}>Post New Role</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input
                type="text"
                placeholder="Job Title (e.g. Backend Engineer)"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                style={{ padding: 10, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontSize: 14 }}
              />
              <input
                type="text"
                placeholder="Required Skills (comma separated)"
                value={jobSkills}
                onChange={(e) => setJobSkills(e.target.value)}
                style={{ padding: 10, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontSize: 14 }}
              />
              <input
                type="text"
                placeholder="Location"
                value={jobLocation}
                onChange={(e) => setJobLocation(e.target.value)}
                style={{ padding: 10, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontSize: 14 }}
              />
              <button type="submit" className="btn-primary">
                <Plus size={16} />
                Create Job Posting
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 3: HR Team & Multi-Company */}
      {activeTab === 'team' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20, alignItems: 'start' }}>
          <div className="card" style={{ padding: 20 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 14px' }}>
              HR Team at {activeCompany.name}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {activeCompany.hrTeam.map((hr) => (
                <div
                  key={hr.id}
                  style={{
                    padding: 12,
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{hr.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-subtle)' }}>{hr.email}</div>
                  </div>
                  <span className="badge badge-slate">{hr.role}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <form className="card" onSubmit={handleInviteHr} style={{ padding: 20 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 14px' }}>Add HR Team Member</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={newHrName}
                  onChange={(e) => setNewHrName(e.target.value)}
                  style={{ padding: 10, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontSize: 14 }}
                />
                <input
                  type="email"
                  placeholder="Work Email"
                  value={newHrEmail}
                  onChange={(e) => setNewHrEmail(e.target.value)}
                  style={{ padding: 10, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontSize: 14 }}
                />
                <input
                  type="text"
                  placeholder="Role (e.g. Technical Recruiter)"
                  value={newHrRole}
                  onChange={(e) => setNewHrRole(e.target.value)}
                  style={{ padding: 10, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontSize: 14 }}
                />
                <button type="submit" className="btn-primary">
                  <Plus size={16} />
                  Invite HR Member
                </button>
              </div>
            </form>

            <form className="card" onSubmit={handleCreateCompany} style={{ padding: 20 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 6px' }}>Onboard New Company</h3>
              <p style={{ fontSize: 12, color: 'var(--text-subtle)', margin: '0 0 14px' }}>
                Create an isolated workspace for a new client company.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <input
                  type="text"
                  placeholder="Company Name (e.g. Acme Corp)"
                  value={newCompName}
                  onChange={(e) => setNewCompName(e.target.value)}
                  style={{ padding: 10, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontSize: 14 }}
                />
                <input
                  type="text"
                  placeholder="Industry (e.g. FinTech)"
                  value={newCompIndustry}
                  onChange={(e) => setNewCompIndustry(e.target.value)}
                  style={{ padding: 10, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontSize: 14 }}
                />
                <button type="submit" className="btn-secondary">
                  <Building2 size={16} />
                  Create Company Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
