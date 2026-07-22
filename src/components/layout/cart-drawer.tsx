"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCartDetails, useCartStore } from "@/store/cart-store";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const saveForLater = useCartStore((state) => state.saveForLater);
  const { enriched, subtotal, shipping, total } = useCartDetails();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close cart overlay"
            className="absolute inset-0 bg-black/45"
            onClick={closeCart}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[var(--background)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/10 px-5 py-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">
                  Your Bag
                </p>
                <h2 className="font-display text-2xl">Shopping Cart</h2>
              </div>
              <button type="button" onClick={closeCart} aria-label="Close cart">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {enriched.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-2xl">Your bag is empty</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    Discover pieces curated for modern lifestyles.
                  </p>
                  <Button asChild className="mt-6" onClick={closeCart}>
                    <Link href="/shop">Shop Now</Link>
                  </Button>
                </div>
              )}

              {enriched.map((item) => (
                <motion.div
                  key={item.variantId}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-4 border-b border-black/8 pb-5"
                >
                  <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-[var(--surface-soft)]">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                          {item.product.brandName}
                        </p>
                        <p className="font-medium leading-snug">{item.product.name}</p>
                        <p className="mt-1 text-xs text-[var(--muted)]">
                          {item.variant.color} / {item.variant.size}
                        </p>
                      </div>
                      <p className="text-sm font-semibold">
                        {formatCurrency(item.lineTotal)}
                      </p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-black/10">
                        <button
                          type="button"
                          className="px-2 py-1"
                          onClick={() =>
                            updateQuantity(item.variantId, item.quantity - 1)
                          }
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          type="button"
                          className="px-2 py-1"
                          onClick={() =>
                            updateQuantity(item.variantId, item.quantity + 1)
                          }
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="flex gap-3 text-xs uppercase tracking-[0.14em]">
                        <button type="button" onClick={() => saveForLater(item.variantId)}>
                          Save
                        </button>
                        <button type="button" onClick={() => removeItem(item.variantId)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {enriched.length > 0 && (
              <div className="space-y-3 border-t border-black/10 px-5 py-5">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--muted)]">Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--muted)]">Shipping</span>
                  <span>{shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
                <Button asChild className="w-full" onClick={closeCart}>
                  <Link href="/checkout">Checkout</Link>
                </Button>
                <Button asChild variant="outline" className="w-full" onClick={closeCart}>
                  <Link href="/cart">View Bag</Link>
                </Button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
