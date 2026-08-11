"use client";

import { motion } from "motion/react";
import { ArrowRight, GitBranch } from "lucide-react";
import PillLink from "@/components/ui/PillLink";
import { revealScaleOnScroll } from "@/lib/motion";
import { COLORS, heading } from "@/lib/theme";

export default function CTASection() {
  return (
    <section id="daftar" className="relative py-28 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: COLORS.primary }}
      />

      {/* Decorative shapes */}
      <div
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-20"
        style={{ backgroundColor: "#fff" }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full opacity-10"
        style={{ backgroundColor: COLORS.secondary }}
      />

      {/* Code-style watermark */}
      <div
        className="absolute top-10 left-8 font-mono text-xs opacity-10 text-white hidden md:block"
        style={{ lineHeight: 2 }}
      >
        {`import { Indonesia } from 'karya';`}<br />
        {`const dev = new Developer();`}<br />
        {`dev.buildFor(Indonesia);`}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div {...revealScaleOnScroll()}>
          <span className="font-mono text-white/70 text-sm block mb-3">
            {"// ready to commit?"}
          </span>
          <h2
            className="text-white mt-2 mb-4"
            style={heading({ fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.1 })}
          >
            Siap Code untuk
            <br />
            Indonesia? 🇮🇩
          </h2>
          <p className="text-white/85 max-w-lg mx-auto mb-10 leading-relaxed">
            Pendaftaran batch pertama ditutup{" "}
            <strong>31 Juli 2026</strong>. Slot terbatas jangan sampai
            kamu push ke branch yang sudah penuh.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PillLink
              variant="inverse"
              href="mailto:daftar@Mahreenindonesia.dev"
              className="px-9 py-4 transition-transform hover:scale-105 cursor-pointer"
              style={{ fontSize: "1rem" }}
            >
              Daftar Sekarang <ArrowRight size={18} />
            </PillLink>
            <PillLink
              variant="outline"
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-9 py-4 cursor-pointer"
              style={{ fontSize: "1rem" }}
            >
              <GitBranch size={18} /> Lihat GitHub
            </PillLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
