import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} | ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The social card: ink ground, the aperture mark, one green core.
 * Deliberately uses the default font stack - fetching a webfont at build time
 * would make the card a network dependency for every deploy.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#14131A",
          padding: 80,
          position: "relative",
        }}
      >
        {/* the aperture glow */}
        <div
          style={{
            position: "absolute",
            top: -260,
            left: 300,
            width: 900,
            height: 900,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(64,197,88,0.20) 0%, rgba(64,197,88,0.05) 40%, rgba(20,19,26,0) 68%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="60" height="60" viewBox="0 0 200 200">
            <path
              d="M 38.37 71.26 A 68.0 68.0 0 1 0 71.26 38.37"
              fill="none"
              stroke="#F7F6F3"
              strokeWidth="19"
              strokeLinecap="round"
            />
            <circle cx="100" cy="100" r="21" fill="#40C558" />
          </svg>
          <span style={{ fontSize: 40, color: "#F7F6F3", fontWeight: 600 }}>
            Margin
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 74,
              color: "#F7F6F3",
              lineHeight: 1.1,
              letterSpacing: -2,
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            Your Apple Notes, already in Notion.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#9B98A6" }}>
            Synced automatically. One way, never destructive.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 24,
            color: "#6B6878",
          }}
        >
          <span style={{ color: "#40C558" }}>●</span>
          <span>{site.domain}</span>
          <span>macOS</span>
        </div>
      </div>
    ),
    size,
  );
}
