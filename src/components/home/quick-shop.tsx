"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/types";
import { ProductCard } from "@/components/shared/product-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const filters = [
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
  { id: "accessories", label: "Accessories" },
  { id: "shoes", label: "Shoes" },
] as const;

export function QuickShop({ products }: { products: Product[] }) {
  const [active, setActive] = useState<(typeof filters)[number]["id"]>("women");

  const filtered = useMemo(() => {
    return products
      .filter((product) => {
        if (active === "men") return product.gender === "men" || product.gender === "unisex";
        if (active === "women") return product.gender === "women" || product.gender === "unisex";
        if (active === "accessories") {
          return product.category === "accessories" || product.category === "bags";
        }
        return product.category === "shoes";
      })
      .slice(0, 8);
  }, [active, products]);

  return (
    <section className="bg-[var(--surface)]/60 py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Quick Shop"
          title="Shop Directly From Homepage"
          description="Filter by category and add pieces to your bag in one motion."
        />
        <div className="mb-10 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActive(filter.id)}
              className={cn(
                "h-11 px-5 text-xs font-semibold uppercase tracking-[0.18em] transition",
                active === filter.id
                  ? "bg-[var(--primary)] text-white"
                  : "bg-transparent text-[var(--primary)] ring-1 ring-black/10 hover:bg-black/5"
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
