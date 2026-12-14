import { useState } from 'react';
import { Bell, Download, Menu, Plus, Search, UserCheck } from 'lucide-react';
import { toast } from 'sonner';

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

  const handleExport = () => {
    toast.success(`Exported ${activeCompany?.name} screening summary`);
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 bg-[#f6f7fc]/90 px-4 backdrop-blur-md sm:px-8">
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileNav}
          className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#18192b] shadow-xs lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>

        <div className="relative w-full max-w-sm">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => onGlobalSearch(e.target.value)}
            placeholder="Search candidates or skills..."
            className="w-full rounded-2xl bg-white py-2 pl-10 pr-4 text-sm text-[#18192b] shadow-[0_4px_16px_-6px_rgba(110,106,246,0.14)] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6e6af6]/25"
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowNotifications((s) => !s)}
            className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#18192b] shadow-[0_4px_16px_-6px_rgba(110,106,246,0.14)] hover:bg-[#eef0ff]"
            aria-label="Notifications"
          >
            <Bell size={16} />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#6e6af6]" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 rounded-3xl bg-white p-4 shadow-xl">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-bold text-[#18192b]">Notifications</span>
                <span className="rounded-full bg-[#eef0ff] px-2.5 py-0.5 text-[11px] font-bold text-[#6e6af6]">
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

        {/* Export Pill */}
        <button
          type="button"
          onClick={handleExport}
          className="hidden items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-semibold text-[#18192b] shadow-[0_4px_16px_-6px_rgba(110,106,246,0.14)] hover:bg-[#eef0ff] md:inline-flex"
        >
          <Download size={14} className="text-[#6e6af6]" />
          Export
        </button>

        {/* Candidate View */}
        <button
          type="button"
          onClick={onSwitchToCandidatePortal}
          className="hidden items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-semibold text-[#18192b] shadow-[0_4px_16px_-6px_rgba(110,106,246,0.14)] hover:bg-[#eef0ff] sm:inline-flex"
        >
          <UserCheck size={14} className="text-[#6e6af6]" />
          Candidate View
        </button>

        {/* Dark Navy Primary CTA */}
        <button
          type="button"
          onClick={onQuickCreateJob}
          className="inline-flex items-center gap-1.5 rounded-2xl bg-[#18192b] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#2a2b44]"
        >
          <Plus size={14} />
          <span>Add new job</span>
        </button>

        <div className="hidden h-10 w-10 items-center justify-center rounded-2xl bg-[#eef0ff] text-xs font-bold text-[#6e6af6] md:flex">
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
