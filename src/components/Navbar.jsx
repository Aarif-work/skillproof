import { LogOut, Sparkles, UserCheck } from 'lucide-react';

export default function Navbar({ user, onLogout }) {
  return (
    <header className="sticky top-0 z-30 bg-[#f6f7fc]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#6e6af6] text-white shadow-sm">
            <Sparkles size={17} />
          </div>
          <span className="text-base font-bold tracking-tight text-[#18192b]">SkillProof</span>
        </div>

        {user && (
          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-2xl bg-[#eef0ff] px-3.5 py-1.5 text-xs font-bold text-[#6e6af6]">
              <UserCheck size={13} />
              <span>{user.name}</span>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-1.5 text-xs font-semibold text-[#18192b] shadow-xs hover:bg-[#eef0ff]"
            >
              <LogOut size={13} />
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
