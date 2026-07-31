"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { images } from "@/lib/images";
import { SlideIn } from "@/components/motion/SlideIn";

const stats = [
  { value: "8+", label: "Years roasting" },
  { value: "12", label: "Origin partners" },
  { value: "5 kg", label: "Max batch size" },
  { value: "6", label: "Pour-over seats" },
];

const founders = [
  {
    name: "Mara Chen",
    role: "Co-founder & Head Roaster",
    bio: "Raised in Taipei on her grandmother's morning pour-overs. Mara profiles every lot by hand and still cups each batch before it hits the shelf.",
    image: images.menuPourOverEthiopia,
  },
  {
    name: "Eli Ortiz",
    role: "Co-founder & Bar Director",
    bio: "A decade behind Portland espresso bars taught Eli that temperature and timing are everything. He trains the team and dials in the bar every morning.",
    image: images.menuEspresso,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Source",
    body: "We buy seasonally from farms we know by name — visiting Huila, Antigua, and Nyeri twice a year to cup at origin.",
    image: images.brewColombia,
  },
  {
    step: "02",
    title: "Roast",
    body: "Small 5 kg batches on our drum roaster. Light-to-medium profiles that preserve origin character over dark uniformity.",
    image: images.roaster,
  },
  {
    step: "03",
    title: "Brew",
    body: "Espresso dialed daily. Pour-overs timed to the second. Every drink tasted before it leaves the bar.",
    image: images.pourOver,
  },
  {
    step: "04",
    title: "Serve",
    body: "Your cup arrives at the hearth — warm wood, quiet conversation, and the smell of fresh grind in the air.",
    image: images.cafeCollective,
  },
];

const milestones = [
  {
    year: "2018",
    title: "A garage roaster and a dream",
    body: "Mara and Eli bought a secondhand drum roaster and twelve kilos of Ethiopian Yirgacheffe. Weekends smelled like first crack and possibility.",
    image: images.brewEthiopia,
  },
  {
    year: "2020",
    title: "The first hearth opens",
    body: "Pioneer Square welcomed our six-seat pour-over bar. Guests could watch beans drop from roaster to grinder to cup — craft made visible.",
    image: images.cafeCollective,
  },
  {
    year: "2023",
    title: "Direct trade, deeper roots",
    body: "Formal partnerships with three origin farms. We pay above fair-trade minimums and share harvest stories on every bag label.",
    image: images.brewGuatemala,
  },
  {
    year: "Today",
    title: "A neighborhood ritual",
    body: "The roaster fires before dawn. Regulars claim the window seats. We know your order — and you know ours is always worth the walk.",
    image: images.hero,
  },
];

const origins = [
  { region: "Ethiopia", note: "Floral Yirgacheffe & bright Sidama" },
  { region: "Colombia", note: "Huila sweetness & soft nutty finish" },
  { region: "Guatemala", note: "Antigua chocolate & volcanic spice" },
  { region: "Kenya", note: "AA Reserve blackcurrant & wine-like body" },
];

const values = [
  {
    icon: "☕",
    title: "Small batches",
    body: "We roast in 5 kg lots, cup every batch, and never ship a profile we wouldn't serve at the bar ourselves.",
  },
  {
    icon: "⏳",
    title: "Slow brewing",
    body: "Espresso is dialed daily. Pour-overs get a full three minutes. Good coffee cannot be rushed.",
  },
  {
    icon: "🏠",
    title: "Open hearth",
    body: "Our space is built for lingering — remote work mornings, afternoon readings, and the quiet joy of a well-made cup.",
  },
  {
    icon: "🌱",
    title: "Sustainable sourcing",
    body: "Direct relationships, seasonal buying, and compostable cups. Less waste, more respect for the people who grow our beans.",
  },
];

