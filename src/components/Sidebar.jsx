import {
  Briefcase,
  Building2,
  FileSearch,
  LayoutDashboard,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  Users,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'candidates', label: 'Candidates', icon: Users },
  { id: 'jobs', label: 'Job Postings', icon: Briefcase },
  { id: 'screening', label: 'Resume Screening', icon: FileSearch },
  { id: 'team', label: 'Company & HR', icon: Building2 },
];

export default function Sidebar({
  activePage,
  onNavigate,
  onLogout,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#18192b]/30 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <div
        className={`lg:sticky lg:top-0 lg:flex lg:h-screen lg:shrink-0 lg:items-center lg:transition-[width] lg:duration-300 lg:ease-[cubic-bezier(0.22,1,0.36,1)] ${
          collapsed ? 'lg:w-[74px]' : 'lg:w-56'
        }`}
      >
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex h-screen w-full shrink-0 flex-col bg-[#6e6af6] text-white shadow-[8px_10px_32px_-10px_rgba(110,106,246,0.4)] transition-[width,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:relative lg:inset-auto lg:h-auto lg:rounded-r-[34px] lg:py-4 lg:translate-x-0 ${
            collapsed ? 'max-w-[74px]' : 'max-w-[224px]'
          } ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          {/* Consistent Top Brand + Toggle (never shifts vertically) */}
          <div className="flex h-14 items-center justify-between px-4">
            <button
              type="button"
              onClick={onToggleCollapse}
              title={collapsed ? 'Open sidebar' : 'Close sidebar'}
              className="flex min-w-0 items-center gap-3 overflow-hidden"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-[#6e6af6] shadow-sm">
                <Sparkles size={18} />
              </div>
              <span
                className={`whitespace-nowrap text-sm font-bold tracking-tight text-white transition-[opacity,max-width] duration-200 ${
                  collapsed ? 'max-w-0 opacity-0' : 'max-w-[120px] opacity-100'
                }`}
              >
                SkillProof
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleCollapse}
              title={collapsed ? 'Open sidebar' : 'Close sidebar'}
              className={`hidden shrink-0 rounded-xl p-1.5 text-white/80 transition-opacity duration-200 hover:bg-white/15 hover:text-white lg:inline-flex ${
                collapsed ? 'pointer-events-none w-0 overflow-hidden p-0 opacity-0' : 'opacity-100'
              }`}
            >
              <PanelLeftClose size={16} />
            </button>

            <button
              type="button"
              onClick={onCloseMobile}
              className="rounded-xl p-1.5 text-white/80 hover:bg-white/15 lg:hidden"
              aria-label="Close navigation"
            >
              <X size={18} />
            </button>
          </div>

          {/* Navigation with fixed icon alignment & smooth label fade */}
          <nav className="space-y-1.5 overflow-hidden px-3.5 py-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={collapsed ? item.label : undefined}
                  onClick={() => {
                    onNavigate(item.id);
                    onCloseMobile?.();
                  }}
                  className={`flex h-11 w-full items-center overflow-hidden rounded-2xl px-3 text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-white font-semibold text-[#6e6af6] shadow-md'
                      : 'text-white/85 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <Icon size={18} className="shrink-0" />
                  <span
                    className={`whitespace-nowrap transition-[opacity,margin,max-width] duration-200 ${
                      collapsed
                        ? 'ml-0 max-w-0 opacity-0'
                        : 'ml-3 max-w-[150px] opacity-100'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Bottom Toggle (when closed) / Sign Out */}
          <div className="space-y-1.5 px-3.5 pt-2 pb-1">
            {collapsed && (
              <button
                type="button"
                onClick={onToggleCollapse}
                title="Open sidebar"
                className="hidden h-10 w-full items-center justify-center rounded-2xl text-white/80 transition-colors hover:bg-white/15 hover:text-white lg:flex"
              >
                <PanelLeftOpen size={17} />
              </button>
            )}

            <button
              type="button"
              onClick={onLogout}
              title="Sign out"
              className="flex h-11 w-full items-center overflow-hidden rounded-2xl px-3 text-sm font-medium text-white/85 transition-colors hover:bg-white/15 hover:text-white"
            >
              <LogOut size={17} className="shrink-0" />
              <span
                className={`whitespace-nowrap transition-[opacity,margin,max-width] duration-200 ${
                  collapsed
                    ? 'ml-0 max-w-0 opacity-0'
                    : 'ml-3 max-w-[150px] opacity-100'
                }`}
              >
                Sign Out
              </span>
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
