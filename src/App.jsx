import { useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import AuthScreen from './components/AuthScreen';
import CandidateFlow from './components/CandidateFlow';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import CandidatesPage from './components/pages/CandidatesPage';
import DashboardPage from './components/pages/DashboardPage';
import JobsPage from './components/pages/JobsPage';
import ScreeningPage from './components/pages/ScreeningPage';
import TeamPage from './components/pages/TeamPage';
import { COMPANIES, INITIAL_CANDIDATES, INITIAL_JOBS } from './data/mockData';

const PATH_TO_PAGE = {
  '/dashboard': 'dashboard',
  '/candidates': 'candidates',
  '/jobs': 'jobs',
  '/screening': 'screening',
  '/team': 'team',
};

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [companies, setCompanies] = useState(COMPANIES);
  const [activeCompanyId, setActiveCompanyId] = useState(COMPANIES[0].id);
  const [user, setUser] = useState({
    role: 'hr',
    name: COMPANIES[0].hrTeam[0].name,
    email: COMPANIES[0].hrTeam[0].email,
    companyId: COMPANIES[0].id,
    title: COMPANIES[0].hrTeam[0].role,
  });

  const [selectedCandidateId, setSelectedCandidateId] = useState(null);
  const [globalSearch, setGlobalSearch] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);

  const activeCompany = companies.find((c) => c.id === activeCompanyId) || companies[0];
  const activePage = PATH_TO_PAGE[location.pathname] || 'dashboard';

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    if (loggedInUser.companyId) {
      setActiveCompanyId(loggedInUser.companyId);
    }
    navigate(loggedInUser.role === 'candidate' ? '/candidate' : '/dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedCandidateId(null);
    navigate('/login');
  };

  const handleAddJob = (newJob) => {
    setJobs((prev) => [newJob, ...prev]);
  };

  const handleToggleJobStatus = (jobId) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId ? { ...j, status: j.status === 'Closed' ? 'Active' : 'Closed' } : j
      )
    );
  };

  const handleSubmitCandidate = (newCandidate) => {
    setCandidates((prev) => [newCandidate, ...prev]);
  };

  const handleAddHrMember = (companyId, member) => {
    setCompanies((prev) =>
      prev.map((comp) =>
        comp.id === companyId ? { ...comp, hrTeam: [...comp.hrTeam, member] } : comp
      )
    );
  };

  const handleAddCompany = (newCompany) => {
    setCompanies((prev) => [...prev, newCompany]);
    setActiveCompanyId(newCompany.id);
  };

  const handleSwitchToHrReview = (companyId) => {
    const comp = companies.find((c) => c.id === companyId) || companies[0];
    const firstHr = comp.hrTeam[0];
    setActiveCompanyId(comp.id);
    setUser({
      role: 'hr',
      name: firstHr.name,
      email: firstHr.email,
      companyId: comp.id,
      title: firstHr.role,
    });
    navigate('/candidates');
  };

  const handleSelectCandidateFromDashboard = (candId) => {
    setSelectedCandidateId(candId);
    navigate('/candidates');
  };

  const hrShell = (content) => (
    <div className="flex min-h-screen bg-[#f5f6f3] text-[#141518]">
      <Sidebar
        activePage={activePage}
        onNavigate={(page) => {
          if (page !== 'candidates') setSelectedCandidateId(null);
          navigate(`/${page}`);
        }}
        user={user}
        activeCompany={activeCompany}
        onLogout={handleLogout}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader
          user={user}
          activeCompany={activeCompany}
          globalSearch={globalSearch}
          onGlobalSearch={(val) => {
            setGlobalSearch(val);
            if (val.trim() && location.pathname !== '/candidates') {
              navigate('/candidates');
            }
          }}
          onOpenMobileNav={() => setMobileNavOpen(true)}
          onSwitchToCandidatePortal={() => {
            setUser({
              role: 'candidate',
              name: 'Alex Rivera',
              email: 'alex.rivera@gmail.com',
            });
            navigate('/candidate');
          }}
          onQuickCreateJob={() => navigate('/jobs')}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">{content}</main>
      </div>
    </div>
  );

  return (
    <>
      <Toaster position="bottom-right" richColors />
      <Routes>
        <Route
          path="/login"
          element={
            <div className="min-h-screen bg-[#f5f6f3]">
              <Navbar user={null} onLogout={handleLogout} />
              <AuthScreen onLogin={handleLogin} />
            </div>
          }
        />

        <Route
          path="/candidate"
          element={
            <div className="min-h-screen bg-[#f5f6f3]">
              <Navbar
                user={
                  user?.role === 'candidate'
                    ? user
                    : { role: 'candidate', name: 'Alex Rivera', email: 'alex.rivera@gmail.com' }
                }
                companies={companies}
                activeCompanyId={activeCompanyId}
                onSwitchCompany={setActiveCompanyId}
                onLogout={handleLogout}
              />
              <CandidateFlow
                user={
                  user?.role === 'candidate'
                    ? user
                    : { role: 'candidate', name: 'Alex Rivera', email: 'alex.rivera@gmail.com' }
                }
                companies={companies}
                jobs={jobs}
                onSubmitCandidate={handleSubmitCandidate}
                onSwitchToHrReview={handleSwitchToHrReview}
              />
            </div>
          }
        />

        <Route
          path="/dashboard"
          element={
            user?.role === 'hr' ? (
              hrShell(
                <DashboardPage
                  user={user}
                  activeCompany={activeCompany}
                  candidates={candidates}
                  jobs={jobs}
                  onNavigate={(page) => navigate(`/${page}`)}
                  onSelectCandidate={handleSelectCandidateFromDashboard}
                />
              )
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/candidates"
          element={
            user?.role === 'hr' ? (
              hrShell(
                <CandidatesPage
                  activeCompany={activeCompany}
                  candidates={candidates}
                  jobs={jobs}
                  selectedCandidateId={selectedCandidateId}
                  onSelectCandidate={setSelectedCandidateId}
                />
              )
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/jobs"
          element={
            user?.role === 'hr' ? (
              hrShell(
                <JobsPage
                  user={user}
                  activeCompany={activeCompany}
                  jobs={jobs}
                  onAddJob={handleAddJob}
                  onToggleJobStatus={handleToggleJobStatus}
                />
              )
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/screening"
          element={
            user?.role === 'hr' ? (
              hrShell(<ScreeningPage activeCompany={activeCompany} jobs={jobs} />)
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/team"
          element={
            user?.role === 'hr' ? (
              hrShell(<TeamPage activeCompany={activeCompany} />)
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="*"
          element={
            <Navigate
              to={!user ? '/login' : user.role === 'candidate' ? '/candidate' : '/dashboard'}
              replace
            />
          }
        />
      </Routes>
    </>
  );
}
