import { StatCard } from "@/components/dashboard/dashboard-shell";

export default function SuperadminOverviewPage() {
  return (
    <div>
      <h1 className="font-display text-4xl">Superadmin</h1>
      <p className="mt-2 text-white/60">
        Global controls for RBAC, payments, fraud, feature flags, and platform health.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Uptime" value="99.98%" hint="Last 30 days" />
        <StatCard label="API Latency" value="142ms" hint="p95" />
        <StatCard label="Fraud Flags" value="9" hint="3 high severity" />
        <StatCard label="Feature Flags" value="24" hint="6 experimental" />
      </div>
      <div className="mt-8 border border-white/10 bg-white/5 p-5 text-sm text-white/70">
        Phase 1 delivers the control-plane shell. Hardened policies, monitoring pipelines, and
        deployment automation arrive in Phase 6.
      </div>
    </div>
  );
}
