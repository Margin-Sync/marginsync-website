import fs from "node:fs";
import path from "node:path";

/**
 * A framed product screenshot with the Raycast-style glow behind it.
 *
 * Screenshots live in `public/shots/`. Because this is a server component the
 * existence check happens at build time, so the page degrades gracefully:
 * until a file is dropped in, the caller's fallback renders instead and the
 * layout never collapses. Drop `public/shots/<name>.png` in and it appears.
 */

export function shotExists(name: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", "shots", `${name}.png`));
  } catch {
    return false;
  }
}

export function Shot({
  name,
  alt,
  glow = true,
  className = "",
  priority = false,
}: {
  name: string;
  alt: string;
  glow?: boolean;
  className?: string;
  priority?: boolean;
}) {
  if (!shotExists(name)) return null;

  return (
    <div className={`relative ${className}`}>
      {glow && <Glow />}
      <div className="relative overflow-hidden rounded-xl border border-line-2 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.85)] sm:rounded-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/shots/${name}.png`}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          className="block h-auto w-full"
        />
      </div>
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
