"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { images } from "@/lib/images";
import { parsePrice } from "@/lib/cart";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { SlideIn } from "@/components/motion/SlideIn";
import { usePerPage } from "@/components/hooks/usePerPage";

const brews = [
  {
    id: "yirgacheffe",
    tag: "Ethiopia",
    name: "Yirgacheffe",
    description: "Floral, bergamot, and bright citrus with a silky finish.",
    price: "$19.00",
    image: images.brewEthiopia,
  },
  {
    id: "antigua",
    tag: "Guatemala",
    name: "Antigua",
    description: "Chocolate, caramel, and warm spice from volcanic soil.",
    price: "$18.00",
    image: images.brewGuatemala,
  },
  {
    id: "kenya-aa",
    tag: "Kenya",
    name: "AA Reserve",
    description: "Blackcurrant acidity with a clean, wine-like body.",
    price: "$21.00",
    image: images.brewKenya,
  },
  {
    id: "huila",
    tag: "Colombia",
    name: "Huila",
    description: "Brown sugar sweetness with a soft, nutty finish.",
    price: "$17.00",
    image: images.brewColombia,
  },
];

export function FeaturedBrews() {
  const perPage = usePerPage();
  const [page, setPage] = useState(0);
  const maxPage = Math.max(0, Math.ceil(brews.length / perPage) - 1);
  const activePage = Math.min(page, maxPage);
  const visible = brews.slice(
    activePage * perPage,
    activePage * perPage + perPage,
  );
  const canPrev = activePage > 0;
  const canNext = activePage < maxPage;

  return (
    <section id="shop" className="overflow-hidden bg-neutral py-16 sm:py-24">
      <div className="section-shell-wide">
        <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-6">
          <SlideIn className="min-w-0 flex-1">
            <h2 className="font-display text-3xl text-primary sm:text-4xl">
              Featured Brews
            </h2>
            <p className="mt-2 text-sm text-text-muted">
              Seasonal single-origin roasts, available while they last.
            </p>
          </SlideIn>

          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={!canPrev}
              className="btn-outlined btn-outlined-icon disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Previous brews"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
              disabled={!canNext}
              className="btn-outlined btn-outlined-icon disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Next brews"
            >
              →
            </button>
          </div>
        </div>

        <div className="relative mt-10 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${activePage}-${perPage}`}
              initial={{ opacity: 0, x: 56 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -56 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visible.map((brew, index) => (
                <motion.article
                  key={brew.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  whileHover={{ y: -6 }}
                  className="card overflow-hidden shadow-card"
                >
                  <div className="relative aspect-4/3 bg-neutral-muted">
                    <Image
                      src={brew.image}
                      alt={brew.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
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
                    <AddToCartButton
                      className="mt-5 w-full"
                      variant="primary"
                      item={{
                        id: brew.id,
                        name: brew.name,
                        price: parsePrice(brew.price),
                        priceLabel: brew.price,
                        image: brew.image,
                        category: "Featured Brew",
                      }}
                    />
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {maxPage > 0 ? (
          <div className="mt-6 flex justify-center gap-2">
            {Array.from({ length: maxPage + 1 }, (_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setPage(index)}
                aria-label={`Go to page ${index + 1}`}
                aria-current={activePage === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all ${
                  activePage === index
                    ? "w-8 bg-primary"
                    : "w-2 bg-primary/25 hover:bg-primary/40"
                }`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
