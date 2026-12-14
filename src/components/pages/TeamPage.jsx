import { Building2, Mail, ShieldCheck, UserCheck } from 'lucide-react';

export default function TeamPage({ activeCompany }) {
  const hr = activeCompany?.hrTeam?.[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Company &amp; HR Profile</h1>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Company Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <Building2 size={22} />
            </div>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
              {activeCompany?.plan} Plan
            </span>
          </div>

          <h2 className="text-lg font-bold text-slate-900">{activeCompany?.name}</h2>
          <p className="mt-1 text-sm text-slate-500">{activeCompany?.industry}</p>

          <div className="mt-5 flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-xs font-medium text-slate-700">
            <ShieldCheck size={16} className="text-emerald-600" />
            Single-Tenant Dedicated Workspace · Active
          </div>
        </div>

        {/* Single HR Profile Card */}
        {hr && (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-sm font-bold text-white">
                {hr.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)}
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <UserCheck size={13} />
                Primary HR
              </span>
            </div>

            <h2 className="text-lg font-bold text-slate-900">{hr.name}</h2>
            <p className="mt-1 text-sm text-slate-500">{hr.role}</p>

            <div className="mt-5 flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-xs font-medium text-slate-700">
              <Mail size={15} className="text-indigo-600" />
              {hr.email}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
