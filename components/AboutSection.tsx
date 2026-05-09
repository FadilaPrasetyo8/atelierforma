"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="
        relative overflow-hidden
        py-28 md:py-40
        bg-background
      "
    >
      {/* Glow */}
      <div
        className="
          absolute left-0 top-1/2
          w-[400px] h-[400px]
          -translate-y-1/2
          rounded-full
          bg-white/5
          blur-[140px]
          pointer-events-none
        "
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div
          className="
            grid gap-20
            lg:grid-cols-[1fr_1.2fr]
            lg:items-center
          "
        >
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="
              relative overflow-hidden
              rounded-[36px]
              border border-border
            "
          >
            <img
              src="https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2070&auto=format&fit=crop"
              alt="Architecture Interior"
              className="
                h-[500px] md:h-[720px]
                w-full
                object-cover
              "
            />

            {/* Overlay */}
            <div
              className="
                bg-gradient-to-t
from-black/70
via-black/20
to-transparent
              "
            />
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Badge */}
            <div
              className="
                inline-flex items-center
                rounded-full
                border border-border
                bg-card/60
                backdrop-blur-xl
                px-5 py-2.5
                text-xs font-semibold
                uppercase tracking-[0.2em]
                text-muted-foreground
                mb-8
              "
            >
              About Studio
            </div>

            {/* Title */}
            <h2
              className="
                font-[var(--font-heading)]
                text-4xl
                md:text-6xl
                font-black
                tracking-[-0.07em]
                leading-[0.92]
                text-foreground
              "
            >
              We believe architecture should feel timeless, calm, and human.
            </h2>

            {/* Desc */}
            <p
              className="
                mt-8
                text-lg
                leading-relaxed
                text-muted-foreground
                max-w-2xl
              "
            >
              Atelier Forma is a contemporary architecture studio focused on creating refined living
              spaces through minimalism, spatial harmony, and timeless aesthetics.
            </p>

            <p
              className="
                mt-6
                text-lg
                leading-relaxed
                text-muted-foreground
                max-w-2xl
              "
            >
              Every project is designed with attention to proportion, materiality, natural light,
              and emotional experience — resulting in spaces that feel elegant and enduring.
            </p>

            {/* Stats */}
            <div
              className="
                mt-14
                grid grid-cols-2
                gap-8
                md:grid-cols-3
              "
            >
              {[
                ["120+", "Completed Projects"],
                ["8 Years", "Experience"],
                ["15+", "Design Awards"],
              ].map(([value, label]) => (
                <div key={label}>
                  <div
                    className="
                      text-4xl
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
                      text-muted-foreground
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
