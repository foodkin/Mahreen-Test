"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Clock,
  BarChart2,
  Users,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  Code2,
  Paintbrush,
  Users as UsersIcon,
} from "lucide-react";
import type { Program, ProgramIconName } from "@/lib/data";
import RemoteImage from "@/components/global/RemoteImage";

const ICONS: Record<ProgramIconName, React.ReactNode> = {
  Code2: <Code2 size={22} />,
  Paintbrush: <Paintbrush size={22} />,
  Users: <UsersIcon size={22} />,
};

interface ProgramModalProps {
  program: Program | null;
  onClose: () => void;
}

export default function ProgramModal({ program, onClose }: ProgramModalProps) {
  // Close on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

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
                <RemoteImage
                  src={program.img}
                  alt={program.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Tag */}
                <span
                  className="absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full text-white font-mono"
                  style={{ backgroundColor: "#cc0001" }}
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
                    style={{ backgroundColor: "#cc0001" }}
                  >
                    {ICONS[program.iconName]}
                  </div>
                  <h2
                    className="text-white"
                    style={{
                      fontFamily: "'Fraunces', serif",
                      fontWeight: 900,
                      fontSize: "1.5rem",
                      lineHeight: 1.15,
                    }}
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
                      style={{ backgroundColor: "#f5f3ef" }}
                    >
                      <div
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                        style={{ color: "#cc0001" }}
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
                    <BookOpen size={16} style={{ color: "#cc0001" }} />
                    <h3
                      className="font-bold text-foreground text-sm uppercase tracking-wider"
                      style={{ color: "#0c1b44" }}
                    >
                      Yang Akan Kamu Pelajari
                    </h3>
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {program.detail.topics.map((t) => (
                      <li key={t} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span
                          className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-white"
                          style={{ backgroundColor: "#cc0001", minWidth: "1rem" }}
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
                    <CheckCircle2 size={16} style={{ color: "#cc0001" }} />
                    <h3
                      className="font-bold text-sm uppercase tracking-wider"
                      style={{ color: "#0c1b44" }}
                    >
                      Yang Akan Kamu Dapatkan
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-2">
                    {program.detail.outcomes.map((o) => (
                      <li
                        key={o}
                        className="flex items-start gap-3 text-sm font-medium text-foreground rounded-xl px-3 py-2"
                        style={{ backgroundColor: "#fff8f8", border: "1px solid #ffe5e5" }}
                      >
                        <span style={{ color: "#cc0001", marginTop: "1px" }}>✦</span>
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <a
                  href="#daftar"
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-white font-bold transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  style={{ backgroundColor: "#cc0001", fontSize: "0.95rem" }}
                >
                  Daftar Program Ini <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}