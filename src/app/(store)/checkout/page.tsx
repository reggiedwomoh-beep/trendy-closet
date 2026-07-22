"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn, formatCurrency } from "@/lib/utils";
import { useCartDetails, useCartStore } from "@/store/cart-store";

const steps = ["Information", "Shipping", "Payment", "Review"] as const;

export default function CheckoutPage() {
  const router = useRouter();
  const { enriched, subtotal, shipping, total } = useCartDetails();
  const clearCart = useCartStore((state) => state.clearCart);
  const [step, setStep] = useState(0);
  const [method, setMethod] = useState("paystack");

  if (enriched.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-4xl">Nothing to checkout</h1>
        <Button asChild className="mt-6">
          <Link href="/shop">Shop Now</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <h1 className="font-display text-5xl">Checkout</h1>
      <div className="mt-8 flex flex-wrap gap-2">
        {steps.map((label, index) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(index)}
            className={cn(
              "h-10 px-4 text-xs font-semibold uppercase tracking-[0.16em]",
              step === index
                ? "bg-[var(--primary)] text-white"
                : "border border-black/10 text-[var(--muted)]"
            )}
          >
            {index + 1}. {label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="border border-black/10 bg-white/70 p-6">
          {step === 0 && (
            <div className="grid gap-4 md:grid-cols-2">
              <Input placeholder="Full name" defaultValue="Ama Boateng" />
              <Input placeholder="Email" defaultValue="ama@example.com" />
              <Input placeholder="Phone" defaultValue="+233 20 000 0000" />
              <Input placeholder="City" defaultValue="Accra" />
            </div>
          )}
          {step === 1 && (
            <div className="space-y-4">
              <Input placeholder="Address line 1" defaultValue="12 Independence Ave" />
              <Input placeholder="Address line 2" defaultValue="East Legon" />
              <div className="grid gap-4 md:grid-cols-2">
                <Input placeholder="Region" defaultValue="Greater Accra" />
                <Input placeholder="Country" defaultValue="Ghana" />
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {["Standard (2–4 days)", "Express (24–48 hrs)"].map((option) => (
                  <label key={option} className="flex items-center gap-3 border border-black/10 p-4 text-sm">
                    <input type="radio" name="shipping" defaultChecked={option.startsWith("Standard")} />
                    {option}
                  </label>
                ))}
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-3">
              {[
                ["paystack", "Paystack"],
                ["flutterwave", "Flutterwave"],
                ["stripe", "Stripe"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMethod(id)}
                  className={cn(
                    "flex w-full items-center justify-between border px-4 py-4 text-left",
                    method === id ? "border-[var(--accent)] bg-[var(--surface-soft)]" : "border-black/10"
                  )}
                >
                  <span className="font-medium">{label}</span>
                  <span className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                    Secure
                  </span>
                </button>
              ))}
              <Input placeholder="Card number (mock)" defaultValue="4084 **** **** 4242" />
            </div>
          )}
          {step === 3 && (
            <div className="space-y-4 text-sm">
              <p>Review your order before confirmation.</p>
              <ul className="space-y-2">
                {enriched.map((item) => (
                  <li key={item.variantId} className="flex justify-between border-b border-black/8 py-2">
                    <span>
                      {item.product.name} × {item.quantity}
                    </span>
                    <span>{formatCurrency(item.lineTotal)}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[var(--muted)]">Paying with {method}</p>
            </div>
          )}

          <div className="mt-8 flex justify-between">
            <Button
              variant="outline"
              disabled={step === 0}
              onClick={() => setStep((value) => Math.max(0, value - 1))}
            >
              Back
            </Button>
            {step < steps.length - 1 ? (
              <Button onClick={() => setStep((value) => value + 1)}>Continue</Button>
            ) : (
              <Button
                onClick={() => {
                  clearCart();
                  toast.success("Order placed successfully");
                  router.push("/orders?confirmed=1");
                }}
              >
                Place Order
              </Button>
            )}
          </div>
        </div>

        <aside className="h-fit border border-black/10 bg-[var(--primary)] p-6 text-white">
          <h2 className="font-display text-2xl">Summary</h2>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-white/65">Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/65">Shipping</span>
              <span>{shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
            </div>
            <div className="flex justify-between border-t border-white/15 pt-3 text-base font-semibold">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
