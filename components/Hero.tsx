"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { images } from "@/lib/images";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[85svh] overflow-hidden">
      <Image
        src={images.hero}
        alt="Barista preparing pour-over coffee in a warm cafe"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-linear-to-r from-primary/90 via-primary/60 to-primary/25"
        aria-hidden="true"
      />

      <div className="section-shell-wide relative flex min-h-[85svh] items-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="max-w-xl text-white"
        >
          <h1 className="font-display text-4xl leading-tight sm:text-5xl lg:text-[3.25rem]">
            Artisanal Brew
            <br />
            &amp; Hearth
          </h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/80 sm:text-base">
            Quiet precision meets modern comfort. Every cup is roasted in small
            batches and brewed with the care of a neighborhood hearth.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#shop" className="btn-primary">
              Shop Now
            </a>
            <a href="/menu" className="btn-outlined-light">
              View Menu
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
