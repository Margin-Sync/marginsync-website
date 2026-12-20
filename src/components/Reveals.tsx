"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Watches every [data-reveal] element and marks it .is-in once it scrolls
 * into view. Mounted once in the root layout; re-scans on each page change.
 * The layout's inline script hides reveal targets before first paint and
 * un-hides everything if this never runs, so content can't get stuck hidden.
 */
export function Reveals() {
  const pathname = usePathname();

  useEffect(() => {
    (window as unknown as { __reveals?: boolean }).__reveals = true;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
