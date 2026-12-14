import { Building2, Mail, ShieldCheck, UserCheck } from 'lucide-react';

export default function TeamPage({ activeCompany }) {
  const hr = activeCompany?.hrTeam?.[0];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-medium tracking-[-0.03em] text-[#141518]">
        Company &amp; <span className="font-bold">HR Profile</span>
      </h1>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-3xl bg-[#eceee9] p-6">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#141518]">
              <Building2 size={20} />
            </div>
            <span className="rounded-full bg-[#e8ff70] px-3 py-1 text-xs font-bold text-[#141518]">
              {activeCompany?.plan} Plan
            </span>
          </div>

          <h2 className="text-xl font-bold text-[#141518]">{activeCompany?.name}</h2>
          <p className="mt-1 text-sm text-zinc-600">{activeCompany?.industry}</p>

          <div className="mt-5 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-xs font-semibold text-[#141518]">
            <ShieldCheck size={16} />
            Dedicated Workspace · Active
          </div>
        </div>

        {hr && (
          <div className="rounded-3xl bg-[#141518] p-6 text-white">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e8ff70] text-sm font-bold text-[#141518]">
                {hr.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)}
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#e8ff70]">
                <UserCheck size={13} />
                Primary HR
              </span>
            </div>

            <h2 className="text-xl font-bold">{hr.name}</h2>
            <p className="mt-1 text-sm text-zinc-400">{hr.role}</p>

            <div className="mt-5 flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-xs font-medium text-zinc-200">
              <Mail size={15} className="text-[#e8ff70]" />
              {hr.email}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
