"use client";

import { motion } from "framer-motion";
import { images } from "@/lib/images";

export function LoyaltyHero() {
  return (
    <section className="loyalty-hero relative overflow-hidden px-6 pb-28 pt-16 text-center sm:px-10 sm:pb-32 sm:pt-20">
      <div
        className="absolute inset-0 bg-[length:280px_280px] opacity-35"
        style={{ backgroundImage: `url(${images.loyaltyHero})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-primary/80"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-2xl"
      >
        <h1 className="font-display text-4xl text-white sm:text-5xl lg:text-[3.25rem]">
          Gather Around
          <br />
          the Hearth
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/80 sm:text-base">
          Join our community of coffee lovers. Earn Beans with every visit,
          unlock exclusive roasts, and celebrate the craft together.
        </p>
        <button type="button" className="btn-tertiary mt-8">
          Join Hearth Rewards
        </button>
      </motion.div>
    </section>
  );
}
