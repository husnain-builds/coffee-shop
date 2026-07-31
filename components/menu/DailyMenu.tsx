"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  dietaryFilters,
  espressoClassics,
  matchesDietaryFilter,
  matchesSearch,
  pourOverSelection,
  seasonalSpecialties,
  type DietaryFilter,
} from "@/lib/menu-data";
import { EspressoGrid } from "@/components/menu/EspressoGrid";
import { PourOverList } from "@/components/menu/PourOverList";
import { SeasonalGrid } from "@/components/menu/SeasonalGrid";

export function DailyMenu() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<DietaryFilter>("all");

  const filteredEspresso = useMemo(
    () =>
      espressoClassics.filter(
        (item) =>
          matchesDietaryFilter(item.tags, filter) &&
          matchesSearch(query, item.name, item.description, item.badge ?? ""),
      ),
    [filter, query],
  );

  const filteredPourOver = useMemo(
    () =>
      pourOverSelection.filter(
        (item) =>
          matchesDietaryFilter(item.tags, filter) &&
          matchesSearch(query, item.name, item.origin, item.notes),
      ),
    [filter, query],
  );

  const filteredSeasonal = useMemo(
    () =>
      seasonalSpecialties.filter(
        (item) =>
          matchesDietaryFilter(item.tags, filter) &&
          matchesSearch(
            query,
            item.name,
            item.description,
            item.badge ?? "",
            item.sublabel ?? "",
          ),
      ),
    [filter, query],
  );

  const hasResults =
    filteredEspresso.length > 0 ||
    filteredPourOver.length > 0 ||
    filteredSeasonal.length > 0;

  return (
    <div className="section-shell-wide pb-20 pt-10 sm:pb-28 sm:pt-14">
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="label text-text-muted">Handcrafted Selections</p>
          <h1 className="mt-3 font-display text-4xl text-primary sm:text-5xl">
            Our Daily Menu
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-text-muted sm:text-base">
            Sustainably sourced beans, roasted in small batches and brewed with
            the patience of a neighborhood hearth. Explore espresso classics,
            pour-over profiles, and seasonal specialties.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="w-full lg:max-w-sm lg:justify-self-end"
        >
          <label htmlFor="menu-search" className="sr-only">
            Search our brews
          </label>
          <div className="input-search w-full">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="shrink-0 text-primary/45"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3-3" />
            </svg>
            <input
              id="menu-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search our brews..."
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {dietaryFilters.map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setFilter(pill.id)}
                className={`filter-pill ${
                  filter === pill.id ? "filter-pill-active" : ""
                }`}
                aria-pressed={filter === pill.id}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {!hasResults ? (
        <p className="mt-16 rounded-[var(--radius-lg)] border border-[var(--neutral-border)] bg-white px-6 py-10 text-center text-sm text-text-muted">
          No menu items match your search. Try a different filter or search term.
        </p>
      ) : (
        <>
          <EspressoGrid items={filteredEspresso} />
          <PourOverList items={filteredPourOver} />
          <SeasonalGrid items={filteredSeasonal} />
        </>
      )}
    </div>
  );
}
