import { StatCard } from "@/components/dashboard/dashboard-shell";

const roles = [
  "admin_manager",
  "finance",
  "support_agent",
  "inventory_manager",
  "marketing_manager",
  "operations_manager",
];

export default function AdminOverviewPage() {
  return (
    <div>
      <h1 className="font-display text-4xl">Admin Dashboard</h1>
      <p className="mt-2 text-white/60">
        RBAC-ready shell for store managers, finance, support, and operations.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="GMV" value="GHS 1.2M" hint="+22% MoM" />
        <StatCard label="Orders Today" value="184" hint="31 need attention" />
        <StatCard label="Active Vendors" value="86" hint="5 pending verification" />
        <StatCard label="Open Tickets" value="27" hint="8 high priority" />
      </div>
      <div className="mt-8 border border-white/10 bg-white/5 p-5">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">RBAC Roles</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {roles.map((role) => (
            <span key={role} className="border border-white/15 px-3 py-2 text-xs uppercase tracking-[0.14em]">
              {role}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
