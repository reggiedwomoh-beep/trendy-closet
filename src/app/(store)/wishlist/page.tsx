"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ProductCard } from "@/components/shared/product-card";
import { Button } from "@/components/ui/button";
import { useProducts } from "@/hooks/use-catalog";
import { useWishlistStore } from "@/store/wishlist-store";
import { useCartStore } from "@/store/cart-store";

export default function WishlistPage() {
  const ids = useWishlistStore((state) => state.ids);
  const { products, loading } = useProducts();
  const hydrateCatalog = useCartStore((state) => state.hydrateCatalog);
  const wished = products.filter((product) => ids.includes(product.id));

  useEffect(() => {
    void hydrateCatalog();
  }, [hydrateCatalog]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <h1 className="font-display text-5xl">Wishlist</h1>
      <p className="mt-3 max-w-2xl text-[var(--muted)]">
        Save favorite products with price-drop and back-in-stock alert readiness.
      </p>
      {loading ? (
        <p className="mt-10 text-[var(--muted)]">Loading wishlist…</p>
      ) : wished.length === 0 ? (
        <div className="mt-12 border border-dashed border-black/15 py-16 text-center">
          <p className="font-display text-3xl">No saved pieces yet</p>
          <Button asChild className="mt-6">
            <Link href="/shop">Explore Shop</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {wished.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
