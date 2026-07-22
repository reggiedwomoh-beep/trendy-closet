import { StatCard } from "@/components/dashboard/dashboard-shell";
import { getVendors } from "@/lib/data/catalog";

export const dynamic = "force-dynamic";

export default async function VendorOverviewPage() {
  const vendors = await getVendors();
  const vendor = vendors[0];

  return (
    <div>
      <h1 className="font-display text-4xl">Overview</h1>
      <p className="mt-2 text-white/60">
        {vendor
          ? `${vendor.name} · ${vendor.location} · Rating ${vendor.rating}`
          : "No vendors seeded yet"}
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue" value="GHS 48,200" hint="+18% this month" />
        <StatCard label="Orders" value="126" hint="12 awaiting fulfillment" />
        <StatCard
          label="Products"
          value={String(vendor?.productCount ?? 0)}
          hint="Live from Supabase vendors"
        />
        <StatCard label="Customers" value="890" hint="41 new this week" />
      </div>
    </div>
  );
}
