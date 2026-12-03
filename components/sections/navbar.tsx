"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, Moon, Orbit, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme((resolvedTheme ?? "dark") === "dark" ? "light" : "dark");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav className="glass site-shell flex min-h-14 items-center justify-between rounded-full px-3 py-2 sm:px-5">
        <a
          href="#top"
          className="brand-lockup"
          aria-label="Digital products, back to top"
        >
          <span className="brand-mark">
            <Orbit size={19} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="brand-wordmark">
            <strong>Digital products</strong>
            <small>DESIGN · BUILD · REFINE</small>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a key={link.href} className="nav-link" href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="theme-toggle rounded-full"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
          >
            <Sun className="dark-mode-icon" aria-hidden="true" />
            <Moon className="light-mode-icon" aria-hidden="true" />
          </Button>
          <a
            href="#contact"
            className="button-primary hidden min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold md:inline-flex"
          >
            Start a project <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-full md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass site-shell mt-2 rounded-3xl p-3 md:hidden"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
            <a
              href="#contact"
              className="button-primary mt-2 flex min-h-11 items-center justify-center gap-2 rounded-2xl text-sm font-semibold"
              onClick={() => setMenuOpen(false)}
            >
              Start a project <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
