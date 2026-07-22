import type { Metadata } from "next";
import { ShopExperience } from "@/components/shop/shop-experience";
import { getBrands, getCollections, getProducts } from "@/lib/data/catalog";

export const metadata: Metadata = {
  title: "Sale",
};

export const dynamic = "force-dynamic";

export default async function SalePage() {
  const [products, brands, collections] = await Promise.all([
    getProducts(),
    getBrands(),
    getCollections(),
  ]);

  return (
    <ShopExperience
      title="Sale"
      subtitle="Exclusive member-ready markdowns without compromising premium quality."
      preset="sale"
      initialProducts={products}
      initialBrands={brands}
      initialCollections={collections}
    />
  );
}
