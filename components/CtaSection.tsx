"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function CTASection() {
  return (
    <section
      id="contact"
      className="
        relative overflow-hidden
        py-28 md:py-40
        bg-background
      "
    >
      {/* Glow */}
      <div
        className="
          absolute left-1/2 top-1/2
          -translate-x-1/2 -translate-y-1/2
          w-[500px] h-[500px]
          rounded-full
          bg-white/5
          blur-[160px]
          pointer-events-none
        "
      />

      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            relative overflow-hidden
            rounded-[40px]
            border border-border
            bg-card/40
            backdrop-blur-xl
            px-8 py-16
            md:px-16 md:py-24
            text-center
          "
        >
          {/* Badge */}
          <div
            className="
              inline-flex items-center
              rounded-full
              border border-border
              bg-background/60
              backdrop-blur-xl
              px-5 py-2.5
              text-xs font-semibold
              uppercase tracking-[0.2em]
              text-muted-foreground
              mb-8
            "
          >
            Start a Project
          </div>

          {/* Heading */}
          <h2
            className="
              font-[var(--font-heading)]
              text-4xl
              md:text-6xl
              lg:text-7xl
              font-black
              tracking-[-0.07em]
              leading-[0.92]
              text-foreground
              max-w-4xl
              mx-auto
            "
          >
            Let’s create spaces that feel timeless.
          </h2>

          {/* Desc */}
          <p
            className="
              mt-8
              max-w-2xl
              mx-auto
              text-lg
              leading-relaxed
              text-muted-foreground
            "
          >
            We collaborate with homeowners, developers, and brands to design refined spaces with
            clarity, elegance, and purpose.
          </p>

          {/* CTA */}
          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="mailto:hello@atelierforma.com"
              className="
                group inline-flex items-center justify-center gap-3
                rounded-2xl
                bg-foreground
                px-8 py-4
                text-sm font-semibold
                text-background
                transition-all duration-300
                hover:opacity-90
              "
            >
              hello@atelierforma.com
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
              href="#projects"
              className="
                inline-flex items-center justify-center
                rounded-2xl
                border border-border
                bg-background/60
                backdrop-blur-xl
                px-8 py-4
                text-sm font-semibold
                text-foreground
                transition-all duration-300
                hover:bg-card
              "
            >
              View Projects
            </a>
          </div>

          {/* Bottom Info */}
          <div
            className="
              mt-16
              flex flex-wrap items-center justify-center
              gap-x-10 gap-y-4
              text-sm
              text-muted-foreground
            "
          >
            <span>Residential</span>
            <span>Interior Design</span>
            <span>Luxury Villa</span>
            <span>Modern Architecture</span>
          </div>

          {/* Subtle Glow */}
          <div
            className="
              absolute left-1/2 top-1/2
              -translate-x-1/2 -translate-y-1/2
              h-[300px] w-[300px]
              rounded-full
              bg-white/[0.03]
              blur-[120px]
              pointer-events-none
            "
          />
        </motion.div>
      </div>
    </section>
  );
}
