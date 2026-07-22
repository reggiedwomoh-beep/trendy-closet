import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getBrands } from "@/lib/data/catalog";

export const metadata: Metadata = {
  title: "Brands",
};

export const dynamic = "force-dynamic";

export default async function BrandsPage() {
  const brands = await getBrands();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--accent-hover)]">
        House Partners
      </p>
      <h1 className="mt-3 font-display text-5xl md:text-6xl">Brands</h1>
      <p className="mt-4 max-w-2xl text-[var(--muted)]">
        Discover labels defining modern fashion culture — from Accra street labs to global luxury houses.
      </p>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {brands.map((brand) => (
          <Link
            key={brand.id}
            href={`/shop?brand=${brand.slug}`}
            className="group grid overflow-hidden border border-black/10 bg-white/50 md:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="relative min-h-64">
              <Image
                src={brand.cover}
                alt={brand.name}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-7">
              <p className="font-display text-3xl">{brand.name}</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                {brand.description}
              </p>
              {brand.featured && (
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-hover)]">
                  Featured Partner
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
