"use client";

import { motion } from "framer-motion";
import { Building2, PencilRuler, Sofa, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Architecture",
    desc: "Contemporary architectural design focused on minimalism, spatial harmony, and timeless aesthetics.",
  },

  {
    icon: PencilRuler,
    title: "Interior Design",
    desc: "Elegant interior experiences crafted through materiality, lighting, and refined proportions.",
  },

  {
    icon: Sofa,
    title: "Space Planning",
    desc: "Functional and efficient layouts designed to improve comfort, flow, and modern living.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="
        relative overflow-hidden
        py-28 md:py-40
        bg-background
      "
    >
      {/* Glow */}
      <div
        className="
          absolute right-0 top-0
          w-[400px] h-[400px]
          rounded-full
          bg-white/5
          blur-[140px]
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
            mb-20 md:mb-24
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
              Services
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
              Thoughtfully crafted spaces designed for modern lifestyles.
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
            From architecture to interior experiences, we create spaces that balance aesthetics,
            functionality, and timeless design.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.08,
                }}
                viewport={{ once: true }}
                className="
                  group relative
                  overflow-hidden
                  rounded-[32px]
                  border border-border
                  bg-card/40
                  backdrop-blur-xl
                  p-8 md:p-10
                  transition-all duration-500
                  hover:-translate-y-1
                "
              >
                {/* Icon */}
                <div
                  className="
                    flex h-14 w-14
                    items-center justify-center
                    rounded-2xl
                    border border-border
                    bg-background/80
                    text-foreground
                  "
                >
                  <Icon className="h-6 w-6" />
                </div>

                {/* Content */}
                <div className="mt-10">
                  <h3
                    className="
                      font-[var(--font-heading)]
                      text-2xl
                      font-bold
                      tracking-[-0.04em]
                      text-foreground
                    "
                  >
                    {service.title}
                  </h3>

                  <p
                    className="
                      mt-5
                      text-base
                      leading-relaxed
                      text-muted-foreground
                    "
                  >
                    {service.desc}
                  </p>
                </div>

                {/* CTA */}
                <button
                  className="
                    group/button mt-10
                    inline-flex items-center gap-3
                    text-sm font-semibold
                    text-foreground
                  "
                >
                  Learn More
                  <ArrowUpRight
                    className="
                      h-4 w-4
                      transition-transform duration-300
                      group-hover/button:translate-x-1
                      group-hover/button:-translate-y-1
                    "
                  />
                </button>

                {/* Hover Glow */}
                <div
                  className="
                    absolute inset-0
                    bg-gradient-to-br
                    from-white/[0.03]
                    to-transparent
                    opacity-0
                    transition-opacity duration-500
                    group-hover:opacity-100
                  "
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
``;
