import { getOrders } from "@/lib/data/catalog";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function VendorOrdersPage() {
  const orders = await getOrders(10);

  return (
    <div>
      <h1 className="font-display text-4xl">Orders</h1>
      <div className="mt-8 space-y-3">
        {orders.map((order) => (
          <div
            key={order.id}
            className="flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-white/5 px-4 py-4"
          >
            <div>
              <p className="font-medium">{order.orderNumber}</p>
              <p className="text-xs uppercase tracking-[0.14em] text-white/50">
                {order.status.replaceAll("_", " ")}
              </p>
            </div>
            <p>{formatCurrency(order.total)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
