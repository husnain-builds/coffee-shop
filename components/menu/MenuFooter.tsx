"use client";

import Link from "next/link";
import { CartButton } from "@/components/cart/CartButton";

export function MenuFooter() {
  return (
    <footer className="border-t border-[var(--neutral-border)] bg-neutral">
      <div className="section-shell-wide flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-text-muted">
          © {new Date().getFullYear()} The Artisan Roast. Handcrafted in Seattle.
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-xs">
          <Link href="#" className="text-text-muted transition-colors hover:text-primary">
            Privacy Policy
          </Link>
          <Link href="#" className="text-text-muted transition-colors hover:text-primary">
            Terms of Service
          </Link>
          <Link href="/#contact" className="text-text-muted transition-colors hover:text-primary">
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-3 sm:justify-end">
          <Link
            href="/#contact"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--neutral-border)] text-primary transition-colors hover:bg-neutral-muted"
            aria-label="Account"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.5-6 8-6s8 2 8 6" />
            </svg>
          </Link>
          <CartButton />
        </div>
      </div>
    </footer>
  );
}
