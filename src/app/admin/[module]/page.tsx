const titles: Record<string, string> = {
  products: "Products",
  orders: "Orders",
  customers: "Customers",
  vendors: "Vendors",
  coupons: "Coupons",
  referrals: "Referrals",
  reviews: "Reviews",
  support: "Support Tickets",
  analytics: "Analytics",
  inventory: "Inventory",
  audit: "Audit Logs",
};

export default async function AdminModulePage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module } = await params;
  const title = titles[module] ?? "Module";

  return (
    <div>
      <h1 className="font-display text-4xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-white/60">
        Premium admin UI shell for {title.toLowerCase()}. Full CRUD, filters, and RBAC enforcement
        arrive in Phase 5.
      </p>
      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="border border-white/10 bg-white/5 px-4 py-5 text-sm text-white/70">
            {title} record #{index + 1} · mock operational row ready for Supabase wiring
          </div>
        ))}
      </div>
    </div>
  );
}
