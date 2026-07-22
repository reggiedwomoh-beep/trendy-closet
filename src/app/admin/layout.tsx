import { DashboardShell } from "@/components/dashboard/dashboard-shell";

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/vendors", label: "Vendors" },
  { href: "/admin/coupons", label: "Coupons" },
  { href: "/admin/referrals", label: "Referrals" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/support", label: "Support Tickets" },
  { href: "/admin/analytics", label: "Analytics" },
  { href: "/admin/inventory", label: "Inventory" },
  { href: "/admin/audit", label: "Audit Logs" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell title="Admin" eyebrow="Operations Control" nav={nav}>
      {children}
    </DashboardShell>
  );
}
