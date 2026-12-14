import {
  Briefcase,
  Building2,
  FileSearch,
  LayoutDashboard,
  LogOut,
  Sparkles,
  Users,
  UsersRound,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'candidates', label: 'Candidates', icon: Users },
  { id: 'jobs', label: 'Job Postings', icon: Briefcase },
  { id: 'screening', label: 'Resume Screening', icon: FileSearch },
  { id: 'team', label: 'Company & HR', icon: UsersRound },
];

export default function Sidebar({
  activePage,
  onNavigate,
  user,
  activeCompany,
  onLogout,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 shrink-0 flex-col overflow-hidden bg-[#0f172a] text-slate-300 transition-transform duration-200 lg:sticky lg:top-0 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <Sparkles size={18} />
            </div>
            <div>
              <div className="text-base font-bold tracking-tight text-white">SkillProof</div>
              <div className="text-[11px] font-medium text-slate-400">AI Recruitment Suite</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-hidden px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  onCloseMobile?.();
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                }`}
              >
                <Icon size={17} className={active ? 'text-white' : 'text-slate-400'} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom HR Profile & Company Info */}
        <div className="border-t border-slate-800/80 p-3.5">
          <div className="mb-3 rounded-xl bg-slate-800/60 p-3">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-indigo-300">
              <Building2 size={13} />
              <span className="truncate">{activeCompany?.name}</span>
            </div>
            <div className="text-[11px] text-slate-400">{activeCompany?.plan} Plan</div>
          </div>

          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-semibold text-indigo-300">
                {user?.name
                  ?.split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)}
              </div>
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold text-white">{user?.name}</div>
                <div className="truncate text-[11px] text-slate-400">{user?.title || 'HR Lead'}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={onLogout}
              title="Sign out"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
