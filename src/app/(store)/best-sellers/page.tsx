import type { Metadata } from "next";
import { ShopExperience } from "@/components/shop/shop-experience";
import { getBrands, getCollections, getProducts } from "@/lib/data/catalog";

export const metadata: Metadata = {
  title: "Best Sellers",
};

export const dynamic = "force-dynamic";

export default async function BestSellersPage() {
  const [products, brands, collections] = await Promise.all([
    getProducts(),
    getBrands(),
    getCollections(),
  ]);

  return (
    <ShopExperience
      title="Best Sellers"
      subtitle="Most-loved pieces with proven demand and elite ratings."
      preset="bestseller"
      initialProducts={products}
      initialBrands={brands}
      initialCollections={collections}
    />
  );
}
