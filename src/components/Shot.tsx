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
      <div className="relative overflow-hidden rounded-[14px] border border-line-2 bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_60px_-30px_rgba(0,0,0,0.28)]">
        <TitleBar />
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
 * The macOS titlebar, drawn rather than photographed.
 *
 * The captures are clean app UI with no window chrome, so the frame lives here:
 * it stays sharp at any size, follows the page theme, and can be restyled
 * without recapturing ten screenshots. Baking it into the PNGs would fix it at
 * one resolution and one appearance.
 *
 * Traffic lights only. No title text, because the captures already carry the
 * app's own header and a second one reads as a mistake.
 */
function TitleBar() {
  return (
    <div
      aria-hidden
      className="flex h-9 items-center gap-2 border-b border-line bg-surface px-4"
    >
      <span className="h-[11px] w-[11px] rounded-full bg-[#ff5f57]" />
      <span className="h-[11px] w-[11px] rounded-full bg-[#febc2e]" />
      <span className="h-[11px] w-[11px] rounded-full bg-[#28c840]" />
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
