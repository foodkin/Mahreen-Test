"use client";

import { motion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { HERO_IMAGE } from "@/lib/data";

const CODE_SNIPPET = `const Indonesia = {
  developer: "kamu",
  misi: "berkarya untuk bangsa",
  impact: () => buildForIndonesia(),
};`;

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-gray-900"
        style={{
          backgroundImage: `url(${HERO_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/65 to-[#0c1b44]/70" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#fafaf8] to-transparent" />

      {/* Red accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ backgroundColor: "#cc0001" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-8"
            style={{
              backgroundColor: "rgba(204,0,1,0.85)",
              letterSpacing: "0.12em",
            }}
          >
            <span className="font-mono text-xs opacity-80">{"</>"}</span>
            Mahreen Indonesia · Program 2026
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-6 text-white"
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "clamp(2.4rem, 7vw, 5.5rem)",
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          Berkarya untuk
          <br />
          <span style={{ color: "#ff4d4d" }}>Indonesia</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-white/80 max-w-xl mx-auto mb-8"
          style={{ fontSize: "1.15rem", lineHeight: 1.7 }}
        >
          Gunakan kreativitas dan kemampuan digitalmu untuk menciptakan solusi inovatif yang memberikan dampak positif bagi masyarakat dan kemajuan bangsa.
        </motion.p>

        {/* Code snippet decoration */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="inline-block text-left mb-10 rounded-xl px-5 py-4 font-mono text-sm"
          style={{
            backgroundColor: "rgba(12,27,68,0.75)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#a5f3fc",
          }}
        >
          {CODE_SNIPPET.split("\n").map((line, i) => (
            <div key={i} style={{ lineHeight: 1.8 }}>
              {line.includes("const") || line.includes("};") ? (
                <span style={{ color: "#c084fc" }}>{line}</span>
              ) : line.includes("//") ? (
                <span style={{ color: "#6b7280" }}>{line}</span>
              ) : (
                <span>{line}</span>
              )}
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#daftar"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-bold transition-transform hover:scale-105"
            style={{ backgroundColor: "#cc0001", fontSize: "1rem" }}
          >
            Gabung Sekarang <ArrowRight size={18} />
          </a>
          <a
            href="#program"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold bg-white/10 text-white border border-white/30 backdrop-blur-sm hover:bg-white/20 transition-colors"
            style={{ fontSize: "1rem" }}
          >
            Lihat Program
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-16 left-1/2 -translate-x-1/2 text-white/60"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
}