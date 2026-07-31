"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { images } from "@/lib/images";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, x: -32 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  return (
    <section id="top" className="relative min-h-72svh overflow-hidden sm:min-h-80svh lg:min-h-85svh">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={images.hero}
          alt="Barista preparing pour-over coffee in a warm cafe"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>
      <div
        className="absolute inset-0 bg-linear-to-r from-primary/90 via-primary/60 to-primary/25"
        aria-hidden="true"
      />

      <div className="section-shell-wide relative flex min-h-72svh items-center py-16 sm:min-h-80svh sm:py-20 lg:min-h-85svh">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-xl text-white"
        >
          <motion.h1
            variants={item}
            className="font-display text-4xl leading-tight sm:text-5xl lg:text-[3.25rem]"
          >
            Artisanal Brew
            <br />
            &amp; Hearth
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-5 max-w-md text-sm leading-7 text-white/80 sm:text-base"
          >
            Quiet precision meets modern comfort. Every cup is roasted in small
            batches and brewed with the care of a neighborhood hearth.
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <motion.a
              href="#shop"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary"
            >
              Shop Now
            </motion.a>
            <motion.a
              href="/menu"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-outlined-light"
            >
              View Menu
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
