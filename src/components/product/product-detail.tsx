"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Heart, RotateCcw, Star, Truck } from "lucide-react";
import { motion } from "framer-motion";
import type { Product, Review } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/shared/product-card";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { toast } from "sonner";

export function ProductDetail({
  product,
  reviews,
  related,
}: {
  product: Product;
  reviews: Review[];
  related: Product[];
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.variants[0]?.color ?? "");
  const [selectedSize, setSelectedSize] = useState(product.variants[0]?.size ?? "");
  const addItem = useCartStore((state) => state.addItem);
  const hydrateCatalog = useCartStore((state) => state.hydrateCatalog);
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const wished = useWishlistStore((state) => state.ids.includes(product.id));

  const colors = useMemo(
    () =>
      Array.from(
        new Map(
          product.variants.map((variant) => [
            variant.color,
            { color: variant.color, hex: variant.colorHex },
          ])
        ).values()
      ),
    [product.variants]
  );

  const sizes = useMemo(
    () =>
      Array.from(
        new Set(
          product.variants
            .filter((variant) => variant.color === selectedColor)
            .map((variant) => variant.size)
        )
      ),
    [product.variants, selectedColor]
  );

  const variant = product.variants.find(
    (item) => item.color === selectedColor && item.size === selectedSize
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden bg-[var(--surface-soft)]">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0.4, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                priority
                className="object-cover transition duration-500 hover:scale-110"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
            <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em]">
              Zoom · 360° View
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {product.images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(index)}
                className={`relative aspect-[4/5] overflow-hidden ${
                  activeImage === index ? "ring-2 ring-[var(--accent)]" : ""
                }`}
              >
                <Image src={image} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">
            {product.brandName}
          </p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3">
            <p className="text-2xl font-semibold">{formatCurrency(product.price)}</p>
            {product.compareAtPrice && (
              <p className="text-[var(--muted)] line-through">
                {formatCurrency(product.compareAtPrice)}
              </p>
            )}
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm text-[var(--muted)]">
            <Star className="h-4 w-4 fill-[var(--accent)] text-[var(--accent)]" />
            {product.rating} · {product.reviewCount} reviews
          </div>
          <p className="mt-6 leading-relaxed text-[var(--muted)]">{product.description}</p>

          <div className="mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em]">Color</p>
            <div className="flex flex-wrap gap-2">
              {colors.map((color) => (
                <button
                  key={color.color}
                  type="button"
                  onClick={() => {
                    setSelectedColor(color.color);
                    const nextSize =
                      product.variants.find((item) => item.color === color.color)?.size ??
                      selectedSize;
                    setSelectedSize(nextSize);
                  }}
                  className={`flex h-10 items-center gap-2 border px-3 text-sm ${
                    selectedColor === color.color
                      ? "border-[var(--primary)]"
                      : "border-black/10"
                  }`}
                >
                  <span
                    className="h-4 w-4 rounded-full border border-black/10"
                    style={{ background: color.hex }}
                  />
                  {color.color}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em]">Size</p>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`h-11 min-w-12 px-3 text-sm ${
                    selectedSize === size
                      ? "bg-[var(--primary)] text-white"
                      : "border border-black/10 hover:bg-black/5"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <p>
              Stock:{" "}
              <span className={variant && variant.stock < 5 ? "text-[var(--error)]" : "text-[var(--success)]"}>
                {variant ? `${variant.stock} available` : "Select options"}
              </span>
            </p>
            <p className="inline-flex items-center gap-2 text-[var(--muted)]">
              <Truck className="h-4 w-4" /> Delivery in 2–4 days (Accra)
            </p>
            <p className="inline-flex items-center gap-2 text-[var(--muted)]">
              <RotateCcw className="h-4 w-4" /> Easy 7-day returns
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              size="lg"
              onClick={async () => {
                if (!variant) {
                  toast.error("Select color and size");
                  return;
                }
                await hydrateCatalog();
                addItem(product.id, variant.id);
                toast.success("Added to bag");
              }}
            >
              Add to Bag
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                toggleWishlist(product.id);
                toast.success(wished ? "Removed from wishlist" : "Saved to wishlist");
              }}
            >
              <Heart className={`h-4 w-4 ${wished ? "fill-[var(--error)] text-[var(--error)]" : ""}`} />
              Wishlist
            </Button>
          </div>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="font-display text-3xl">Reviews</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {reviews.length === 0 && (
            <p className="text-[var(--muted)]">No reviews yet for this piece.</p>
          )}
          {reviews.map((review) => (
            <article key={review.id} className="border border-black/10 bg-white/60 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">{review.userName}</p>
                <p className="text-sm">{review.rating}/5</p>
              </div>
              <p className="mt-2 font-medium">{review.title}</p>
              <p className="mt-2 text-sm text-[var(--muted)]">{review.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-3xl">Related Products</h2>
          <Link href="/shop" className="text-sm uppercase tracking-[0.16em]">
            View shop
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {related.map((item, index) => (
            <ProductCard key={item.id} product={item} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
