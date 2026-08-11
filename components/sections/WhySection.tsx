"use client";

import { motion } from "motion/react";
import { Rocket, Star, Globe, Zap, Heart } from "lucide-react";
import { WHY_ITEMS, CARD_IMG_1 } from "@/lib/data";
import type { WhyIconName } from "@/lib/data";
import RemoteImage from "@/components/global/RemoteImage";

const ICONS: Record<WhyIconName, React.ReactNode> = {
  Rocket: <Rocket size={20} />,
  Star: <Star size={20} />,
  Globe: <Globe size={20} />,
  Zap: <Zap size={20} />,
  Heart: <Heart size={20} />,
};

export default function WhySection() {
  return (
    <section id="kenapa" className="py-16 md:py-24" style={{ backgroundColor: "#0c1b44" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* Left — text content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <span
                className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
                style={{
                  backgroundColor: "rgba(255,77,77,0.2)",
                  color: "#ff8080",
                }}
              >
                Kenapa Kami
              </span>
              <h2
                className="text-white mb-4 md:mb-6"
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: "clamp(1.6rem, 6vw, 3rem)",
                  fontWeight: 900,
                  lineHeight: 1.15,
                }}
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
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: i * 0.08, ease: "easeOut" }}
                >
                  <div
                    className="flex-shrink-0 w-9 h-9 md:w-10 md:h-10 rounded-lg flex items-center justify-center text-white"
                    style={{ backgroundColor: "rgba(204,0,1,0.8)" }}
                  >
                    {ICONS[item.iconName]}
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
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div
              className="absolute -top-4 -left-4 w-full h-full rounded-3xl"
              style={{ backgroundColor: "rgba(204,0,1,0.15)" }}
            />
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{ aspectRatio: "4/5" }}
            >
              <RemoteImage
                src={CARD_IMG_1}
                alt="Developer Indonesia berkarya"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div
                className="absolute bottom-6 left-6 right-6 rounded-2xl p-4"
                style={{
                  backgroundColor: "rgba(12,27,68,0.90)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div
                  className="font-mono text-xs mb-2 px-2 py-1 rounded inline-block"
                  style={{ backgroundColor: "rgba(204,0,1,0.3)", color: "#ff8080" }}
                >
                  // testimonial.ts
                </div>
                <div className="text-white font-semibold text-sm">
                  &ldquo;App-ku sekarang dipakai 5.000 petani di Jawa Timur
                  untuk pantau harga hasil panen.&rdquo;
                </div>
                <div className="text-white/60 text-xs mt-2">
                  Budi Santoso, Full-stack Dev · Surabaya · Peserta 2024
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — mobile only card (compact, below text) */}
          <motion.div
            className="relative block md:hidden"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div
              className="absolute -top-2 -left-2 w-full h-full rounded-2xl"
              style={{ backgroundColor: "rgba(204,0,1,0.15)" }}
            />
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ aspectRatio: "16/9" }}
            >
              <RemoteImage
                src={CARD_IMG_1}
                alt="Developer Indonesia berkarya"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div
                className="absolute bottom-3 left-3 right-3 rounded-xl p-3"
                style={{
                  backgroundColor: "rgba(12,27,68,0.90)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div
                  className="font-mono text-xs mb-1.5 px-2 py-0.5 rounded inline-block"
                  style={{ backgroundColor: "rgba(204,0,1,0.3)", color: "#ff8080" }}
                >
                  // testimonial.ts
                </div>
                <div className="text-white font-semibold text-xs leading-snug">
                  &ldquo;App-ku sekarang dipakai 5.000 petani di Jawa Timur
                  untuk pantau harga hasil panen.&rdquo;
                </div>
                <div className="text-white/60 text-xs mt-1">
                  Budi Santoso · Surabaya · Peserta 2024
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}