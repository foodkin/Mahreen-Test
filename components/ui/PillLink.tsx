import type { AnchorHTMLAttributes, CSSProperties } from "react";
import { COLORS } from "@/lib/theme";

const BASE = "inline-flex items-center justify-center gap-2 rounded-full font-bold";

const VARIANTS = {
  /** Brand red fill, white label. */
  primary: { className: "text-white", style: { backgroundColor: COLORS.primary } },
  /** White fill, brand red label — for use on brand red backgrounds. */
  inverse: { className: "bg-white", style: { color: COLORS.primary } },
  /** Translucent fill for use over imagery. */
  glass: {
    className:
      "bg-white/10 text-white border border-white/30 backdrop-blur-sm hover:bg-white/20 transition-colors",
    style: {},
  },
  /** Outlined white label for use on brand red backgrounds. */
  outline: {
    className: "border-2 border-white text-white hover:bg-white/10 transition-colors",
    style: {},
  },
} satisfies Record<string, { className: string; style: CSSProperties }>;

interface PillLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant: keyof typeof VARIANTS;
}

/** Rounded call-to-action link shared by the hero, CTA and modal. */
export default function PillLink({
  variant,
  className = "",
  style,
  ...props
}: PillLinkProps) {
  const { className: variantClass, style: variantStyle } = VARIANTS[variant];
  return (
    <a
      {...props}
      className={`${BASE} ${variantClass} ${className}`}
      style={{ ...variantStyle, ...style }}
    />
  );
}
