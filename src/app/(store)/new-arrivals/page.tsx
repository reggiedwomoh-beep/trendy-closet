import type { Metadata } from "next";
import { ShopExperience } from "@/components/shop/shop-experience";
import { getBrands, getCollections, getProducts } from "@/lib/data/catalog";

export const metadata: Metadata = {
  title: "New Arrivals",
};

export const dynamic = "force-dynamic";

export default async function NewArrivalsPage() {
  const [products, brands, collections] = await Promise.all([
    getProducts(),
    getBrands(),
    getCollections(),
  ]);

  return (
    <ShopExperience
      title="New Arrivals"
      subtitle="The latest drops across streetwear, luxury, and essentials."
      preset="new"
      initialProducts={products}
      initialBrands={brands}
      initialCollections={collections}
    />
  );
}
