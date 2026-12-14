import {
  Briefcase,
  Building2,
  FileSearch,
  History,
  LayoutDashboard,
  LogOut,
  Sparkles,
  Users,
  X,
} from 'lucide-react';

const HR_NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'candidates', label: 'Candidates', icon: Users },
  { id: 'jobs', label: 'Job Postings', icon: Briefcase },
  { id: 'screening', label: 'Resume Screening', icon: FileSearch },
  { id: 'team', label: 'Company & HR', icon: Building2 },
];

const CANDIDATE_NAV_ITEMS = [
  { id: 'candidate-roles', label: 'Open Roles', icon: Briefcase },
  { id: 'candidate-history', label: 'History', icon: History },
];

export default function Sidebar({
  role = 'hr',
  activePage,
  onNavigate,
  onLogout,
  mobileOpen,
  onCloseMobile,
}) {
  const navItems = role === 'candidate' ? CANDIDATE_NAV_ITEMS : HR_NAV_ITEMS;

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#18192b]/30 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-[76px] shrink-0 flex-col items-center overflow-hidden bg-[#251f6b] text-white transition-transform duration-200 lg:sticky lg:top-0 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Brand */}
        <div className="flex h-16 w-full items-center justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white">
            <Sparkles size={18} />
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="absolute right-2 top-4 rounded-xl p-1 text-white/80 hover:bg-white/15 lg:hidden"
            aria-label="Close navigation"
          >
            <X size={16} />
          </button>
        </div>

        {/* Icon-Only Navigation */}
        <nav className="flex flex-1 flex-col items-center gap-2.5 overflow-hidden py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                title={item.label}
                aria-label={item.label}
                onClick={() => {
                  onNavigate(item.id);
                  onCloseMobile?.();
                }}
                className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                  active
                    ? 'bg-white/20 text-white shadow-xs'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon size={18} />
              </button>
            );
          })}
        </nav>

        {/* Bottom Sign Out */}
        <div className="py-4">
          <button
            type="button"
            onClick={onLogout}
            title="Sign Out"
            aria-label="Sign Out"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogOut size={17} />
          </button>
        </div>
      </aside>
    </>
  );
}
