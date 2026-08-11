"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Clock, BarChart2, Users, CheckCircle2, BookOpen, ArrowRight } from "lucide-react";
import type { Program } from "@/lib/data";
import PillLink from "@/components/ui/PillLink";
import { renderIcon } from "@/lib/icons";
import { COLORS, heading } from "@/lib/theme";
import { useWindowEvent } from "@/lib/useWindowEvent";

interface ProgramModalProps {
  program: Program | null;
  onClose: () => void;
}

export default function ProgramModal({ program, onClose }: ProgramModalProps) {
  useWindowEvent("keydown", (e) => {
    if (e.key === "Escape") onClose();
  });

  // Lock body scroll when open
  useEffect(() => {
    if (program) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [program]);

  return (
    <AnimatePresence>
      {program && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-50"
            style={{ backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          {/* Modal panel */}
          <motion.div
            key="modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <motion.div
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white pointer-events-auto"
              style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Hero image */}
              <div className="relative h-52 overflow-hidden rounded-t-2xl">
                <img
                  src={program.img}
                  alt={program.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Tag */}
                <span
                  className="absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full text-white font-mono"
                  style={{ backgroundColor: COLORS.primary }}
                >
                  {program.tag}
                </span>

                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-white transition-colors"
                  style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
                  aria-label="Tutup"
                >
                  <X size={16} />
                </button>

                {/* Title over image */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0"
                    style={{ backgroundColor: COLORS.primary }}
                  >
                    {renderIcon(program.iconName, 22)}
                  </div>
                  <h2
                    className="text-white"
                    style={heading({ fontSize: "1.5rem", lineHeight: 1.15 })}
                  >
                    {program.title}
                  </h2>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col gap-6">

                {/* About */}
                <p className="text-muted-foreground leading-relaxed">
                  {program.detail.about}
                </p>

                {/* Meta strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { icon: <Clock size={15} />, label: "Durasi", value: program.detail.duration },
                    { icon: <BarChart2 size={15} />, label: "Level", value: program.detail.level },
                    { icon: <Users size={15} />, label: "Mentor", value: program.detail.mentors },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl p-3 flex flex-col gap-1"
                      style={{ backgroundColor: COLORS.neutralTint }}
                    >
                      <div
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                        style={{ color: COLORS.primary }}
                      >
                        {m.icon} {m.label}
                      </div>
                      <div className="text-xs text-foreground font-medium leading-snug">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Topics */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen size={16} style={{ color: COLORS.primary }} />
                    <h3
                      className="font-bold text-foreground text-sm uppercase tracking-wider"
                      style={{ color: COLORS.secondary }}
                    >
                      Yang Akan Kamu Pelajari
                    </h3>
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {program.detail.topics.map((t) => (
                      <li key={t} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span
                          className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-white"
                          style={{ backgroundColor: COLORS.primary, minWidth: "1rem" }}
                        >
                          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                            <path d="M1.5 4L3.5 6L6.5 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Outcomes */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 size={16} style={{ color: COLORS.primary }} />
                    <h3
                      className="font-bold text-sm uppercase tracking-wider"
                      style={{ color: COLORS.secondary }}
                    >
                      Yang Akan Kamu Dapatkan
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-2">
                    {program.detail.outcomes.map((o) => (
                      <li
                        key={o}
                        className="flex items-start gap-3 text-sm font-medium text-foreground rounded-xl px-3 py-2"
                        style={{
                          backgroundColor: COLORS.primaryTintSoft,
                          border: `1px solid ${COLORS.primaryTint}`,
                        }}
                      >
                        <span style={{ color: COLORS.primary, marginTop: "1px" }}>✦</span>
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <PillLink
                  variant="primary"
                  href="#daftar"
                  onClick={onClose}
                  className="w-full py-3.5 transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  style={{ fontSize: "0.95rem" }}
                >
                  Daftar Program Ini <ArrowRight size={16} />
                </PillLink>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
