"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Michael Anderson",
    role: "Private Residence Client",
    quote:
      "The studio delivered a refined architectural experience with exceptional attention to detail and spatial harmony.",
  },

  {
    name: "Sophia Bennett",
    role: "Interior Design Client",
    quote:
      "Every space feels calm, elegant, and thoughtfully designed. The result exceeded our expectations.",
  },

  {
    name: "Daniel Foster",
    role: "Property Developer",
    quote:
      "Minimal, timeless, and beautifully executed. A highly professional experience from concept to completion.",
  },
];

export default function TestimonialSection() {
  return (
    <section
      id="testimonials"
      className="
        relative overflow-hidden
        py-28 md:py-40
        bg-background
      "
    >
      {/* Glow */}
      <div
        className="
          absolute left-1/2 top-0
          -translate-x-1/2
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
            text-center
          "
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
            Client Experience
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
              mx-auto
            "
          >
            Designed with precision. Trusted by clients.
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.08,
              }}
              viewport={{ once: true }}
              className="
                relative overflow-hidden
                rounded-[32px]
                border border-border
                bg-card/40
                backdrop-blur-xl
                p-8 md:p-10
              "
            >
              {/* Quote */}
              <div
                className="
                  text-2xl md:text-3xl
                  leading-relaxed
                  tracking-[-0.03em]
                  text-foreground
                "
              >
                “{item.quote}”
              </div>

              {/* Bottom */}
              <div className="mt-12">
                <div
                  className="
                    font-[var(--font-heading)]
                    text-lg
                    font-bold
                    tracking-[-0.03em]
                    text-foreground
                  "
                >
                  {item.name}
                </div>

                <div
                  className="
                    mt-2
                    text-sm
                    text-muted-foreground
                  "
                >
                  {item.role}
                </div>
              </div>

              {/* Subtle Glow */}
              <div
                className="
                  absolute right-0 top-0
                  h-[180px] w-[180px]
                  rounded-full
                  bg-white/[0.03]
                  blur-[100px]
                "
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
