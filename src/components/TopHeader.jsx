import { useState } from 'react';
import { Bell, Menu, Plus, Search, UserCheck } from 'lucide-react';

export default function TopHeader({
  user,
  activeCompany,
  globalSearch,
  onGlobalSearch,
  onOpenMobileNav,
  onSwitchToCandidatePortal,
  onQuickCreateJob,
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 bg-[#f5f6f3]/90 px-4 backdrop-blur-md sm:px-8">
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileNav}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#141518] shadow-xs lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>

        <div className="relative w-full max-w-xs">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
          />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => onGlobalSearch(e.target.value)}
            placeholder="Search candidates..."
            className="w-full rounded-full bg-white py-2 pl-10 pr-4 text-sm text-[#141518] shadow-2xs placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#141518]/15"
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowNotifications((s) => !s)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#141518] shadow-2xs hover:bg-[#eceee9]"
            aria-label="Notifications"
          >
            <Bell size={16} />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#141518]" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 rounded-3xl bg-white p-4 shadow-xl">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-bold text-[#141518]">Notifications</span>
                <span className="rounded-full bg-[#e8ff70] px-2.5 py-0.5 text-[11px] font-bold text-[#141518]">
                  2 New
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="rounded-2xl bg-[#f5f6f3] p-3">
                  <div className="font-semibold text-[#141518]">Aarav Mehta scored 88%</div>
                  <div className="mt-0.5 text-zinc-500">Shortlisted for Senior Frontend</div>
                </div>
                <div className="rounded-2xl bg-[#f5f6f3] p-3">
                  <div className="font-semibold text-[#141518]">2 resumes parsed via OCR</div>
                  <div className="mt-0.5 text-zinc-500">{activeCompany?.name}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Candidate View Pill */}
        <button
          type="button"
          onClick={onSwitchToCandidatePortal}
          className="hidden items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#141518] shadow-2xs hover:bg-[#eceee9] sm:inline-flex"
        >
          <UserCheck size={14} />
          Candidate View
        </button>

        {/* Primary Black Pill CTA */}
        <button
          type="button"
          onClick={onQuickCreateJob}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#141518] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-zinc-800"
        >
          <Plus size={14} />
          <span>New Job</span>
        </button>

        <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#eceee9] text-xs font-bold text-[#141518] md:flex">
          {user?.name
            ?.split(' ')
            .map((n) => n[0])
            .join('')
            .slice(0, 2)}
        </div>
      </div>
    </header>
  );
}
