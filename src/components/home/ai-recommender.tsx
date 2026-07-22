"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { Collection, Product } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";

export function AiRecommender({
  products,
  collections,
}: {
  products: Product[];
  collections: Collection[];
}) {
  const picks = products.filter((p) => p.isBestSeller).slice(0, 3);
  const outfit = products.slice(4, 7);
  const collection = collections[1] ?? collections[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
      <SectionHeading
        eyebrow="AI Fashion Recommender"
        title="Styled For You"
        description="Personalized products, complete outfits, and collections based on shopping history, wishlist, and browsing behavior."
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden bg-[var(--primary)] p-8 text-white md:p-10"
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--accent)]/20 blur-3xl" />
          <div className="relative">
            <div className="mb-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              <Sparkles className="h-4 w-4" />
              Live Style Engine
            </div>
            <h3 className="font-display text-3xl md:text-4xl">
              Tonight&apos;s Look: Elevated City Casual
            </h3>
            <p className="mt-4 max-w-lg text-sm text-white/70">
              Matched from your recent wishlist activity and popular trends in Accra this week.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {outfit.map((item) => (
                <Link key={item.id} href={`/product/${item.slug}`} className="group">
                  <div className="relative mb-3 aspect-[3/4] overflow-hidden bg-white/10">
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-white/60">{formatCurrency(item.price)}</p>
                </Link>
              ))}
            </div>
            <Button asChild variant="accent" className="mt-8">
              <Link href="/shop?ai=1">Open AI Stylist</Link>
            </Button>
          </div>
        </motion.div>

        <div className="space-y-4">
          <div className="border border-black/10 bg-white/70 p-6 backdrop-blur">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent-hover)]">
              Recommended Products
            </p>
            <div className="mt-5 space-y-4">
              {picks.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className="flex gap-4 transition hover:bg-black/[0.02]"
                >
                  <div className="relative h-20 w-16 overflow-hidden bg-[var(--surface-soft)]">
                    <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-[var(--muted)]">{formatCurrency(product.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          {collection && (
            <Link
              href={`/collections?c=${collection.slug}`}
              className="relative block overflow-hidden border border-black/10"
            >
              <div className="relative h-44">
                <Image src={collection.image} alt={collection.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-black/45" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
                    Recommended Collection
                  </p>
                  <p className="font-display text-2xl">{collection.name}</p>
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
