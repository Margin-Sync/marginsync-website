import fs from "node:fs";
import path from "node:path";

/**
 * A framed product screenshot with the Raycast-style glow behind it.
 *
 * Screenshots live in `public/shots/`. Because this is a server component the
 * existence check happens at build time, so the page degrades gracefully:
 * until a file is dropped in, the caller's fallback renders instead and the
 * layout never collapses. Drop `public/shots/<name>.png` in and it appears.
 * Theme-aware pairs use `public/shots/<name>-dark.png` and
 * `public/shots/<name>-light.png`; when both exist the site swaps them with
 * the page theme.
 */

export function shotExists(name: string): boolean {
  return Boolean(getShotSources(name));
}

function shotFileExists(fileName: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", "shots", fileName));
  } catch {
    return false;
  }
}

function getShotSources(name: string):
  | {
      fallback?: string;
      dark?: string;
      light?: string;
    }
  | null {
  const fallback = shotFileExists(`${name}.png`) ? `/shots/${name}.png` : undefined;
  const dark = shotFileExists(`${name}-dark.png`) ? `/shots/${name}-dark.png` : undefined;
  const light = shotFileExists(`${name}-light.png`) ? `/shots/${name}-light.png` : undefined;

  if (!fallback && !dark && !light) return null;

  return { fallback, dark, light };
}

export function Shot({
  name,
  alt,
  glow = false,
  className = "",
  priority = false,
}: {
  name: string;
  alt: string;
  glow?: boolean;
  className?: string;
  priority?: boolean;
}) {
  const sources = getShotSources(name);

  if (!sources) return null;

  const loading = priority ? "eager" : "lazy";
  const singleSource = sources.dark ?? sources.light ?? sources.fallback;

  return (
    <div className={`relative ${className}`}>
      {glow && <Glow />}
      <div className="shot-frame relative overflow-hidden rounded-[9px] border bg-card sm:rounded-[14px] [container-type:inline-size] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_60px_-30px_rgba(0,0,0,0.28)]">
        <TrafficLights />
        {sources.dark && sources.light ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sources.dark}
              alt={alt}
              loading={loading}
              className="theme-shot theme-shot-dark h-auto w-full"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sources.light}
              alt={alt}
              loading={loading}
              className="theme-shot theme-shot-light h-auto w-full"
            />
          </>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={singleSource} alt={alt} loading={loading} className="block h-auto w-full" />
        )}
      </div>
    </div>
  );
}

/**
 * The window's traffic lights, drawn onto the capture where macOS puts them.
 *
 * The app has no separate title bar: its 52 px top row holds the lights and
 * the sidebar button side by side (electron/main.ts trafficLightPosition
 * {x: 18, y: 18}, centred 26 px down). Captures come from the renderer, which
 * leaves that corner empty, so the lights are placed here at the same app
 * pixels. Every capture is 1360 px wide, so 1 app px = 100/1360 cqw and the
 * lights scale with the image at any size.
 */
const APP_WIDTH = 1360;
const cq = (px: number) => `${(px / APP_WIDTH) * 100}cqw`;

function TrafficLights() {
  const lights = [
    { x: 27, c: "#ff5f57" },
    { x: 50, c: "#febc2e" },
    { x: 73, c: "#28c840" },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {lights.map((l) => (
        <span
          key={l.c}
          className="absolute rounded-full"
          style={{
            left: cq(l.x - 7),
            top: cq(26 - 7),
            width: cq(14),
            height: cq(14),
            background: l.c,
            boxShadow: "inset 0 0 0 0.5px rgba(0,0,0,0.12)",
          }}
        />
      ))}
    </div>
  );
}

/** The soft green bloom that makes a dark screenshot sit in the page. */
function Glow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -inset-x-12 -top-16 bottom-0 -z-10"
      style={{
        background:
          "radial-gradient(60% 55% at 50% 40%, rgba(64,197,88,0.16) 0%, rgba(64,197,88,0.05) 45%, transparent 72%)",
        filter: "blur(28px)",
      }}
    />
  );
}

/**
 * Placeholder shown where a screenshot hasn't been supplied yet. Deliberately
 * plain - it should look like a gap to fill, never like a design choice.
 */
export function ShotPlaceholder({ label }: { label: string }) {
  return (
    <div className="grid aspect-[16/10] w-full place-items-center rounded-2xl border border-dashed border-line-2 bg-surface">
      <div className="px-6 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
          Screenshot pending
        </p>
        <p className="mt-2 text-[13.5px] text-muted">{label}</p>
      </div>
    </div>
  );
}
