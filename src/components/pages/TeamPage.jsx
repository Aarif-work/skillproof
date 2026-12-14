import { Building2, Mail, ShieldCheck, UserCheck } from 'lucide-react';

export default function TeamPage({ activeCompany }) {
  const hr = activeCompany?.hrTeam?.[0];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-[#18192b]">Company &amp; HR Profile</h1>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="soft-card p-6">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eef0ff] text-[#6e6af6]">
              <Building2 size={20} />
            </div>
            <span className="rounded-full bg-[#eef0ff] px-3 py-1 text-xs font-bold text-[#6e6af6]">
              {activeCompany?.plan} Plan
            </span>
          </div>

          <h2 className="text-xl font-bold text-[#18192b]">{activeCompany?.name}</h2>
          <p className="mt-1 text-sm text-slate-500">{activeCompany?.industry}</p>

          <div className="mt-5 flex items-center gap-2 rounded-2xl bg-[#f6f7fc] px-4 py-3 text-xs font-semibold text-[#18192b]">
            <ShieldCheck size={16} className="text-emerald-600" />
            Dedicated Workspace · Active
          </div>
        </div>

        {hr && (
          <div className="rounded-3xl bg-[#6e6af6] p-6 text-white shadow-[0_14px_30px_-10px_rgba(110,106,246,0.45)]">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sm font-bold text-[#6e6af6]">
                {hr.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)}
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                <UserCheck size={13} />
                Primary HR
              </span>
            </div>

            <h2 className="text-xl font-bold">{hr.name}</h2>
            <p className="mt-1 text-sm text-white/80">{hr.role}</p>

            <div className="mt-5 flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-3 text-xs font-medium">
              <Mail size={15} />
              {hr.email}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
