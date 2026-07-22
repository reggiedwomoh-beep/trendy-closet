import { DashboardShell } from "@/components/dashboard/dashboard-shell";

const nav = [
  { href: "/vendor", label: "Overview" },
  { href: "/vendor/products", label: "Products" },
  { href: "/vendor/orders", label: "Orders" },
  { href: "/vendor/earnings", label: "Earnings" },
  { href: "/vendor/settings", label: "Settings" },
];

export default function VendorLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell title="Vendor" eyebrow="Marketplace Partner" nav={nav}>
      {children}
    </DashboardShell>
  );
}
