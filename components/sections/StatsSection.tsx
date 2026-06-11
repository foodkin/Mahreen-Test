"use client";

import { motion } from "motion/react";
import { STATS } from "@/lib/data";

export default function StatsSection() {
  return (
    <section className="py-10" style={{ backgroundColor: "#0c1b44" }}>
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
          >
            <div
              className="text-white"
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "2rem",
                fontWeight: 900,
              }}
            >
              {s.value}
            </div>
            <div className="text-white/60 text-sm mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}