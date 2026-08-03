import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} | ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The social card: the hero, compressed into 1200x630.
 *
 * It used to be type on ink. That card was clean and said nothing a link
 * preview doesn't already say - the title and description sit right underneath
 * it in every client, so a card carrying only more words is a wasted panel.
 * This one shows the app, which is the one thing the surrounding text can't.
 *
 * The screenshot is the same `public/shots/hero-dark.png` the homepage uses, so
 * regenerating the shots (see that folder's README) updates the card too and
 * there is no second asset to keep in step. It is deliberately oversized and
 * clipped by the window frame: a whole 2720px capture scaled to fit would be a
 * grey smudge at thumbnail size, whereas a crop bleeding off the right and
 * bottom edges stays readable and reads as a window continuing past the frame.
 *
 * Deliberately uses the default font stack - fetching a webfont at build time
 * would make the card a network dependency for every deploy.
 */

const INK = "#14131A";
const PAPER = "#F7F6F3";
const MUTED = "#9B98A6";
const FAINT = "#6B6878";
const GREEN = "#40C558";

export default async function OpengraphImage() {
  // process.cwd() is the project root; the card is generated at build time.
  const shot = await readFile(
    join(process.cwd(), "public", "shots", "hero-dark.png"),
    "base64",
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: INK,
          position: "relative",
        }}
      >
        {/* the aperture glow, behind the window */}
        <div
          style={{
            position: "absolute",
            top: -320,
            left: 380,
            width: 1000,
            height: 1000,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(64,197,88,0.22) 0%, rgba(64,197,88,0.06) 42%, rgba(20,19,26,0) 70%)",
          }}
        />

        {/* The app, bleeding off the right edge. */}
        <div
          style={{
            position: "absolute",
            left: 648,
            top: 116,
            width: 640,
            height: 560,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            borderRadius: 16,
            border: "1px solid #2A2833",
            boxShadow: "0 40px 100px -35px rgba(0,0,0,0.9)",
          }}
        >
          {/* macOS chrome, drawn rather than captured - same as Shot.tsx */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              height: 34,
              paddingLeft: 16,
              background: "#1B1A22",
              borderBottom: "1px solid #2A2833",
            }}
          >
            <div
              style={{
                width: 11,
                height: 11,
                borderRadius: 9999,
                background: "#ff5f57",
              }}
            />
            <div
              style={{
                width: 11,
                height: 11,
                borderRadius: 9999,
                background: "#febc2e",
              }}
            />
            <div
              style={{
                width: 11,
                height: 11,
                borderRadius: 9999,
                background: "#28c840",
              }}
            />
          </div>
          <div style={{ display: "flex", overflow: "hidden" }}>
            <img
              src={`data:image/png;base64,${shot}`}
              alt=""
              width={1120}
              height={593}
            />
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 648,
            padding: "60px 0 56px 68px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="44" height="44" viewBox="0 0 200 200">
              <path
                d="M 38.37 71.26 A 68.0 68.0 0 1 0 71.26 38.37"
                fill="none"
                stroke={PAPER}
                strokeWidth="19"
                strokeLinecap="round"
              />
              <circle cx="100" cy="100" r="21" fill={GREEN} />
            </svg>
            <span style={{ fontSize: 30, color: PAPER, fontWeight: 600 }}>
              {site.name}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {/* The homepage headline, verbatim, so the card and the page it
                opens are the same promise. */}
            <div
              style={{
                display: "flex",
                fontSize: 60,
                color: PAPER,
                lineHeight: 1.06,
                letterSpacing: -2.2,
              }}
            >
              Your Apple Notes,
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 60,
                color: GREEN,
                lineHeight: 1.06,
                letterSpacing: -2.2,
              }}
            >
              rebuilt in Notion.
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 24,
                fontSize: 24,
                color: MUTED,
                lineHeight: 1.35,
              }}
            >
              Synced automatically. One way, never destructive.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 22,
              color: FAINT,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 9999,
                background: GREEN,
              }}
            />
            <span>{site.domain}</span>
            <span>macOS</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
