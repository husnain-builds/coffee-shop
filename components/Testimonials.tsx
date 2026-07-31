"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote:
      "Brew Lab changed how I think about coffee. Every visit feels like a discovery — the baristas truly care about the craft.",
    name: "Shalina Hayden",
    role: "Regular since 2019",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    quote:
      "The cappuccino here is unmatched. Perfect foam, perfect temperature, every single time. This is my daily ritual.",
    name: "Marcus Chen",
    role: "Coffee enthusiast",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    quote:
      "We hosted our company event here and the team went above and beyond. The private tasting was unforgettable.",
    name: "Elena Rodriguez",
    role: "Event organizer",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const prev = () =>
    setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className="bean-pattern py-16 sm:py-24">
      <div className="section-shell-wide">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-display text-3xl font-bold text-brown-dark sm:text-4xl"
        >
          What Our Customer Says
        </motion.h2>

        <div className="relative mx-auto mt-12 max-w-2xl">
          <button
            type="button"
            onClick={prev}
            className="absolute -left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-tan text-brown-dark transition-colors hover:bg-tan-light sm:-left-14"
            aria-label="Previous testimonial"
          >
            ←
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
              className="relative rounded-sm bg-brown-dark px-8 pb-10 pt-16 text-center text-white sm:px-12"
            >
              <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                <div className="relative h-20 w-20 overflow-hidden rounded-full border-4 border-cream">
                  <Image
                    src={current.avatar}
                    alt={current.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
              </div>

              <p className="text-sm leading-7 text-white/85 sm:text-base">
                &ldquo;{current.quote}&rdquo;
              </p>

              <div className="mt-6 flex justify-center gap-1" aria-label="5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-amber-400">
                    ★
                  </span>
                ))}
              </div>

              <p className="mt-4 font-display text-lg font-bold">
                {current.name}
              </p>
              <p className="text-xs text-white/50">{current.role}</p>
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={next}
            className="absolute -right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-tan text-brown-dark transition-colors hover:bg-tan-light sm:-right-14"
            aria-label="Next testimonial"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
