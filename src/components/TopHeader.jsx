import { useState } from 'react';
import { Bell, Menu, Search, UserCheck } from 'lucide-react';

export default function TopHeader({
  user,
  activeCompany,
  globalSearch,
  onGlobalSearch,
  onOpenMobileNav,
  onSwitchToCandidatePortal,
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 bg-[#f6f7fc]/90 px-4 pt-2 backdrop-blur-md sm:px-8">
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileNav}
          className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#18192b] shadow-xs lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>

        {/* Wide soft-grey search bar with icon on the right */}
        <div className="relative w-full max-w-md">
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => onGlobalSearch(e.target.value)}
            placeholder="Search"
            className="w-full rounded-2xl bg-[#eceef4] py-2.5 pl-4 pr-10 text-sm text-[#18192b] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#251f6b]/15"
          />
          <Search
            size={15}
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Candidate View Icon */}
        <button
          type="button"
          onClick={onSwitchToCandidatePortal}
          title="Switch to Candidate View"
          aria-label="Switch to Candidate View"
          className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-white hover:text-[#251f6b]"
        >
          <UserCheck size={17} />
        </button>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowNotifications((s) => !s)}
            className="relative flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-white hover:text-[#251f6b]"
            aria-label="Notifications"
          >
            <Bell size={17} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-amber-400" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 rounded-3xl bg-white p-4 shadow-xl">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-bold text-[#18192b]">Notifications</span>
                <span className="rounded-full bg-[#eef0ff] px-2.5 py-0.5 text-[11px] font-bold text-[#251f6b]">
                  2 New
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="rounded-2xl bg-[#f6f7fc] p-3">
                  <div className="font-semibold text-[#18192b]">Aarav Mehta scored 88%</div>
                  <div className="mt-0.5 text-slate-500">Shortlisted for Senior Frontend</div>
                </div>
                <div className="rounded-2xl bg-[#f6f7fc] p-3">
                  <div className="font-semibold text-[#18192b]">2 resumes parsed via OCR</div>
                  <div className="mt-0.5 text-slate-500">{activeCompany?.name}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Clean HR Profile Pill */}
        <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white py-1.5 pl-2 pr-3.5 shadow-2xs">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#251f6b] text-[11px] font-bold text-white">
            {user?.name
              ?.split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)}
          </div>
          <span className="hidden text-xs font-semibold text-[#18192b] sm:inline">
            {user?.name}
          </span>
        </div>
      </div>
    </header>
  );
}
