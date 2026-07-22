import type { Metadata } from "next";
import { ShopExperience } from "@/components/shop/shop-experience";
import { getBrands, getCollections, getProducts } from "@/lib/data/catalog";

export const metadata: Metadata = {
  title: "Shop",
};

export const dynamic = "force-dynamic";

export default async function ShopPage() {
  const [products, brands, collections] = await Promise.all([
    getProducts(),
    getBrands(),
    getCollections(),
  ]);

  return (
    <ShopExperience
      initialProducts={products}
      initialBrands={brands}
      initialCollections={collections}
    />
  );
}
