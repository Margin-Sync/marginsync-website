"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * The real Margin interface, clickable, with sample data.
 *
 * public/demo is the app's own renderer built in demo mode (VITE_DEMO=1), so
 * every screen is the shipping UI, not a copy. Demo mode swaps the app's link
 * to the Mac for fixed sample answers: nothing reads Apple Notes, writes to
 * Notion or signs anyone in, and next.config.ts blocks the demo from making
 * network requests at all. See public/demo/README.md for how to rebuild it.
 *
 * The app is laid out for a 1360px window, so it renders at that size and is
 * scaled down to fit. Desktop only: on phones the page shows screenshots.
 */
const APP_W = 1360;
const APP_H = 820;

function siteTheme(): "light" | "dark" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function onThemeChange(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

export function LiveApp() {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.7);
  // Follow the site's light/dark switch (null while rendering on the server).
  const theme = useSyncExternalStore(onThemeChange, siteTheme, () => null);
  const [loadedTheme, setLoadedTheme] = useState<string | null>(null);
  const loaded = loadedTheme === theme;

  // Fit the 1360px app to the available width.
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / APP_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);



  return (
    <div
      ref={frame}
      className="relative overflow-hidden rounded-[14px] border border-line-2 bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_60px_-30px_rgba(0,0,0,0.28)]"
      style={{ height: APP_H * scale }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: APP_W, height: APP_H, transform: `scale(${scale})` }}
      >
        {theme && (
          <iframe
            key={theme}
            title="Margin, interactive demo with sample data"
            src={`/demo/index.html?view=home&theme=${theme}`}
            loading="lazy"
            onLoad={() => setLoadedTheme(theme)}
            className={`h-full w-full border-0 transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
          />
        )}
        {/* The window's lights, in the app's own top row (as on the screenshots). */}
        {[
          { x: 27, c: "#ff5f57" },
          { x: 50, c: "#febc2e" },
          { x: 73, c: "#28c840" },
        ].map((l) => (
          <span
            key={l.c}
            aria-hidden
            className="pointer-events-none absolute rounded-full"
            style={{ left: l.x - 7, top: 26 - 7, width: 14, height: 14, background: l.c }}
          />
        ))}
      </div>
    </div>
  );
}
