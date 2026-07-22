"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const addItem = useCartStore((state) => state.addItem);
  const hydrateCatalog = useCartStore((state) => state.hydrateCatalog);
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const wished = useWishlistStore((state) => state.ids.includes(product.id));

  const variant = product.variants[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06 }}
      className="group relative"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-[var(--surface-soft)]">
        <Link href={`/product/${product.slug}`}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        </Link>

        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {product.isNew && (
            <Badge className="bg-white/95 text-[var(--primary)]">New</Badge>
          )}
          {product.isOnSale && (
            <Badge className="bg-[var(--accent)] text-[var(--primary)]">Sale</Badge>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle wishlist"
          onClick={() => {
            toggleWishlist(product.id);
            toast.success(wished ? "Removed from wishlist" : "Saved to wishlist");
          }}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center bg-white/90 text-[var(--primary)] opacity-100 transition md:opacity-0 md:group-hover:opacity-100"
        >
          <Heart
            className={`h-4 w-4 transition ${wished ? "fill-[var(--error)] text-[var(--error)] scale-110" : ""}`}
          />
        </button>

        <button
          type="button"
          onClick={async () => {
            if (!variant) return;
            await hydrateCatalog();
            addItem(product.id, variant.id);
            toast.success("Added to bag");
          }}
          className="absolute inset-x-3 bottom-3 flex h-11 translate-y-3 items-center justify-center gap-2 bg-[var(--primary)] text-xs font-semibold uppercase tracking-[0.18em] text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ShoppingBag className="h-4 w-4" />
          Quick Add
        </button>
      </div>

      <div className="mt-4 space-y-1.5">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
          {product.brandName}
        </p>
        <Link
          href={`/product/${product.slug}`}
          className="block font-medium leading-snug transition hover:text-[var(--accent-hover)]"
        >
          {product.name}
        </Link>
        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold">{formatCurrency(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-[var(--muted)] line-through">
              {formatCurrency(product.compareAtPrice)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 text-xs text-[var(--muted)]">
          <Star className="h-3.5 w-3.5 fill-[var(--accent)] text-[var(--accent)]" />
          {product.rating} · {product.reviewCount} reviews
        </div>
      </div>
    </motion.article>
  );
}
