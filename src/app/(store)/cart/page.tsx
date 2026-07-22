"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/utils";
import { useCartDetails, useCartStore } from "@/store/cart-store";

export default function CartPage() {
  const { enriched, subtotal, shipping, total } = useCartDetails();
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const saveForLater = useCartStore((state) => state.saveForLater);
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState(0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <h1 className="font-display text-5xl">Your Bag</h1>
      <p className="mt-3 text-[var(--muted)]">
        Animated cart experience with save-for-later, discounts, and shipping calculator.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-5">
          {enriched.length === 0 && (
            <div className="border border-dashed border-black/15 py-16 text-center">
              <p className="font-display text-3xl">Your bag is empty</p>
              <Button asChild className="mt-6">
                <Link href="/shop">Continue Shopping</Link>
              </Button>
            </div>
          )}
          {enriched.map((item) => (
            <div
              key={item.variantId}
              className="flex gap-4 border border-black/10 bg-white/60 p-4"
            >
              <div className="relative h-32 w-24 overflow-hidden bg-[var(--surface-soft)]">
                <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                      {item.product.brandName}
                    </p>
                    <p className="font-medium">{item.product.name}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {item.variant.color} / {item.variant.size}
                    </p>
                  </div>
                  <p className="font-semibold">{formatCurrency(item.lineTotal)}</p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <div className="flex items-center border border-black/10">
                    <button
                      type="button"
                      className="px-3 py-2"
                      onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-8 text-center">{item.quantity}</span>
                    <button
                      type="button"
                      className="px-3 py-2"
                      onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="flex gap-4 text-xs uppercase tracking-[0.14em]">
                    <button type="button" onClick={() => saveForLater(item.variantId)}>
                      Save for later
                    </button>
                    <button type="button" onClick={() => removeItem(item.variantId)}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit space-y-4 border border-black/10 bg-white/70 p-6">
          <h2 className="font-display text-2xl">Order Summary</h2>
          <div className="flex gap-2">
            <Input
              placeholder="Discount code"
              value={code}
              onChange={(event) => setCode(event.target.value)}
            />
            <Button
              variant="outline"
              onClick={() => {
                if (code.toUpperCase() === "TRENDY10") {
                  setDiscount(Math.round(subtotal * 0.1));
                  toast.success("TRENDY10 applied");
                } else if (code.toUpperCase() === "GIFT50") {
                  setDiscount(50);
                  toast.success("Gift card applied");
                } else {
                  toast.error("Invalid code");
                }
              }}
            >
              Apply
            </Button>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Shipping</span>
              <span>{shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Discount</span>
              <span>-{formatCurrency(discount)}</span>
            </div>
            <div className="flex justify-between border-t border-black/10 pt-3 text-base font-semibold">
              <span>Total</span>
              <span>{formatCurrency(Math.max(total - discount, 0))}</span>
            </div>
          </div>
          <p className="text-xs text-[var(--muted)]">
            Free shipping calculator: unlocked above GHS 500.
          </p>
          <Button asChild className="w-full" disabled={enriched.length === 0}>
            <Link href="/checkout">Proceed to Checkout</Link>
          </Button>
        </aside>
      </div>
    </div>
  );
}
