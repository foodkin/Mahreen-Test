import type { CSSProperties } from "react";

export const COLORS = {
  primary: "#cc0001",
  primaryLight: "#ff4d4d",
  primarySoft: "#ff8080",
  primaryTint: "#ffe5e5",
  primaryTintSoft: "#fff8f8",
  secondary: "#0c1b44",
  neutralTint: "#f5f3ef",
} as const;

export const ALPHA = {
  primary85: "rgba(204,0,1,0.85)",
  primary80: "rgba(204,0,1,0.8)",
  primary30: "rgba(204,0,1,0.3)",
  primaryLight20: "rgba(255,77,77,0.2)",
  primary15: "rgba(204,0,1,0.15)",
  secondary90: "rgba(12,27,68,0.90)",
  secondary75: "rgba(12,27,68,0.75)",
  white10: "rgba(255,255,255,0.1)",
  white08: "rgba(255,255,255,0.08)",
} as const;

export const SERIF = "'Fraunces', serif";

type HeadingOptions = {
  fontSize: string;
  fontWeight?: number;
  lineHeight?: number;
  letterSpacing?: string;
};

/** Display heading style built on the brand serif face. */
export function heading({
  fontSize,
  fontWeight = 900,
  lineHeight,
  letterSpacing,
}: HeadingOptions): CSSProperties {
  return { fontFamily: SERIF, fontSize, fontWeight, lineHeight, letterSpacing };
}

/** Frosted card surface used for the code snippet and testimonial overlays. */
export function frostedPanel(backgroundColor: string, borderColor: string): CSSProperties {
  return {
    backgroundColor,
    backdropFilter: "blur(8px)",
    border: `1px solid ${borderColor}`,
  };
}
