import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCollections } from "@/lib/data/catalog";

export const metadata: Metadata = {
  title: "Collections",
};

export const dynamic = "force-dynamic";

export default async function CollectionsPage() {
  const collections = await getCollections();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--accent-hover)]">
        Editorial Edits
      </p>
      <h1 className="mt-3 font-display text-5xl md:text-6xl">Collections</h1>
      <p className="mt-4 max-w-2xl text-[var(--muted)]">
        Explore fashion worlds designed for every mood, season, and silhouette.
      </p>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {collections.map((collection) => (
          <Link
            key={collection.id}
            href={`/shop?collection=${collection.slug}`}
            className="group relative block aspect-[4/5] overflow-hidden"
          >
            <Image
              src={collection.image}
              alt={collection.name}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                {collection.productCount} pieces
              </p>
              <h2 className="mt-2 font-display text-3xl">{collection.name}</h2>
              <p className="mt-2 text-sm text-white/70">{collection.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
