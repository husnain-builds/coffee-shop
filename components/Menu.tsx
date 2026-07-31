"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

type Category = "all" | "black" | "espresso" | "doppio";

const drinks: {
  name: string;
  category: Category;
  image: string;
  price: string;
}[] = [
  {
    name: "Cappuccino",
    category: "espresso",
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e1d9?w=400&q=80",
    price: "$5",
  },
  {
    name: "Americano",
    category: "black",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80",
    price: "$4",
  },
  {
    name: "Espresso",
    category: "espresso",
    image:
      "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&q=80",
    price: "$4",
  },
  {
    name: "Doppio",
    category: "doppio",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80",
    price: "$5",
  },
  {
    name: "Latte",
    category: "espresso",
    image:
      "https://images.unsplash.com/photo-1561882468-8940e64d2a8f?w=400&q=80",
    price: "$6",
  },
  {
    name: "Cold Brew",
    category: "black",
    image:
      "https://images.unsplash.com/photo-1517487881594-2786d3e2b0d0?w=400&q=80",
    price: "$5",
  },
];

const tabs: { id: Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "black", label: "Black" },
  { id: "espresso", label: "Espresso" },
  { id: "doppio", label: "Doppio" },
];

export function Menu() {
  const [active, setActive] = useState<Category>("all");
  const filtered =
    active === "all" ? drinks : drinks.filter((d) => d.category === active);
  const visible = filtered.slice(0, 3);

  return (
    <section id="menu" className="bg-tan py-16 sm:py-24">
      <div className="section-shell-wide">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold text-brown-dark sm:text-4xl">
            Best Selling Item
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-brown-dark/70">
            Explore our most loved drinks, crafted with precision and served
            with care.
          </p>
        </motion.div>

        <div className="mt-10 flex flex-wrap justify-center gap-6 sm:gap-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`text-sm font-semibold transition-colors ${
                active === tab.id
                  ? "text-brown-dark underline underline-offset-8"
                  : "text-brown-dark/50 hover:text-brown-dark/80"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((drink, index) => (
              <motion.article
                key={drink.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="overflow-hidden bg-cream shadow-md"
              >
                <div className="h-1 bg-brown-dark" />
                <div className="relative mx-auto mt-8 aspect-square w-[70%] overflow-hidden rounded-sm">
                  <Image
                    src={drink.image}
                    alt={drink.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 80vw, 33vw"
                  />
                </div>
                <div className="px-6 pb-8 pt-6 text-center">
                  <h3 className="font-display text-xl font-bold text-brown-dark">
                    {drink.name}
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">{drink.price}</p>
                  <a
                    href="#contact"
                    className="mt-5 inline-block text-sm font-semibold text-brown-dark underline underline-offset-4 transition-colors hover:text-brown-mid"
                  >
                    Order Now
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
