import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

/**
 * The link-preview card every page shares, with its own headline and app
 * screen. Left: the headline. Right: the real app, bleeding off the edge.
 *
 * Screens are the dark captures in public/shots, so re-running the screenshot
 * script updates every card. Default fonts only: fetching a webfont at build
 * time would make each deploy depend on the network.
 */

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const INK = "#0b0b0d";
const PAPER = "#F3F3F4";
const MUTED = "#A3A4AA";
const FAINT = "#6F7178";
const GREEN = "#40C558";

/** Captures are 2720px wide (1360 app px at 2x); shown 1120px wide here. */
const SHOT_W = 1120;
const APP_PX = SHOT_W / 1360;

export async function ogCard({
  line1,
  line2,
  sub,
  shot = "hero",
}: {
  line1: string;
  line2: string;
  sub: string;
  shot?: "hero" | "folders" | "activity" | "schedule" | "notion";
}) {
  const img = await readFile(join(process.cwd(), "public", "shots", `${shot}-dark.png`), "base64");
  const longest = Math.max(line1.length, line2.length);
  const fontSize = longest > 22 ? 46 : longest > 17 ? 52 : 62;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: INK, position: "relative" }}>
        <div
          style={{
            position: "absolute",
            top: -320,
            left: 380,
            width: 1000,
            height: 1000,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(64,197,88,0.22) 0%, rgba(64,197,88,0.06) 42%, rgba(11,11,13,0) 70%)",
          }}
        />

        {/* The app window. Its lights sit in the app's own top row, where
            macOS puts them (trafficLightPosition 18,18; centred 26px down). */}
        <div
          style={{
            position: "absolute",
            left: 648,
            top: 116,
            width: 640,
            height: 560,
            display: "flex",
            overflow: "hidden",
            borderRadius: 16,
            border: "1px solid #2A2A30",
            boxShadow: "0 40px 100px -35px rgba(0,0,0,0.9)",
          }}
        >
          <img src={`data:image/png;base64,${img}`} alt="" width={SHOT_W} height={Math.round(SHOT_W * 0.58)} style={{ objectFit: "cover", objectPosition: "top left" }} />
          {[
            { x: 27, c: "#ff5f57" },
            { x: 50, c: "#febc2e" },
            { x: 73, c: "#28c840" },
          ].map((l) => (
            <div
              key={l.c}
              style={{
                position: "absolute",
                left: (l.x - 7) * APP_PX,
                top: (26 - 7) * APP_PX,
                width: 14 * APP_PX,
                height: 14 * APP_PX,
                borderRadius: 9999,
                background: l.c,
              }}
            />
          ))}
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 620,
            padding: "60px 0 56px 68px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="44" height="44" viewBox="0 0 200 200">
              <path d="M 38.37 71.26 A 68.0 68.0 0 1 0 71.26 38.37" fill="none" stroke={PAPER} strokeWidth="19" strokeLinecap="round" />
              <circle cx="100" cy="100" r="21" fill={GREEN} />
            </svg>
            <span style={{ fontSize: 30, color: PAPER, fontWeight: 600 }}>{site.name}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize, color: PAPER, lineHeight: 1.06, letterSpacing: -2, fontWeight: 600 }}>
              {line1}
            </div>
            <div style={{ display: "flex", fontSize, color: GREEN, lineHeight: 1.06, letterSpacing: -2, fontWeight: 600 }}>
              {line2}
            </div>
            <div style={{ display: "flex", marginTop: 24, fontSize: 24, color: MUTED, lineHeight: 1.35 }}>{sub}</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, color: FAINT }}>
            <div style={{ width: 10, height: 10, borderRadius: 9999, background: GREEN }} />
            <span>{site.domain}</span>
            <span>for Mac</span>
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
