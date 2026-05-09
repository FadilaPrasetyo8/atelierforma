"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      className="
        relative overflow-hidden
        min-h-[100svh]
        bg-background
        flex items-center
      "
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury Architecture"
          className="
            h-full w-full
            object-cover
          "
        />

        {/* Dark Overlay */}
        <div
          className="
            bg-gradient-to-t
from-black/70
via-black/20
to-transparent
          "
        />

        {/* Extra Gradient */}
        <div
          className="
            absolute inset-0
            bg-gradient-to-b
            from-black/40
            via-black/30
            to-background
          "
        />
      </div>

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="
      h-full w-full
      bg-[size:90px_90px]
      bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
    "
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-5xl"
          >
            {/* Badge */}
            <div
              className="
                inline-flex items-center
                rounded-full
                border border-white/10
                bg-white/10
                backdrop-blur-xl
                px-5 py-2.5
                text-xs font-semibold
                uppercase tracking-[0.2em]
                text-white/70
                mb-8
              "
            >
              Luxury Architecture Studio
            </div>

            {/* Heading */}
            <h1
              className="
                text-white
                text-5xl
                sm:text-6xl
                md:text-7xl
                lg:text-[96px]
                font-black
                tracking-[-0.07em]
                leading-[0.92]
                max-w-6xl
              "
            >
              Designing timeless spaces for modern living.
            </h1>

            {/* Description */}
            <p
              className="
                mt-8
                max-w-2xl
                text-lg md:text-xl
                leading-relaxed
                text-white/70
              "
            >
              We create contemporary architecture and interior experiences with a focus on
              minimalism, elegance, and timeless design.
            </p>

            {/* CTA */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <a
                href="#projects"
                className="
                  group inline-flex items-center justify-center gap-3
                  rounded-2xl
                  bg-white
                  px-8 py-4
                  text-sm font-semibold
                  text-black
                  transition-all duration-300
                  hover:opacity-90
                "
              >
                Explore Projects
                <ArrowUpRight
                  className="
                    h-4 w-4
                    transition-transform duration-300
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                  "
                />
              </a>

              <a
                href="#contact"
                className="
                  inline-flex items-center justify-center
                  rounded-2xl
                  border border-white/10
                  bg-white/10
                  backdrop-blur-xl
                  px-8 py-4
                  text-sm font-semibold
                  text-white
                  transition-all duration-300
                  hover:bg-white/15
                "
              >
                Start a Project
              </a>
            </div>

            {/* Bottom Stats */}
            <div
              className="
                mt-20
                flex flex-wrap gap-x-12 gap-y-8
              "
            >
              {[
                ["120+", "Completed Projects"],
                ["8 Years", "Industry Experience"],
                ["15 Cities", "Across Indonesia"],
              ].map(([value, label]) => (
                <div key={label}>
                  <div
                    className="
                      text-3xl md:text-4xl
                      font-black
                      tracking-[-0.05em]
                      text-foreground
                    "
                  >
                    {value}
                  </div>

                  <div
                    className="
                      mt-2
                      text-sm
                      text-foreground
                    "
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
