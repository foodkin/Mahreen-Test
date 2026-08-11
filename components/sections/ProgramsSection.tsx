"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Code2, Paintbrush, Users } from "lucide-react";
import { PROGRAMS } from "@/lib/data";
import type { Program, ProgramIconName } from "@/lib/data";
import ProgramModal from "@/components/global/ProgramModal";
import RemoteImage from "@/components/global/RemoteImage";

const ICONS: Record<ProgramIconName, React.ReactNode> = {
  Code2: <Code2 size={28} />,
  Paintbrush: <Paintbrush size={28} />,
  Users: <Users size={28} />,
};

export default function ProgramsSection() {
  const [selected, setSelected] = useState<Program | null>(null);

  return (
    <>
      <section id="program" className="py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6">

          {/* Heading */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
              style={{ backgroundColor: "#ffe5e5", color: "#cc0001" }}
            >
              Program Kami
            </span>
            <h2
              className="text-foreground"
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                fontWeight: 900,
                lineHeight: 1.1,
              }}
            >
              Tiga Jalur Developer,
              <br />
              Satu Misi untuk Bangsa
            </h2>
            <p
              className="text-muted-foreground max-w-xl mx-auto mt-4"
              style={{ lineHeight: 1.75 }}
            >
              Mahreen Indonesia membuka tiga jalur agar setiap developer menemukan
              cara terbaik berkontribusi lewat keahlian teknologi mereka.
            </p>
          </motion.div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {PROGRAMS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-xl transition-shadow duration-300"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-muted">
                  <RemoteImage
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span
                    className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full text-white font-mono"
                    style={{ backgroundColor: "#cc0001" }}
                  >
                    {p.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div
                    className="mb-3 w-12 h-12 rounded-xl flex items-center justify-center text-white"
                    style={{ backgroundColor: "#cc0001" }}
                  >
                    {ICONS[p.iconName]}
                  </div>
                  <h3
                    className="text-foreground mb-2"
                    style={{
                      fontFamily: "'Fraunces', serif",
                      fontWeight: 700,
                      fontSize: "1.25rem",
                    }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {p.desc}
                  </p>

                  {/* "Pelajari Lebih" — triggers modal */}
                  <button
                    onClick={() => setSelected(p)}
                    className="mt-5 flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all cursor-pointer bg-transparent border-0 p-0"
                    style={{ color: "#cc0001" }}
                  >
                    Pelajari Lebih <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <ProgramModal program={selected} onClose={() => setSelected(null)} />
    </>
  );
}