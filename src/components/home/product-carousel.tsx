"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/types";
import { ProductCard } from "@/components/shared/product-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function ProductCarousel({
  products,
  eyebrow,
  title,
  description,
  href,
}: {
  products: Product[];
  eyebrow: string;
  title: string;
  description: string;
  href: string;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-4 flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            className="mb-0"
          />
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => emblaApi?.scrollPrev()}
              className="flex h-11 w-11 items-center justify-center border border-black/10 transition hover:bg-black/5"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => emblaApi?.scrollNext()}
              className="flex h-11 w-11 items-center justify-center border border-black/10 transition hover:bg-black/5"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4 md:gap-6">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="min-w-[70%] sm:min-w-[45%] md:min-w-[30%] lg:min-w-[23%]"
              >
                <ProductCard product={product} index={index} />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10">
          <Button asChild variant="outline">
            <Link href={href}>View All</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
