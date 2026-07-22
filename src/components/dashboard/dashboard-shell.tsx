"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function DashboardShell({
  title,
  eyebrow,
  nav,
  children,
}: {
  title: string;
  eyebrow: string;
  nav: { href: string; label: string }[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <Link href="/" className="font-display text-xl">
            TRENDY <span className="text-[var(--accent)]">CLOSET</span>
          </Link>
          <p className="text-[11px] uppercase tracking-[0.22em] text-white/50">{eyebrow}</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 md:grid-cols-[220px_1fr] md:px-6">
        <aside className="space-y-1">
          <p className="mb-4 font-display text-2xl">{title}</p>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block px-3 py-2.5 text-sm transition",
                pathname === item.href
                  ? "bg-[var(--accent)] text-[var(--primary)]"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </aside>
        <main>{children}</main>
      </div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="border border-white/10 bg-white/5 p-5">
      <p className="text-[11px] uppercase tracking-[0.18em] text-white/50">{label}</p>
      <p className="mt-3 font-display text-3xl">{value}</p>
      {hint && <p className="mt-2 text-xs text-white/45">{hint}</p>}
    </div>
  );
}
