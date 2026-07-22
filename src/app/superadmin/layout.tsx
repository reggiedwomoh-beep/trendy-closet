import { DashboardShell } from "@/components/dashboard/dashboard-shell";

const nav = [
  { href: "/superadmin", label: "Overview" },
  { href: "/superadmin/rbac", label: "RBAC Management" },
  { href: "/superadmin/config", label: "System Configuration" },
  { href: "/superadmin/vendors", label: "Vendor Verification" },
  { href: "/superadmin/fraud", label: "Fraud Monitoring" },
  { href: "/superadmin/flags", label: "Feature Flags" },
  { href: "/superadmin/payments", label: "Payment Providers" },
  { href: "/superadmin/health", label: "System Health" },
  { href: "/superadmin/exports", label: "Data Exports" },
  { href: "/superadmin/api", label: "API Monitoring" },
  { href: "/superadmin/audit", label: "Audit Logs" },
];

export default function SuperadminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell title="Superadmin" eyebrow="Platform Control Plane" nav={nav}>
      {children}
    </DashboardShell>
  );
}
