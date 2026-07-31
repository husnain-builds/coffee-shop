"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { images } from "@/lib/images";

const brews = [
  {
    tag: "Ethiopia",
    name: "Yirgacheffe",
    description: "Floral, bergamot, and bright citrus with a silky finish.",
    price: "$19.00",
    image: images.brewEthiopia,
  },
  {
    tag: "Guatemala",
    name: "Antigua",
    description: "Chocolate, caramel, and warm spice from volcanic soil.",
    price: "$18.00",
    image: images.brewGuatemala,
  },
  {
    tag: "Kenya",
    name: "AA Reserve",
    description: "Blackcurrant acidity with a clean, wine-like body.",
    price: "$21.00",
    image: images.brewKenya,
  },
  {
    tag: "Colombia",
    name: "Huila",
    description: "Brown sugar sweetness with a soft, nutty finish.",
    price: "$17.00",
    image: images.brewColombia,
  },
];

export function FeaturedBrews() {
  const [page, setPage] = useState(0);
  const visible = brews.slice(page, page + 3);
  const canPrev = page > 0;
  const canNext = page + 3 < brews.length;

  return (
    <section id="shop" className="bg-neutral py-16 sm:py-24">
      <div className="section-shell-wide">
        <div className="flex items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl text-primary sm:text-4xl">
              Featured Brews
            </h2>
            <p className="mt-2 text-sm text-text-muted">
              Seasonal single-origin roasts, available while they last.
            </p>
          </motion.div>

          <div className="hidden gap-2 sm:flex">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={!canPrev}
              className="btn-outlined !px-3 !py-3 disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Previous brews"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() =>
                setPage((p) => (p + 3 < brews.length ? p + 1 : p))
              }
              disabled={!canNext}
              className="btn-outlined !px-3 !py-3 disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Next brews"
            >
              →
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((brew, index) => (
              <motion.article
                key={brew.name}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="card overflow-hidden shadow-[0_8px_28px_rgba(60,42,33,0.06)]"
              >
                <div className="relative aspect-[4/3] bg-neutral-muted">
                  <Image
                    src={brew.image}
                    alt={brew.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <span className="tag-secondary">{brew.tag}</span>
                  <h3 className="mt-3 font-display text-xl text-primary">
                    {brew.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-text-muted">
                    {brew.description}
                  </p>
                  <p className="mt-4 font-display text-lg text-primary">
                    {brew.price}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
