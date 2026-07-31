"use client";

const items = [
  "Single Origin",
  "Small Batch Roasts",
  "Pour-Over Bar",
  "Hearth Rewards",
  "Seattle Craft",
  "Seasonal Specialties",
  "Artisan Espresso",
  "Zero-Waste Perks",
];

export function HorizontalMarquee() {
  const track = [...items, ...items];

  return (
    <section
      aria-hidden="true"
      className="overflow-hidden border-y border-[var(--neutral-border)] bg-primary py-4"
    >
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {track.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="inline-flex items-center gap-10 text-sm font-medium uppercase tracking-[0.18em] text-white/90"
          >
            {item}
            <span className="text-tertiary">◆</span>
          </span>
        ))}
      </div>
    </section>
  );
}
