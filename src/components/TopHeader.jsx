import { useState } from 'react';
import { Bell, Building2, Menu, Search, UserCheck } from 'lucide-react';

export default function TopHeader({
  user,
  activeCompany,
  globalSearch,
  onGlobalSearch,
  onOpenMobileNav,
  onSwitchToCandidatePortal,
  onLogout,
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileNav}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={19} />
        </button>

        <div className="relative w-full max-w-sm">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => onGlobalSearch(e.target.value)}
            placeholder="Search candidates, skills, or roles..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Static Company Pill (No dropdown) */}
        <div className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 sm:flex">
          <Building2 size={14} className="text-indigo-600" />
          <span>{activeCompany?.name}</span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowNotifications((s) => !s)}
            className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50"
            aria-label="Notifications"
          >
            <Bell size={16} />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-indigo-600" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg">
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="text-xs font-semibold text-slate-900">Notifications</span>
                <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-600">
                  2 New
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="rounded-xl bg-slate-50 p-2.5">
                  <div className="font-medium text-slate-800">Aarav Mehta completed assessment</div>
                  <div className="mt-0.5 text-slate-500">Scored 88% · Shortlisted</div>
                </div>
                <div className="rounded-xl bg-slate-50 p-2.5">
                  <div className="font-medium text-slate-800">2 new resumes parsed</div>
                  <div className="mt-0.5 text-slate-500">Ready for review</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Candidate Portal Preview */}
        <button
          type="button"
          onClick={onSwitchToCandidatePortal}
          className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 md:inline-flex"
        >
          <UserCheck size={14} className="text-indigo-600" />
          Candidate View
        </button>

        {/* HR Avatar */}
        <button
          type="button"
          onClick={onLogout}
          title="Sign Out"
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white py-1 pl-1.5 pr-2.5 hover:bg-slate-50"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-semibold text-white">
            {user?.name
              ?.split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)}
          </div>
          <span className="hidden text-xs font-semibold text-slate-800 md:inline">
            {user?.name?.split(' ')[0]}
          </span>
        </button>
      </div>
    </header>
  );
}
