import { Hero } from "@/components/home/hero";
import { TrendingCollections } from "@/components/home/trending-collections";
import { QuickShop } from "@/components/home/quick-shop";
import { AiRecommender } from "@/components/home/ai-recommender";
import { ProductCarousel } from "@/components/home/product-carousel";
import { FeaturedBrands } from "@/components/home/featured-brands";
import { WhyChoose } from "@/components/home/why-choose";
import { Testimonials } from "@/components/home/testimonials";
import { Referral } from "@/components/home/referral";
import { Newsletter } from "@/components/home/newsletter";
import { ProductCard } from "@/components/shared/product-card";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  getBrands,
  getCollections,
  getProducts,
  getReferralStats,
  getTestimonials,
} from "@/lib/data/catalog";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [products, brands, collections, testimonials, referralStats] = await Promise.all([
    getProducts(),
    getBrands(),
    getCollections(),
    getTestimonials(),
    getReferralStats(),
  ]);

  const newArrivals = products.filter((product) => product.isNew).slice(0, 12);
  const bestSellers = products.filter((product) => product.isBestSeller).slice(0, 8);

  return (
    <>
      <Hero />
      <TrendingCollections collections={collections} />
      <QuickShop products={products} />
      <AiRecommender products={products} collections={collections} />
      <ProductCarousel
        products={newArrivals}
        eyebrow="Just Dropped"
        title="New Arrivals"
        description="Fresh silhouettes and seasonal essentials, animated for discovery."
        href="/new-arrivals"
      />
      <section className="bg-[var(--surface)]/50 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Most Wanted"
            title="Best Sellers"
            description="Luxury product grid of pieces customers reorder again and again."
          />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {bestSellers.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>
      <FeaturedBrands brands={brands} />
      <WhyChoose />
      <Testimonials testimonials={testimonials} />
      <Referral stats={referralStats} />
      <Newsletter />
    </>
  );
}
