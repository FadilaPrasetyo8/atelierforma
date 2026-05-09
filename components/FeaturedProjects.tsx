"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Norr Residence",
    category: "Residential Architecture",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=2070&auto=format&fit=crop",
  },

  {
    title: "Atelier House",
    category: "Modern Interior",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070&auto=format&fit=crop",
  },

  {
    title: "Forma Pavilion",
    category: "Luxury Villa",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2070&auto=format&fit=crop",
  },
];

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="
        relative overflow-hidden
        py-28 md:py-40
        bg-background
      "
    >
      {/* Glow */}
      <div
        className="
          absolute top-0 right-0
          w-[400px] h-[400px]
          rounded-full
          bg-white/5
          blur-[120px]
          pointer-events-none
        "
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="
            mb-20 md:mb-28
            flex flex-col gap-8
            md:flex-row
            md:items-end
            md:justify-between
          "
        >
          <div className="max-w-3xl">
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
              Featured Projects
            </div>

            {/* Title */}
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
                max-w-5xl
              "
            >
              Selected spaces crafted with timeless design.
            </h2>
          </div>

          {/* Desc */}
          <p
            className="
              max-w-lg
              text-base md:text-lg
              leading-relaxed
              text-muted-foreground
            "
          >
            A curated collection of residential and modern architectural projects designed with
            precision, minimalism, and elegance.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="space-y-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.08,
              }}
              viewport={{ once: true }}
              className="
                group relative
                overflow-hidden
                rounded-[36px]
                border border-border
              "
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    h-[340px]
                    md:h-[720px]
                    w-full
                    object-cover
                    transition-transform duration-700
                    ease-out
                    group-hover:scale-[1.03]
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
              </div>

              {/* Content */}
              <div
                className="
                  absolute inset-x-0 bottom-0
                  z-10
                  p-6 md:p-14
                "
              >
                {/* Top */}
                <div
                  className="
                    flex flex-wrap items-center gap-3
                  "
                >
                  <div
                    className="
                      rounded-full
                      border border-white/10
                      bg-white/10
                      backdrop-blur-xl
                      px-4 py-2
                      text-[11px]
                      font-semibold
                      uppercase tracking-[0.18em]
                      text-white/70
                    "
                  >
                    {project.category}
                  </div>

                  <div
                    className="
                      rounded-full
                      border border-white/10
                      bg-white/10
                      backdrop-blur-xl
                      px-4 py-2
                      text-[11px]
                      font-semibold
                      uppercase tracking-[0.18em]
                      text-white/70
                    "
                  >
                    {project.year}
                  </div>
                </div>

                {/* Bottom */}
                <div
                  className="
                    mt-8
                    flex flex-col gap-8
                    md:flex-row
                    md:items-end
                    md:justify-between
                  "
                >
                  {/* Left */}
                  <div className="max-w-3xl">
                    <h3
                      className="
                        font-[var(--font-heading)]
                        text-3xl
                        md:text-6xl
                        font-black
                        tracking-[-0.06em]
                        leading-[0.92]
                        text-white
                      "
                    >
                      {project.title}
                    </h3>
                  </div>

                  {/* CTA */}
                  <button
                    className="
                      group/button
                      inline-flex items-center gap-3
                      rounded-2xl
                      border border-white/10
                      bg-white/10
                      backdrop-blur-xl
                      px-6 py-4
                      text-sm font-semibold
                      text-white
                      transition-all duration-300
                      hover:bg-white
                      hover:text-black
                    "
                  >
                    View Project
                    <ArrowUpRight
                      className="
                        h-4 w-4
                        transition-transform duration-300
                        group-hover/button:translate-x-1
                        group-hover/button:-translate-y-1
                      "
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
