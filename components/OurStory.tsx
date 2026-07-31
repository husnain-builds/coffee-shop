"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { images } from "@/lib/images";

export function OurStory() {
  return (
    <section id="story" className="bg-neutral py-16 sm:py-24">
      <div className="section-shell-wide grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="card relative aspect-4/5 overflow-hidden"
        >
          <Image
            src={images.roaster}
            alt="Coffee roaster with steam rising"
            fill
            className="object-cover grayscale"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.08 }}
        >
          <p className="label text-text-muted">Our Coffee</p>
          <h2 className="mt-4 font-display text-3xl leading-tight text-primary sm:text-4xl">
            Our Story: From Bean
            <br className="hidden sm:block" />
            {" "}to Hearth
          </h2>
          <p className="mt-5 text-sm leading-7 text-text-muted sm:text-base">
            We began with a simple belief: coffee should feel like coming home.
            Every lot we roast is chosen for clarity and character, then profiled
            by hand until the cup tells the story of where it was grown.
          </p>
          <p className="mt-4 text-sm leading-7 text-text-muted sm:text-base">
            From the first crack in the roaster to the final pour at the bar, we
            treat each step as craft—not commodity. That is the hearth we invite
            you into.
          </p>
          <Link
            href="/our-story"
            className="mt-8 inline-block border-b border-primary pb-1 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
          >
            Read our full story
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
