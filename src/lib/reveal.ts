import type { CSSProperties } from "react";

/**
 * Props that make an element slide in when it scrolls into view (see
 * components/Reveals.tsx and the Motion block in globals.css).
 *
 *   <div {...reveal()} />              slide up
 *   <div {...reveal(i)} />             slide up, staggered by position in a grid
 *   <div {...reveal(0, "zoom")} />     slide up and scale in
 *   <div {...reveal(0, "tilt")} />     tip forward and settle flat
 */
export function reveal(index = 0, kind: "" | "zoom" | "tilt" = "") {
  return {
    "data-reveal": kind,
    style: { "--reveal-delay": `${Math.min(index, 8) * 80}ms` } as CSSProperties,
  };
}
