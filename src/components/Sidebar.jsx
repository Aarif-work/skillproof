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
  user,
  activeCompany,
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
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen shrink-0 flex-col overflow-hidden bg-[#141518] text-zinc-400 transition-[width,transform] duration-200 ease-out lg:sticky lg:top-3 lg:my-3 lg:ml-3 lg:h-[calc(100vh-24px)] lg:rounded-3xl lg:translate-x-0 ${
          collapsed ? 'w-[74px]' : 'w-60'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Top Brand + Open/Close Toggle */}
        <div
          className={`flex items-center border-b border-white/10 px-4 py-4 ${
            collapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          <button
            type="button"
            onClick={onToggleCollapse}
            title={collapsed ? 'Open sidebar' : 'Close sidebar'}
            className="flex items-center gap-3 text-left"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#141518] shadow-xs">
              <Sparkles size={18} />
            </div>
            {!collapsed && (
              <div>
                <div className="text-sm font-bold tracking-tight text-white">SkillProof</div>
                <div className="text-[11px] text-zinc-400">{activeCompany?.name}</div>
              </div>
            )}
          </button>

          {!collapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              title="Close sidebar"
              className="hidden rounded-xl p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white lg:inline-flex"
            >
              <PanelLeftClose size={17} />
            </button>
          )}

          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-xl p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1.5 overflow-hidden px-3 py-4">
          {collapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              title="Open sidebar"
              className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white"
            >
              <PanelLeftOpen size={17} />
            </button>
          )}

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
                className={`flex w-full items-center transition-colors ${
                  collapsed
                    ? 'mx-auto h-11 w-11 justify-center rounded-full'
                    : 'gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium'
                } ${
                  active
                    ? 'bg-[#e8ff70] font-semibold text-[#141518] shadow-xs'
                    : 'text-zinc-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon size={18} className="shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Bottom HR Avatar & Sign Out */}
        <div className="border-t border-white/10 p-3">
          <div
            className={`flex items-center ${
              collapsed ? 'flex-col gap-2' : 'justify-between gap-2 px-1'
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <div
                title={`${user?.name} · ${activeCompany?.name}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold text-white"
              >
                {user?.name
                  ?.split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)}
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-white">{user?.name}</div>
                  <div className="truncate text-[11px] text-zinc-400">HR Lead</div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onLogout}
              title="Sign out"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
