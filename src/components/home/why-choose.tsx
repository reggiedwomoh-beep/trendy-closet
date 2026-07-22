"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Headphones, PackageCheck, RefreshCcw, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";

const items = [
  {
    icon: BadgeCheck,
    title: "Authentic Products",
    description: "Verified vendors and quality-controlled inventory you can trust.",
  },
  {
    icon: PackageCheck,
    title: "Fast Delivery",
    description: "Express logistics across Ghana with real-time order tracking.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description: "Paystack, Flutterwave, and Stripe with encrypted checkout.",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    description: "Hassle-free exchanges and returns within a flexible window.",
  },
  {
    icon: Headphones,
    title: "Premium Support",
    description: "24/7 concierge support for customers, vendors, and partners.",
  },
];

export function WhyChoose() {
  return (
    <section className="bg-[var(--primary)] py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="The Standard"
          title="Why Choose Trendy Closet"
          description="Built for trust, speed, and a luxury shopping experience at scale."
          className="text-white [&_p]:text-white/65"
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-[var(--accent)]/50 hover:bg-white/8"
            >
              <item.icon className="h-6 w-6 text-[var(--accent)]" />
              <h3 className="mt-5 font-display text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
