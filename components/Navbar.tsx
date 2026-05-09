"use client";

import { motion } from "framer-motion";
import { Menu, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    {
      label: "Projects",
      href: "#projects",
    },

    {
      label: "About",
      href: "#about",
    },

    {
      label: "Services",
      href: "#services",
    },

    {
      label: "Contact",
      href: "#contact",
    },
  ];

  return (
    <>
      {/* Navbar */}
      <header
        className={`
          fixed left-0 top-0 z-50 w-full
          transition-[background-color,border-color,backdrop-filter] duration-500

          ${
            scrolled
              ? "border-b border-border bg-background/70 backdrop-blur-2xl"
              : "bg-transparent"
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              className="
                font-[var(--font-heading)]
                text-2xl md:text-3xl
                font-black
                tracking-[-0.07em]
                text-foreground
              "
            >
              Atelier Forma
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-10">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="
                    group relative
                    text-sm
                    font-medium
                    text-muted-foreground
                    transition-colors duration-300
                    hover:text-foreground
                  "
                >
                  {item.label}

                  <span
                    className="
                      absolute -bottom-1 left-0
                      h-px w-full
                      origin-left scale-x-0
                      bg-foreground
                      transition-transform duration-300
                      group-hover:scale-x-100
                    "
                  />
                </a>
              ))}
            </nav>

            {/* Right */}
            <div className="flex items-center gap-3">
              {/* Theme */}
              <ThemeToggle />

              {/* CTA */}
              <a
                href="#contact"
                className="
                  hidden md:inline-flex
                  items-center gap-3
                  rounded-2xl
                  bg-foreground
                  px-6 py-3
                  text-sm font-semibold
                  text-background
                  transition-all duration-300
                  hover:opacity-90
                "
              >
                Start Project
                <ArrowUpRight className="h-4 w-4" />
              </a>

              {/* Mobile Menu */}
              <button
                onClick={() => setMobileOpen(true)}
                className="
                  flex h-11 w-11
                  items-center justify-center
                  rounded-full
                  border border-border
                  bg-card/60
                  backdrop-blur-xl
                  md:hidden
                "
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="
            fixed inset-0 z-[60]
            bg-background/95
            backdrop-blur-2xl
            md:hidden
          "
        >
          <div className="flex h-full flex-col px-6 py-8">
            {/* Top */}
            <div className="flex items-center justify-between">
              <div
                className="
                  font-[var(--font-heading)]
                  text-3xl
                  font-black
                  tracking-[-0.07em]
                  text-foreground
                "
              >
                Atelier Forma
              </div>

              <button
                onClick={() => setMobileOpen(false)}
                className="
                  flex h-11 w-11
                  items-center justify-center
                  rounded-full
                  border border-border
                  bg-card/60
                "
              >
                ✕
              </button>
            </div>

            {/* Links */}
            <div
              className="
                mt-20
                flex flex-1 flex-col
                gap-5
              "
            >
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="
                    text-4xl
                    font-[var(--font-heading)]
                    font-black
                    tracking-[-0.05em]
                    text-foreground
                  "
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Bottom CTA */}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="
                inline-flex items-center justify-center gap-3
                rounded-2xl
                bg-foreground
                px-6 py-4
                text-sm font-semibold
                text-background
              "
            >
              Start Project
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      )}
    </>
  );
}
