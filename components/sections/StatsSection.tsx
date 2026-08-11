"use client";

import { motion } from "motion/react";
import { STATS } from "@/lib/data";
import { revealOnScroll } from "@/lib/motion";
import { COLORS, heading } from "@/lib/theme";

export default function StatsSection() {
  return (
    <section className="py-10" style={{ backgroundColor: COLORS.secondary }}>
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            {...revealOnScroll({ y: 16 }, { delay: i * 0.1, margin: "-40px" })}
          >
            <div className="text-white" style={heading({ fontSize: "2rem" })}>
              {s.value}
            </div>
            <div className="text-white/60 text-sm mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
