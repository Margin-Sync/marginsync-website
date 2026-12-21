import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Reveals } from "@/components/Reveals";
import { site } from "@/lib/site";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  preload: false,
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  /** Phrased as the things people actually type when they're stuck on this. */
  keywords: [
    "Apple Notes to Notion",
    "Apple Notes to Notion connector",
    "export Apple Notes to Notion",
    "sync Apple Notes to Notion",
    "Apple Notes Notion integration",
    "Apple Notes Zapier",
    "Apple Notes API",
    "macOS menu bar app",
  ],
  authors: [{ name: "Martino Yovo" }],
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  /**
   * Search Console ownership. The token is not a secret - it ships in the HTML
   * of every page by design - but it lives in an env var so that a fork or a
   * preview deployment doesn't claim ownership of the production property.
   * Set GOOGLE_SITE_VERIFICATION in the Vercel project to switch it on; when
   * it's unset Next omits the tag entirely.
   */
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  /** Must track the real grounds in globals.css, or mobile browser chrome
      shows a colour the page never uses. */
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

/**
 * Applies the theme before first paint: a stored choice wins, otherwise the
 * page follows the Mac's own appearance, the same way the app does.
 */
const themeScript = `
(function(){
  var key = "margin-theme";
  var root = document.documentElement;
  function applyTheme(t) {
    var light = t === "light";
    root.dataset.theme = light ? "light" : "dark";
    root.classList.toggle("light", light);
    root.classList.toggle("dark", !light);
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute(
        "aria-label",
        light ? "Switch to dark theme" : "Switch to light theme"
      );
    }
  }
  function storedTheme() {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }
  function persistTheme(t) {
    try {
      localStorage.setItem(key, t);
    } catch (e) {}
  }
  // Scroll reveals: hide targets before first paint, and give up after a
  // moment if the reveal script never loads, so nothing stays hidden.
  root.classList.add("motion");
  setTimeout(function(){ if (!window.__reveals) root.classList.remove("motion"); }, 2500);
  try {
    var stored = storedTheme();
    var systemDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(stored === "light" || stored === "dark" ? stored : (systemDark ? "dark" : "light"));
  } catch (e) {}
  document.addEventListener("DOMContentLoaded", function(){
    applyTheme(root.dataset.theme === "light" ? "light" : "dark");
  });
  document.addEventListener("click", function(event){
    var target = event.target;
    if (!target || !target.closest) return;
    var button = target.closest("[data-theme-toggle]");
    if (!button) return;
    var next = root.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    persistTheme(next);
  });
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${newsreader.variable} ${geistMono.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        {children}
        <Reveals />
        {/* Cookieless page counts. Chosen over the usual options because this
            site argues that its claims are checkable, and loading a tracker
            that follows people between sites would undercut every privacy
            paragraph on it. No cookies, no cross-site identity, no profile.
            Disclosed on /privacy rather than left for someone to find in the
            network tab. Only reports when hosted on Vercel. */}
        <Analytics />
      </body>
    </html>
  );
}
