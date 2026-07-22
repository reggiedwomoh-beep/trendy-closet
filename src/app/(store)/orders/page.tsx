import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getOrders } from "@/lib/data/catalog";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { OrdersConfirmedBanner } from "@/components/orders/confirmed-banner";

export const metadata: Metadata = {
  title: "Orders",
};

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const orders = await getOrders(8);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <Suspense fallback={null}>
        <OrdersConfirmedBanner />
      </Suspense>
      <h1 className="font-display text-5xl">Orders</h1>
      <p className="mt-3 text-[var(--muted)]">
        Real-time tracking stages from received to delivered.
      </p>
      <div className="mt-10 space-y-5">
        {orders.map((order) => (
          <article key={order.id} className="border border-black/10 bg-white/65 p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                  {order.orderNumber}
                </p>
                <p className="mt-1 font-display text-2xl capitalize">
                  {order.status.replaceAll("_", " ")}
                </p>
              </div>
              <p className="font-semibold">{formatCurrency(order.total)}</p>
            </div>
            <div className="mt-5 flex gap-3 overflow-x-auto">
              {order.items.map((item) => (
                <div
                  key={`${order.id}-${item.productId}-${item.productName}`}
                  className="relative h-20 w-16 shrink-0 overflow-hidden"
                >
                  <Image src={item.image} alt={item.productName} fill className="object-cover" />
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-2 md:grid-cols-6">
              {order.tracking.map((stage) => (
                <div
                  key={stage.status}
                  className={`border px-3 py-3 text-xs ${
                    stage.done
                      ? "border-[var(--accent)] bg-[var(--surface-soft)]"
                      : "border-black/10 text-[var(--muted)]"
                  }`}
                >
                  <p className="font-semibold uppercase tracking-[0.12em]">{stage.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild size="sm" variant="outline">
                <Link href="/orders">Track Order</Link>
              </Button>
              <Button size="sm" variant="ghost">
                Download Invoice
              </Button>
              <Button size="sm" variant="ghost">
                Repeat Purchase
              </Button>
              <Button size="sm" variant="ghost">
                Share Purchase
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
