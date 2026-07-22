import { StatCard } from "@/components/dashboard/dashboard-shell";

export default function VendorEarningsPage() {
  return (
    <div>
      <h1 className="font-display text-4xl">Earnings</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <StatCard label="Available" value="GHS 12,480" />
        <StatCard label="Pending" value="GHS 3,240" />
        <StatCard label="Lifetime" value="GHS 186,900" />
      </div>
      <div className="mt-8 border border-white/10 bg-white/5 p-5 text-sm text-white/70">
        Payout schedule, payment provider splits, and settlement reports land in Phase 5.
      </div>
    </div>
  );
}
