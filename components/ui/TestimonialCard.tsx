import { ALPHA, COLORS, frostedPanel } from "@/lib/theme";
import { CARD_IMG_1 } from "@/lib/data";

const QUOTE =
  "\u201cApp-ku sekarang dipakai 5.000 petani di Jawa Timur untuk pantau harga hasil panen.\u201d";

const VARIANTS = {
  desktop: {
    offset: "-top-4 -left-4 rounded-3xl",
    frame: "rounded-3xl",
    aspectRatio: "4/5",
    overlay: "from-black/60",
    panel: "bottom-6 left-6 right-6 rounded-2xl p-4",
    label: "mb-2 px-2 py-1",
    quote: "text-sm",
    attribution: "mt-2",
    attributionText: "Budi Santoso, Full-stack Dev · Surabaya · Peserta 2024",
  },
  mobile: {
    offset: "-top-2 -left-2 rounded-2xl",
    frame: "rounded-2xl",
    aspectRatio: "16/9",
    overlay: "from-black/70",
    panel: "bottom-3 left-3 right-3 rounded-xl p-3",
    label: "mb-1.5 px-2 py-0.5",
    quote: "text-xs leading-snug",
    attribution: "mt-1",
    attributionText: "Budi Santoso · Surabaya · Peserta 2024",
  },
};

interface TestimonialCardProps {
  variant: keyof typeof VARIANTS;
}

/** Image card with an overlaid participant quote. */
export default function TestimonialCard({ variant }: TestimonialCardProps) {
  const v = VARIANTS[variant];

  return (
    <>
      <div
        className={`absolute w-full h-full ${v.offset}`}
        style={{ backgroundColor: ALPHA.primary15 }}
      />
      <div
        className={`relative overflow-hidden ${v.frame}`}
        style={{ aspectRatio: v.aspectRatio }}
      >
        <img
          src={CARD_IMG_1}
          alt="Developer Indonesia berkarya"
          className="w-full h-full object-cover"
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t ${v.overlay} via-transparent to-transparent`}
        />
        <div
          className={`absolute ${v.panel}`}
          style={frostedPanel(ALPHA.secondary90, ALPHA.white08)}
        >
          <div
            className={`font-mono text-xs rounded inline-block ${v.label}`}
            style={{ backgroundColor: ALPHA.primary30, color: COLORS.primarySoft }}
          >
            {"// testimonial.ts"}
          </div>
          <div className={`text-white font-semibold ${v.quote}`}>{QUOTE}</div>
          <div className={`text-white/60 text-xs ${v.attribution}`}>{v.attributionText}</div>
        </div>
      </div>
    </>
  );
}
