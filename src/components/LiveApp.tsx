"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * The real Margin interface, clickable, with sample data.
 *
 * public/demo is the app's own renderer built in demo mode (VITE_DEMO=1), so
 * every screen is the shipping UI, not a copy. Demo mode swaps the app's link
 * to the Mac for fixed sample answers: nothing reads Apple Notes, writes to
 * Notion or signs anyone in, and next.config.ts blocks the demo from making
 * network requests at all. See README.md for how to rebuild it.
 *
 * So nobody scrolls past it thinking it's a picture, it plays itself once it's
 * on screen: a cursor moves through the app and really clicks (the demo is
 * same-origin, so the page can reach into it). The moment a visitor moves the
 * mouse inside the window, clicks or presses a key, the tour stops for good
 * and the app is theirs.
 *
 * The app is laid out for a 1360px window, so it renders at that size and is
 * scaled down to fit. Desktop only, in the hero: phones get the screenshot.
 */
const APP_W = 1360;
/** Same window height as the hero screenshot, so the placeholder fits exactly. */
const APP_H = 790;

function siteTheme(): "light" | "dark" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}
function onThemeChange(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

const WIDE = "(min-width: 1024px)";
function onWidthChange(cb: () => void) {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const isWide = () => window.matchMedia(WIDE).matches;

/* ── The scripted tour ─────────────────────────────────────────────────── */

type Find = (d: Document) => Element | null | undefined;
type Step = { find?: Find; click?: Find; wait: number };

const nav = (label: string): Find => (d) => d.querySelector(`button[title^="${label} ("]`);
const account = (name: string): Find => (d) =>
  [...d.querySelectorAll("button")].find((b) => b.textContent?.trim().startsWith(name) && b.closest(".pane-surface"));
const folderRow = (path: string): Find => (d) => d.querySelector(`.tree-row[data-folder-id="folder:${path}"]`);
const folderBox = (path: string): Find => (d) => folderRow(path)(d)?.querySelector(".cb");

/** One loop. Every step that changes something is undone later in the loop. */
const TOUR: Step[] = [
  { wait: 1400 },
  { find: nav("Folders"), wait: 1100 },
  { find: account("iCloud"), wait: 1000 },
  { find: folderBox("iCloud/Recipes"), click: folderRow("iCloud/Recipes"), wait: 1700 },
  { find: folderBox("iCloud/Recipes"), click: folderRow("iCloud/Recipes"), wait: 900 },
  { find: account("iCloud"), wait: 700 },
  { find: nav("Activity"), wait: 2000 },
  { find: nav("Schedule"), wait: 1800 },
  { find: nav("Home"), wait: 2600 },
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function LiveApp() {
  const frame = useRef<HTMLDivElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(0.7);
  const theme = useSyncExternalStore(onThemeChange, siteTheme, () => null);
  const [loadedTheme, setLoadedTheme] = useState<string | null>(null);
  const loaded = loadedTheme === theme;
  // Only load the app where it's shown (desktop); phones never download it.
  const wide = useSyncExternalStore(onWidthChange, isWide, () => false);

  const [mode, setMode] = useState<"tour" | "yours">("tour");
  const [cursor, setCursor] = useState<{ x: number; y: number; tap: boolean; show: boolean }>({
    x: APP_W * 0.62,
    y: APP_H * 0.7,
    tap: false,
    show: false,
  });
  const [visible, setVisible] = useState(false);
  const [hintGone, setHintGone] = useState(false);

  // Fit the 1360px app to the available width.
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / APP_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Only play while the window is on screen.
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Hand over when a visitor really reaches into the window: a click, a key,
  // or a deliberate mouse movement. Not on the window merely scrolling under a
  // resting pointer, which fires move events with no movement in them.
  useEffect(() => {
    if (mode !== "tour" || !loaded) return;
    const doc = iframe.current?.contentDocument;
    if (!doc) return;
    let travelled = 0;
    const takeOver = () => setMode("yours");
    const onMove = (e: PointerEvent) => {
      travelled += Math.abs(e.movementX) + Math.abs(e.movementY);
      if (travelled > 24) takeOver();
    };
    doc.addEventListener("pointermove", onMove);
    doc.addEventListener("pointerdown", takeOver);
    doc.addEventListener("keydown", takeOver);
    return () => {
      doc.removeEventListener("pointermove", onMove);
      doc.removeEventListener("pointerdown", takeOver);
      doc.removeEventListener("keydown", takeOver);
    };
  }, [mode, loaded]);

  // The "your turn" note fades a few seconds after the handover.
  useEffect(() => {
    if (mode !== "yours") return;
    const t = setTimeout(() => setHintGone(true), 3500);
    return () => clearTimeout(t);
  }, [mode]);

  // Play the tour.
  useEffect(() => {
    if (mode !== "tour" || !loaded || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;

    (async () => {
      setCursor((c) => ({ ...c, show: true }));
      for (let i = 0; !cancelled; i = (i + 1) % TOUR.length) {
        const step = TOUR[i];
        const doc = iframe.current?.contentDocument;
        if (!doc) break;
        const target = step.find?.(doc);
        if (target) {
          const r = target.getBoundingClientRect();
          setCursor((c) => ({ ...c, x: r.left + r.width / 2, y: r.top + r.height / 2 }));
          await sleep(750);
          if (cancelled) break;
          setCursor((c) => ({ ...c, tap: true }));
          await sleep(140);
          if (cancelled) break;
          const clickable = (step.click?.(doc) ?? target) as HTMLElement;
          clickable.click();
          setCursor((c) => ({ ...c, tap: false }));
        }
        await sleep(step.wait);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [mode, loaded, visible]);

  const touring = mode === "tour" && loaded;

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
        {/* The screenshot holds the space until the live app has loaded. */}
        {theme && !loaded && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/shots/hero-${theme}.png`} alt="" className="absolute inset-0 h-full w-full" />
        )}
        {theme && wide && (
          <iframe
            ref={iframe}
            key={theme}
            title="Margin, interactive demo with sample data"
            src={`/demo/index.html?view=home&theme=${theme}`}
            onLoad={() => setLoadedTheme(theme)}
            className={`relative h-full w-full border-0 transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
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

        {/* The tour's cursor. */}
        {touring && (
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-10 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translate(${cursor.x - 6}px, ${cursor.y - 4}px)`,
              opacity: cursor.show ? 1 : 0,
            }}
          >
            <span
              className={`absolute -left-4 -top-4 h-10 w-10 rounded-full bg-[#40c558]/30 transition-transform duration-150 ${
                cursor.tap ? "scale-100" : "scale-0"
              }`}
            />
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              className={`drop-shadow-[0_3px_6px_rgba(0,0,0,0.35)] transition-transform duration-150 ${cursor.tap ? "scale-90" : ""}`}
            >
              <path d="M4 2.5l14.5 8.6-6.3 1.6-3.2 5.8L4 2.5z" fill="#14131a" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </div>
        )}
      </div>

      {/* What's happening, and how to take over. Drawn at page scale, not app scale. */}
      {loaded && !hintGone && (
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex justify-center">
          <span className="inline-flex items-center gap-2.5 rounded-full bg-[#14131a]/90 px-4 py-2 text-[13.5px] font-medium text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] backdrop-blur">
            {mode === "tour" ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#40c558] opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#40c558]" />
                </span>
                Playing a demo. Move your mouse here to try it yourself.
              </>
            ) : (
              <>
                <HandIcon />
                Your turn. Click anything.
              </>
            )}
          </span>
        </div>
      )}
    </div>
  );
}

function HandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 11V5a1.5 1.5 0 0 1 3 0v5" />
      <path d="M12 10V4a1.5 1.5 0 0 1 3 0v6" />
      <path d="M15 10V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1.5a5 5 0 0 1-4-2l-3.2-4.3a1.5 1.5 0 0 1 2.4-1.8L9 14v-3" />
    </svg>
  );
}
