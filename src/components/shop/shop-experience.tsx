"use client";

import { useEffect, useMemo, useState } from "react";
import type { Brand, Collection, Product } from "@/types";
import { ProductCard } from "@/components/shared/product-card";
import { ProductCardSkeleton } from "@/components/shared/skeleton";
import { cn, formatCurrency } from "@/lib/utils";
import {
  fetchBrandsClient,
  fetchCollectionsClient,
  fetchProductsClient,
} from "@/lib/data/catalog";

type SortKey = "newest" | "popular" | "rating" | "price-asc" | "price-desc";
type Preset = "all" | "new" | "bestseller" | "sale";

const genders = ["all", "men", "women", "unisex"] as const;
const categories = [
  "all",
  "clothing",
  "streetwear",
  "luxury",
  "shoes",
  "bags",
  "accessories",
  "beauty",
] as const;

function matchesPreset(product: Product, preset: Preset) {
  if (preset === "new") return product.isNew;
  if (preset === "bestseller") return product.isBestSeller;
  if (preset === "sale") return product.isOnSale;
  return true;
}

export function ShopExperience({
  title = "Shop",
  subtitle = "Premium filtering across the full Trendy Closet catalog.",
  preset = "all",
  initialProducts = [],
  initialBrands = [],
  initialCollections = [],
}: {
  title?: string;
  subtitle?: string;
  preset?: Preset;
  initialProducts?: Product[];
  initialBrands?: Brand[];
  initialCollections?: Collection[];
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [brands, setBrands] = useState<Brand[]>(initialBrands);
  const [collections, setCollections] = useState<Collection[]>(initialCollections);
  const [loading, setLoading] = useState(initialProducts.length === 0);
  const [gender, setGender] = useState<(typeof genders)[number]>("all");
  const [category, setCategory] = useState<(typeof categories)[number]>("all");
  const [brandId, setBrandId] = useState("all");
  const [collectionId, setCollectionId] = useState("all");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1500);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [size, setSize] = useState("all");
  const [color, setColor] = useState("all");
  const [sort, setSort] = useState<SortKey>("newest");

  useEffect(() => {
    let active = true;
    Promise.all([fetchProductsClient(), fetchBrandsClient(), fetchCollectionsClient()])
      .then(([nextProducts, nextBrands, nextCollections]) => {
        if (!active) return;
        setProducts(nextProducts);
        setBrands(nextBrands);
        setCollections(nextCollections);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const sizes = useMemo(
    () =>
      Array.from(
        new Set(products.flatMap((product) => product.variants.map((v) => v.size)))
      ).slice(0, 12),
    [products]
  );
  const colors = useMemo(
    () =>
      Array.from(
        new Set(products.flatMap((product) => product.variants.map((v) => v.color)))
      ),
    [products]
  );

  const filtered = useMemo(() => {
    let list = products.filter((product) => {
      if (!matchesPreset(product, preset)) return false;
      if (gender !== "all" && product.gender !== gender) return false;
      if (category !== "all" && product.category !== category) return false;
      if (brandId !== "all" && product.brandId !== brandId) return false;
      if (collectionId !== "all" && !product.collectionIds.includes(collectionId)) {
        return false;
      }
      if (product.price < minPrice || product.price > maxPrice) return false;
      if (product.rating < minRating) return false;
      if (inStockOnly && !product.variants.some((variant) => variant.stock > 0)) {
        return false;
      }
      if (size !== "all" && !product.variants.some((variant) => variant.size === size)) {
        return false;
      }
      if (color !== "all" && !product.variants.some((variant) => variant.color === color)) {
        return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sort === "newest") return +new Date(b.createdAt) - +new Date(a.createdAt);
      if (sort === "popular") {
        return Number(b.isBestSeller) - Number(a.isBestSeller) || b.reviewCount - a.reviewCount;
      }
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "price-asc") return a.price - b.price;
      return b.price - a.price;
    });

    return list;
  }, [
    brandId,
    category,
    collectionId,
    color,
    gender,
    inStockOnly,
    maxPrice,
    minPrice,
    minRating,
    preset,
    products,
    size,
    sort,
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <div className="mb-10 max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--accent-hover)]">
          Catalog
        </p>
        <h1 className="mt-3 font-display text-4xl md:text-6xl">{title}</h1>
        <p className="mt-4 text-[var(--muted)]">{subtitle}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit space-y-6 border border-black/10 bg-white/60 p-5 backdrop-blur">
          <FilterGroup label="Gender">
            <div className="flex flex-wrap gap-2">
              {genders.map((item) => (
                <Chip key={item} active={gender === item} onClick={() => setGender(item)}>
                  {item}
                </Chip>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup label="Category">
            <select
              className="h-11 w-full border border-black/10 bg-white px-3 text-sm"
              value={category}
              onChange={(event) => setCategory(event.target.value as typeof category)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </FilterGroup>

          <FilterGroup label="Brand">
            <select
              className="h-11 w-full border border-black/10 bg-white px-3 text-sm"
              value={brandId}
              onChange={(event) => setBrandId(event.target.value)}
            >
              <option value="all">All brands</option>
              {brands.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.name}
                </option>
              ))}
            </select>
          </FilterGroup>

          <FilterGroup label="Collection">
            <select
              className="h-11 w-full border border-black/10 bg-white px-3 text-sm"
              value={collectionId}
              onChange={(event) => setCollectionId(event.target.value)}
            >
              <option value="all">All collections</option>
              {collections.map((collection) => (
                <option key={collection.id} value={collection.id}>
                  {collection.name}
                </option>
              ))}
            </select>
          </FilterGroup>

          <FilterGroup label="Size">
            <select
              className="h-11 w-full border border-black/10 bg-white px-3 text-sm"
              value={size}
              onChange={(event) => setSize(event.target.value)}
            >
              <option value="all">All sizes</option>
              {sizes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </FilterGroup>

          <FilterGroup label="Color">
            <select
              className="h-11 w-full border border-black/10 bg-white px-3 text-sm"
              value={color}
              onChange={(event) => setColor(event.target.value)}
            >
              <option value="all">All colors</option>
              {colors.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </FilterGroup>

          <FilterGroup label={`Price (${formatCurrency(minPrice)} – ${formatCurrency(maxPrice)})`}>
            <div className="space-y-3">
              <input
                type="range"
                min={0}
                max={1500}
                value={minPrice}
                onChange={(event) => setMinPrice(Number(event.target.value))}
                className="w-full accent-[var(--accent)]"
              />
              <input
                type="range"
                min={0}
                max={1500}
                value={maxPrice}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
                className="w-full accent-[var(--accent)]"
              />
            </div>
          </FilterGroup>

          <FilterGroup label="Rating">
            <select
              className="h-11 w-full border border-black/10 bg-white px-3 text-sm"
              value={minRating}
              onChange={(event) => setMinRating(Number(event.target.value))}
            >
              <option value={0}>Any rating</option>
              <option value={4}>4+</option>
              <option value={4.5}>4.5+</option>
            </select>
          </FilterGroup>

          <label className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(event) => setInStockOnly(event.target.checked)}
              className="accent-[var(--accent)]"
            />
            In stock only
          </label>
        </aside>

        <div>
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[var(--muted)]">
              {loading ? "Loading…" : `${filtered.length} products`}
            </p>
            <select
              className="h-11 border border-black/10 bg-white px-3 text-sm"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
            >
              <option value="newest">Newest</option>
              <option value="popular">Popular</option>
              <option value="rating">Best Rated</option>
              <option value="price-asc">Price Low → High</option>
              <option value="price-desc">Price High → Low</option>
            </select>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
              {Array.from({ length: 6 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
              {filtered.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
          {!loading && filtered.length === 0 && (
            <div className="border border-dashed border-black/15 py-20 text-center">
              <p className="font-display text-3xl">No pieces match</p>
              <p className="mt-2 text-[var(--muted)]">Adjust filters to expand results.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
        {label}
      </p>
      {children}
    </div>
  );
}

function Chip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "h-9 px-3 text-xs font-semibold uppercase tracking-[0.14em] transition",
        active ? "bg-[var(--primary)] text-white" : "bg-black/5 hover:bg-black/10"
      )}
    >
      {children}
    </button>
  );
}