export function OurStoryDetail() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-62svh overflow-hidden sm:min-h-68svh">
        <motion.div
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={images.hero}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
        <div
          className="absolute inset-0 bg-linear-to-r from-primary/92 via-primary/70 to-primary/35"
          aria-hidden="true"
        />

        <div className="section-shell-wide relative flex min-h-62svh flex-col justify-end pb-12 pt-28 sm:min-h-68svh sm:pb-16 sm:pt-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-3xl text-white"
          >
            <p className="label text-white/70">Est. 2018 · Seattle</p>
            <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl lg:text-[3.5rem]">
              From Bean
              <br />
              to Hearth
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Coffee should feel like coming home. This is the story of two
              roasters, one garage, and a neighborhood that grew around the
              smell of fresh grind.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-b border-neutral-border bg-white">
        <div className="section-shell-wide grid grid-cols-2 gap-px bg-neutral-border sm:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="bg-white px-4 py-6 text-center sm:px-6 sm:py-8"
            >
              <p className="font-display text-3xl text-primary sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-text-muted sm:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pull quote */}
      <section className="section-shell-wide py-14 sm:py-20">
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="relative border-l-4 border-tertiary pl-6 sm:pl-10"
        >
          <p className="font-display text-2xl leading-snug text-primary sm:text-3xl lg:text-4xl">
            &ldquo;We didn&apos;t set out to build a coffee company. We set out
            to build a place where the cup in your hands feels like it was made
            just for you.&rdquo;
          </p>
          <footer className="mt-6 text-sm text-text-muted">
            — Mara Chen, Co-founder
          </footer>
        </motion.blockquote>
      </section>

      {/* Founders */}
      <section className="bg-neutral-muted py-14 sm:py-20">
        <div className="section-shell-wide">
          <SlideIn>
            <p className="label text-text-muted">The people behind the bar</p>
            <h2 className="mt-3 font-display text-3xl text-primary sm:text-4xl">
              Meet the founders
            </h2>
          </SlideIn>

          <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {founders.map((founder, index) => (
              <motion.article
                key={founder.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="card overflow-hidden shadow-card"
              >
                <div className="grid sm:grid-cols-[140px_1fr] lg:grid-cols-1 xl:grid-cols-[160px_1fr]">
                  <div className="relative aspect-square bg-neutral-muted sm:aspect-auto sm:min-h-full">
                    <Image
                      src={founder.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 160px"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <p className="label text-tertiary">{founder.role}</p>
                    <h3 className="mt-2 font-display text-2xl text-primary">
                      {founder.name}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-text-muted sm:text-base">
                      {founder.bio}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Bean to cup process */}
      <section className="section-shell-wide py-14 sm:py-20">
        <SlideIn>
          <p className="label text-text-muted">How we work</p>
          <h2 className="mt-3 font-display text-3xl text-primary sm:text-4xl">
            Bean to hearth
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-text-muted sm:text-base">
            Four steps. No shortcuts. Every cup passes through hands that care
            about the details.
          </p>
        </SlideIn>

        <div className="horizontal-scroll-row mt-10 flex gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
          {processSteps.map((step, index) => (
            <motion.article
              key={step.step}
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="card w-[min(82vw,280px)] shrink-0 overflow-hidden lg:w-auto"
            >
              <div className="relative aspect-16/10 bg-neutral-muted">
                <Image
                  src={step.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 82vw, 25vw"
                />
                <span className="absolute left-3 top-3 rounded-(--radius) bg-primary/85 px-2.5 py-1 font-display text-sm text-white">
                  {step.step}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-text-muted">
                  {step.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Origin partners */}
      <section className="border-y border-neutral-border bg-primary py-14 text-white sm:py-20">
        <div className="section-shell-wide">
          <SlideIn>
            <p className="label text-white/60">Where our beans come from</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Origin partners
            </h2>
          </SlideIn>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {origins.map((origin, index) => (
              <motion.div
                key={origin.region}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-(--radius-lg) border border-white/15 bg-white/5 p-5 backdrop-blur-sm sm:p-6"
              >
                <h3 className="font-display text-xl">{origin.region}</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  {origin.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-shell-wide py-14 sm:py-20">
        <SlideIn>
          <p className="label text-text-muted">Our journey</p>
          <h2 className="mt-3 font-display text-3xl text-primary sm:text-4xl">
            Milestones
          </h2>
        </SlideIn>

        <ol className="mt-12 space-y-12 lg:space-y-16">
          {milestones.map((item, index) => {
            const imageFirst = index % 2 === 0;

            return (
              <motion.li
                key={item.year}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12"
              >
                <div
                  className={`relative aspect-16/10 overflow-hidden rounded-(--radius-lg) bg-neutral-muted lg:aspect-4/3 ${
                    imageFirst ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-primary/50 to-transparent" />
                  <span className="absolute bottom-4 left-4 rounded-(--radius) bg-white/90 px-3 py-1 font-display text-lg text-primary">
                    {item.year}
                  </span>
                </div>

                <div className={imageFirst ? "lg:order-2" : "lg:order-1"}>
                  <p className="label text-tertiary lg:hidden">{item.year}</p>
                  <h3 className="mt-2 font-display text-2xl text-primary sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-text-muted sm:text-base">
                    {item.body}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </section>

      {/* Values */}
      <section className="bg-neutral-muted py-14 sm:py-20">
        <div className="section-shell-wide">
          <SlideIn>
            <p className="label text-text-muted">What guides us</p>
            <h2 className="mt-3 font-display text-3xl text-primary sm:text-4xl">
              What we stand for
            </h2>
          </SlideIn>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {values.map((value, index) => (
              <motion.article
                key={value.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="card flex gap-4 p-6 sm:p-8"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary-light text-xl"
                  aria-hidden="true"
                >
                  {value.icon}
                </span>
                <div>
                  <h3 className="font-display text-xl text-primary">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-text-muted">
                    {value.body}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Full-bleed cafe */}
      <section className="relative min-h-90 overflow-hidden sm:min-h-105">
        <Image
          src={images.cafeCollective}
          alt="Guests gathered at The Artisan Roast"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-primary/55" aria-hidden="true" />
        <div className="section-shell-wide relative flex min-h-90 items-center py-16 sm:min-h-105">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-xl text-white"
          >
            <h2 className="font-display text-3xl sm:text-4xl">
              More than a coffee shop
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
              The Coffee Collective space is a shared table — for remote work,
              quiet reading, and the kind of conversations that only happen
              over a second cup.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-neutral-border bg-neutral py-14 sm:py-20">
        <div className="section-shell-wide text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-3xl text-primary sm:text-4xl">
              Visit the hearth
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-text-muted sm:text-base">
              Pull up a chair, order from the bar, and stay awhile. We&apos;d
              love to pour your next cup.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/find-us" className="btn-primary w-full sm:w-auto">
                Find Us
              </Link>
              <Link href="/menu" className="btn-outlined w-full sm:w-auto">
                View Menu
              </Link>
              <Link href="/loyalty" className="btn-outlined w-full sm:w-auto">
                Join Rewards
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
