"use client";

import { motion } from "framer-motion";

const messages = [
  "Free Shipping Above GHS 500",
  "Easy Returns",
  "Secure Checkout",
  "24/7 Support",
];

export function TopBar() {
  return (
    <div className="relative overflow-hidden bg-[var(--primary)] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-8 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em]">
        {messages.map((message, index) => (
          <motion.span
            key={message}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="hidden whitespace-nowrap sm:inline"
          >
            {message}
          </motion.span>
        ))}
        <span className="sm:hidden">Free Shipping Above GHS 500</span>
      </div>
    </div>
  );
}
