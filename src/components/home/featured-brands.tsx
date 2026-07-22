"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Brand } from "@/types";
import { SectionHeading } from "@/components/shared/section-heading";

export function FeaturedBrands({ brands }: { brands: Brand[] }) {
  const featured = brands.filter((brand) => brand.featured);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
      <SectionHeading
        eyebrow="House Partners"
        title="Featured Brands"
        description="A showcase of labels shaping modern fashion across Africa and beyond."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((brand, index) => (
          <motion.div
            key={brand.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <Link
              href={`/brands?b=${brand.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden bg-[var(--surface-soft)]"
            >
              <Image
                src={brand.cover}
                alt={brand.name}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="font-display text-2xl">{brand.name}</p>
                <p className="mt-2 text-sm text-white/70 line-clamp-2">{brand.description}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
