import AboutSection from "@/components/AboutSection";
import CTASection from "@/components/CtaSection";
import FeaturedProjects from "@/components/FeaturedProjects";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/ServiceSection";
import TestimonialSection from "@/components/TestimonialSection";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <div
        className="
          pointer-events-none
          fixed inset-0
          z-999
          opacity-[0.015]
          mix-blend-soft-light
        "
        style={{
          backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')",
        }}
      />
      <Navbar />
      <HeroSection />
      <FeaturedProjects />
      <AboutSection />
      <ServicesSection />
      <TestimonialSection />
      <CTASection />
      <footer
        className="
    relative overflow-hidden
    border-t border-border
    bg-background
  "
      >
        {/* Glow */}
        <div
          className="
      absolute bottom-0 left-1/2
      -translate-x-1/2
      w-[400px] h-[400px]
      rounded-full
      bg-white/5
      blur-[140px]
      pointer-events-none
    "
        />

        <div className="max-w-7xl mx-auto px-6 md:px-10">
          {/* Top */}
          <div
            className="
        py-20 md:py-24
        flex flex-col gap-16
        lg:flex-row
        lg:items-start
        lg:justify-between
      "
          >
            {/* Brand */}
            <div className="max-w-xl">
              <div
                className="
            font-[var(--font-heading)]
            text-4xl
            font-black
            tracking-[-0.07em]
            text-foreground
          "
              >
                Atelier Forma
              </div>

              <p
                className="
            mt-6
            max-w-lg
            text-lg
            leading-relaxed
            text-muted-foreground
          "
              >
                Contemporary architecture studio focused on creating timeless living spaces through
                minimalism, elegance, and refined design.
              </p>
            </div>

            {/* Links */}
            <div
              className="
          grid grid-cols-2
          gap-12 md:gap-20
        "
            >
              {/* Navigation */}
              <div>
                <div
                  className="
              text-xs
              font-bold
              uppercase tracking-[0.2em]
              text-foreground
            "
                >
                  Navigation
                </div>

                <div
                  className="
              mt-6
              flex flex-col gap-4
            "
                >
                  {[
                    ["Home", "#home"],
                    ["Projects", "#projects"],
                    ["About", "#about"],
                    ["Services", "#services"],
                  ].map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      className="
                  text-sm
                  text-muted-foreground
                  transition-colors duration-300
                  hover:text-foreground
                "
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div>
                <div
                  className="
              text-xs
              font-bold
              uppercase tracking-[0.2em]
              text-foreground
            "
                >
                  Contact
                </div>

                <div
                  className="
              mt-6
              flex flex-col gap-4
            "
                >
                  <a
                    href="mailto:hello@atelierforma.com"
                    className="
                text-sm
                text-muted-foreground
                transition-colors duration-300
                hover:text-foreground
              "
                  >
                    hello@atelierforma.com
                  </a>

                  <a
                    href="#"
                    className="
                text-sm
                text-muted-foreground
                transition-colors duration-300
                hover:text-foreground
              "
                  >
                    Instagram
                  </a>

                  <a
                    href="#"
                    className="
                text-sm
                text-muted-foreground
                transition-colors duration-300
                hover:text-foreground
              "
                  >
                    Behance
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div
            className="
        border-t border-border
        py-6
        flex flex-col gap-3
        text-sm text-muted-foreground
        md:flex-row
        md:items-center
        md:justify-between
      "
          >
            <p>© {new Date().getFullYear()} Atelier Forma. All rights reserved.</p>

            <p>Designed with timeless minimalism.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
