"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/find-us", label: "Find Us" },
  { href: "/loyalty", label: "Loyalty" },
  { href: "/our-story", label: "Our Story" },
];

const companyLinks = [
  { href: "/our-story", label: "Our Story" },
  { href: "/#contact", label: "Contact Us" },
  { href: "/#contact", label: "Careers" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="border-t border-neutral-border bg-neutral-muted">
      <div className="section-shell-wide py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div>
            <h2 className="font-display text-2xl text-primary sm:text-3xl">
              Coffee Collective
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-text-muted">
              Join our community for roast releases, barista notes, and
              invitations to tasting events at the hearth.
            </p>

            <form
              onSubmit={handleNewsletter}
              className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="footer-email" className="sr-only">
                Join our newsletter
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Join our newsletter"
                required
                className="input-ds min-w-0 flex-1"
              />
              <button type="submit" className="btn-primary shrink-0">
                Subscribe
              </button>
            </form>
            {subscribed ? (
              <p className="mt-3 text-sm text-text-muted" aria-live="polite">
                Thanks for subscribing.
              </p>
            ) : null}
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-primary">Explore</h3>
              <ul className="mt-4 space-y-3">
                {exploreLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-text-muted transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-primary">Company</h3>
              <ul className="mt-4 space-y-3">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-text-muted transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="border-t border-neutral-border py-6">
        <div className="section-shell-wide flex flex-col gap-4 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} The Artisan Roast. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
