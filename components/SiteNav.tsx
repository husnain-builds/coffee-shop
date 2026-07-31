"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/", label: "Home", key: "home" as const },
  { href: "/menu", label: "Menu", key: "menu" as const },
  { href: "/find-us", label: "Find Us", key: "find" as const },
  { href: "/loyalty", label: "Loyalty", key: "loyalty" as const },
  { href: "/#story", label: "Our Story", key: "story" as const },
];

type SiteNavProps = {
  activePath?: "home" | "menu" | "find-us" | "loyalty";
};

function isLinkActive(
  key: (typeof links)[number]["key"],
  activePath?: SiteNavProps["activePath"],
) {
  if (key === "home") return activePath === "home";
  if (key === "menu") return activePath === "menu";
  if (key === "find") return activePath === "find-us";
  if (key === "loyalty") return activePath === "loyalty";
  return false;
}

export function SiteNav({ activePath }: SiteNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-[var(--neutral-border)] bg-neutral"
    >
      <nav
        aria-label="Primary navigation"
        className="section-shell-wide flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]"
      >
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-[var(--radius)] text-primary transition-colors hover:bg-neutral-muted lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <>
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </>
              )}
            </svg>
          </button>

          <Link
            href="/"
            className="truncate font-display text-lg text-primary sm:text-xl"
            aria-label="The Artisan Roast home"
          >
            The Artisan Roast
          </Link>
        </div>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex">
          {links.map((link) => {
            const isActive = isLinkActive(link.key, activePath);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm transition-colors hover:text-primary ${
                    isActive
                      ? "nav-link-active font-medium"
                      : "text-primary/75"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="input-search hidden max-w-[11rem] md:flex lg:max-w-xs">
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
            <input type="search" placeholder="Search" aria-label="Search site" />
          </div>

          <Link
            href="/menu"
            className="flex h-10 w-10 items-center justify-center text-primary transition-colors hover:text-primary-hover"
            aria-label="View cart"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M6 6h15l-1.5 9h-12z" />
              <path d="M6 6L5 3H2" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
          </Link>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[var(--neutral-border)] lg:hidden"
          >
            <ul className="section-shell-wide flex flex-col gap-1 py-3">
              {links.map((link) => {
                const isActive = isLinkActive(link.key, activePath);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-2 text-sm transition-colors hover:text-primary ${
                        isActive ? "nav-link-active font-medium" : "text-primary/75"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
