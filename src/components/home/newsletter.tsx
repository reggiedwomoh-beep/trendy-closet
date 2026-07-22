"use client";

import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  const [email, setEmail] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!email.includes("@")) {
      toast.error("Enter a valid email");
      return;
    }
    toast.success("You're on the list for exclusive offers");
    setEmail("");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
      <div className="border border-black/10 bg-white/70 px-6 py-12 text-center backdrop-blur md:px-16">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--accent-hover)]">
          Newsletter
        </p>
        <h2 className="mt-3 font-display text-4xl md:text-5xl">Exclusive Offers. Fashion Updates.</h2>
        <p className="mx-auto mt-4 max-w-xl text-[var(--muted)]">
          Be first to know about drops, member discounts, and trend forecasts.
        </p>
        <form
          onSubmit={onSubmit}
          className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <Button type="submit" className="sm:w-auto">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}
