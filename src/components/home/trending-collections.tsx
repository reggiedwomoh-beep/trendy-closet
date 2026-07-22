"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Collection } from "@/types";
import { SectionHeading } from "@/components/shared/section-heading";

export function TrendingCollections({ collections }: { collections: Collection[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
      <SectionHeading
        eyebrow="Curated Worlds"
        title="Trending Collections"
        description="Interactive editorial edits spanning streetwear, luxury, summer, and everyday premium."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {collections.map((collection, index) => (
          <motion.div
            key={collection.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className={index === 0 ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""}
          >
            <Link
              href={`/collections?c=${collection.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden bg-[var(--surface-soft)] lg:aspect-auto lg:h-full lg:min-h-[280px]"
            >
              <Image
                src={collection.image}
                alt={collection.name}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
                  {collection.productCount} pieces
                </p>
                <h3 className="mt-2 font-display text-3xl">{collection.name}</h3>
                <p className="mt-2 max-w-sm text-sm text-white/75 opacity-0 transition duration-300 group-hover:opacity-100">
                  {collection.description}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
