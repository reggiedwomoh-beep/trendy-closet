"use client";

import { useSearchParams } from "next/navigation";

export function OrdersConfirmedBanner() {
  const params = useSearchParams();
  if (!params.get("confirmed")) return null;

  return (
    <div className="mb-8 border border-[var(--success)]/30 bg-[var(--success)]/10 p-5">
      <p className="font-display text-2xl">Order Confirmed</p>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Your order was placed. Tracking updates will appear below as fulfillment progresses.
      </p>
    </div>
  );
}
