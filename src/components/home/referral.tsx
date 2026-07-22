"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

export function Referral({
  stats,
}: {
  stats: {
    code: string;
    invited: number;
    converted: number;
    earnings: number;
    points: number;
  };
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden bg-[var(--surface-soft)] px-6 py-12 md:px-12"
      >
        <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_right,rgba(200,155,60,0.22),transparent_60%)]" />
        <div className="relative grid items-center gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-hover)]">
              <Gift className="h-4 w-4" />
              Referral Program
            </div>
            <h2 className="font-display text-4xl md:text-5xl">Invite Friends. Earn Rewards.</h2>
            <p className="mt-4 max-w-xl text-[var(--muted)]">
              Share your code, unlock points, cash rewards, and exclusive discount vouchers when
              friends shop Trendy Closet.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/profile">Start Referring</Link>
              </Button>
              <div className="flex h-11 items-center border border-black/10 bg-white px-4 text-sm font-semibold tracking-[0.12em]">
                {stats.code}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["Invited", stats.invited],
              ["Converted", stats.converted],
              ["Earnings", formatCurrency(stats.earnings)],
              ["Points", stats.points],
            ].map(([label, value]) => (
              <div key={label as string} className="bg-white/80 p-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                  {label}
                </p>
                <p className="mt-2 font-display text-3xl">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
