/** Shared entrance animation presets so sections stay visually consistent. */

type Offset = { x?: number; y?: number };

export function fadeIn(
  { x = 0, y = 0 }: Offset,
  { duration = 0.5, delay = 0 }: { duration?: number; delay?: number } = {},
) {
  return {
    initial: { opacity: 0, x, y },
    animate: { opacity: 1, x: 0, y: 0 },
    transition: { duration, delay, ease: "easeOut" as const },
  };
}

/** Animates once the element scrolls into view. */
export function revealOnScroll(
  { x = 0, y = 0 }: Offset,
  {
    duration = 0.5,
    delay = 0,
    margin = "0px",
  }: { duration?: number; delay?: number; margin?: string } = {},
) {
  return {
    initial: { opacity: 0, x, y },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: { once: true, margin },
    transition: { duration, delay, ease: "easeOut" as const },
  };
}

/** Scale-based reveal used by the closing CTA. */
export function revealScaleOnScroll({ duration = 0.6 }: { duration?: number } = {}) {
  return {
    initial: { opacity: 0, scale: 0.95 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true },
    transition: { duration },
  };
}
