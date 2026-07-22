"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { Star } from "lucide-react";
import type { Testimonial } from "@/types";
import { SectionHeading } from "@/components/shared/section-heading";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" });

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
      <SectionHeading
        eyebrow="Social Proof"
        title="Loved By Modern Fashionists"
        description="Real voices from customers, creators, and boutique partners."
        align="center"
      />
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-5">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="min-w-[85%] border border-black/10 bg-white/70 p-8 backdrop-blur sm:min-w-[55%] lg:min-w-[38%]"
            >
              <div className="mb-5 flex gap-1">
                {Array.from({ length: item.rating }).map((_, index) => (
                  <Star
                    key={index}
                    className="h-4 w-4 fill-[var(--accent)] text-[var(--accent)]"
                  />
                ))}
              </div>
              <p className="font-display text-2xl leading-snug">&ldquo;{item.quote}&rdquo;</p>
              <div className="mt-8 flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden">
                  <Image src={item.avatar} alt={item.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-[var(--muted)]">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
