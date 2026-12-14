import { LogOut, Sparkles, UserCheck } from 'lucide-react';

export default function Navbar({ user, onLogout }) {
  return (
    <header className="sticky top-0 z-30 bg-[#f5f6f3]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141518] text-white">
            <Sparkles size={17} />
          </div>
          <span className="text-base font-bold tracking-tight text-[#141518]">SkillProof</span>
        </div>

        {user && (
          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e8ff70] px-3.5 py-1.5 text-xs font-bold text-[#141518]">
              <UserCheck size={13} />
              <span>{user.name}</span>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#141518] shadow-2xs hover:bg-[#eceee9]"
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
