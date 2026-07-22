"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-[calc(100svh-7.5rem)] overflow-hidden luxury-grain">
      <Image
        src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=2200&h=1400&fit=crop"
        alt="Luxury fashion campaign"
        fill
        priority
        className="object-cover object-[center_20%]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

      <div className="relative mx-auto flex min-h-[calc(100svh-7.5rem)] max-w-7xl flex-col justify-end px-4 pb-16 pt-28 md:justify-center md:px-6 md:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[var(--accent)]"
        >
          TRENDY CLOSET
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="max-w-3xl font-display text-5xl leading-[1.05] text-white md:text-7xl lg:text-8xl"
        >
          Fashion That Defines Your Style
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="mt-6 max-w-xl text-base text-white/80 md:text-lg"
        >
          Discover premium fashion pieces curated for modern lifestyles.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <Button asChild variant="accent" size="lg">
            <Link href="/shop">Shop Now</Link>
          </Button>
          <Button asChild variant="soft" size="lg">
            <Link href="/collections">Explore Collections</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-[var(--primary)]"
          >
            <Link href="/vendor">Become a Vendor</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
