/**
 * Renders each article's link-preview card: its cover art edge to edge with a
 * small "Margin · Guides" tag, saved as src/app/<slug>/opengraph-image.jpg
 * (Next serves it as the page's og:image).
 *
 *   npm run og:art
 *
 * The card renderer (next/og) can't draw the layered SVG art, so Chrome draws
 * it once, exactly as the page shows it, and sips (macOS) turns it into a JPEG
 * small enough for every chat app. Re-run after adding or changing art in
 * src/components/ArticleArt.tsx or adding an article, then commit the images.
 */
import { renderToStaticMarkup } from "react-dom/server";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, existsSync, statSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { ArticleArt, type ArtKind } from "../src/components/ArticleArt";

// Article folder under src/app → its cover art.
const CARDS: [slug: string, kind: ArtKind][] = [
  ["how-to-sync-apple-notes-to-notion", "sync"],
  ["apple-notes-api", "api"],
  ["alternatives", "compare"],
  ["export-apple-notes-to-notion", "export"],
];
const PILL = `<div style="position:absolute;left:40px;bottom:36px;display:flex;align-items:center;gap:10px;padding:12px 20px 12px 16px;background:#f6f1e7;border:3px solid #1d1c1a;border-radius:999px;font:24px -apple-system,BlinkMacSystemFont,'Helvetica Neue',sans-serif;color:#1d1c1a"><svg width="28" height="28" viewBox="0 0 200 200"><path d="M 38.37 71.26 A 68.0 68.0 0 1 0 71.26 38.37" fill="none" stroke="#1d1c1a" stroke-width="19" stroke-linecap="round"/><circle cx="100" cy="100" r="21" fill="#40C558"/></svg><span style="font-weight:600">Margin</span><span style="opacity:.55">· Guides</span></div>`;
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

if (!existsSync(CHROME)) {
  console.error(`Chrome not found at ${CHROME}. Set CHROME=/path/to/chrome.`);
  process.exit(1);
}

for (const [slug, kind] of CARDS) {
  const svg = renderToStaticMarkup(<ArticleArt kind={kind} id={`og-${kind}`} width={1200} height={630} />);
  const dir = mkdtempSync(join(tmpdir(), "og-art-"));
  const html = join(dir, "art.html");
  writeFileSync(html, `<!doctype html><html><body style="margin:0"><div style="position:relative;width:1200px;height:630px">${svg}${PILL}</div></body></html>`);
  const png = join(dir, "card.png");
  execFileSync(CHROME, [
    "--headless",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    `--user-data-dir=${join(dir, "profile")}`,
    `--screenshot=${png}`,
    `file://${html}`,
  ], { stdio: "ignore", timeout: 30000 });
  // JPEG keeps the paper grain at a fraction of the PNG's size.
  const jpg = resolve(process.cwd(), "src", "app", slug, "opengraph-image.jpg");
  execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "82", png, "--out", jpg], { stdio: "ignore" });
  unlinkSync(png);
  console.log(`✓ src/app/${slug}/opengraph-image.jpg (${Math.round(statSync(jpg).size / 1024)} KB)`);
}
