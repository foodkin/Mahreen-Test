"use client";

import { motion } from "motion/react";
import { WHY_ITEMS } from "@/lib/data";
import Eyebrow from "@/components/ui/Eyebrow";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { renderIcon } from "@/lib/icons";
import { revealOnScroll } from "@/lib/motion";
import { ALPHA, COLORS, heading } from "@/lib/theme";

export default function WhySection() {
  return (
    <section id="kenapa" className="py-16 md:py-24" style={{ backgroundColor: COLORS.secondary }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* Left — text content */}
          <div>
            <motion.div {...revealOnScroll({ y: 20 }, { margin: "-60px" })}>
              <Eyebrow backgroundColor={ALPHA.primaryLight20} color={COLORS.primarySoft}>
                Kenapa Kami
              </Eyebrow>
              <h2
                className="text-white mb-4 md:mb-6"
                style={heading({ fontSize: "clamp(1.6rem, 6vw, 3rem)", lineHeight: 1.15 })}
              >
                Lebih dari Sekadar
                <br />
                Side Project Biasa
              </h2>
              <p className="text-white/70 leading-relaxed mb-8 md:mb-10 text-sm md:text-base">
                Kami percaya setiap developer Indonesia punya potensi untuk mengubah
                negeri ini lewat kode. Mahreen Indonesia hadir sebagai ekosistem yang
                menghubungkan skill teknologimu dengan masalah nyata di lapangan.
              </p>
            </motion.div>

            <div className="flex flex-col gap-4 md:gap-5">
              {WHY_ITEMS.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="flex gap-3 md:gap-4 items-start"
                  {...revealOnScroll({ x: -16 }, { duration: 0.45, delay: i * 0.08, margin: "-40px" })}
                >
                  <div
                    className="flex-shrink-0 w-9 h-9 md:w-10 md:h-10 rounded-lg flex items-center justify-center text-white"
                    style={{ backgroundColor: ALPHA.primary80 }}
                  >
                    {renderIcon(item.iconName, 20)}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm mb-0.5">
                      {item.title}
                    </div>
                    <div className="text-white/60 text-sm leading-relaxed">
                      {item.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — desktop only card stack (original behavior) */}
          <motion.div
            className="relative hidden md:block"
            {...revealOnScroll({ x: 24 }, { duration: 0.6, margin: "-60px" })}
          >
            <TestimonialCard variant="desktop" />
          </motion.div>

          {/* Right — mobile only card (compact, below text) */}
          <motion.div
            className="relative block md:hidden"
            {...revealOnScroll({ y: 16 }, { margin: "-40px" })}
          >
            <TestimonialCard variant="mobile" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
