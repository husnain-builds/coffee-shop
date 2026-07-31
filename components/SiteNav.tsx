"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CartButton } from "@/components/cart/CartButton";

const links = [
  { href: "/", label: "Home", key: "home" as const },
  { href: "/menu", label: "Menu", key: "menu" as const },
  { href: "/find-us", label: "Find Us", key: "find" as const },
  { href: "/loyalty", label: "Loyalty", key: "loyalty" as const },
  { href: "/our-story", label: "Our Story", key: "story" as const },
];

type SiteNavProps = {
  activePath?: "home" | "menu" | "find-us" | "loyalty" | "our-story";
};

function isLinkActive(
  key: (typeof links)[number]["key"],
  activePath?: SiteNavProps["activePath"],
) {
  if (key === "home") return activePath === "home";
  if (key === "menu") return activePath === "menu";
  if (key === "find") return activePath === "find-us";
  if (key === "loyalty") return activePath === "loyalty";
  if (key === "story") return activePath === "our-story";
  return false;
}

export function SiteNav({ activePath }: SiteNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-neutral-border bg-neutral"
    >
      <nav
        aria-label="Primary navigation"
        className="section-shell-wide flex h-16 items-center justify-between gap-3 sm:h-18 sm:gap-4"
      >
        <div className="flex min-w-0 shrink items-center gap-2 sm:gap-3">
          <button
            type="button"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-(--radius) text-primary transition-colors hover:bg-neutral-muted md:hidden"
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
            className="truncate font-display text-base text-primary sm:text-xl"
            aria-label="The Artisan Roast home"
          >
            The Artisan Roast
          </Link>
        </div>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-4 md:flex xl:gap-8">
          {links.map((link) => {
            const isActive = isLinkActive(link.key, activePath);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`whitespace-nowrap text-sm transition-colors hover:text-primary ${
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

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <CartButton />
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-neutral-border md:hidden"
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
