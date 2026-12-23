/**
 * Every article on the site, in the order the Guides page lists them.
 * Add an entry here when you add an article, and it shows up on /guides.
 */
import type { ArtKind } from "@/components/ArticleArt";

export type ArticleEntry = {
  href: string;
  title: string;
  /** One or two plain sentences for the card. */
  summary: string;
  kind: "Guide" | "Explainer" | "Comparison";
  art: ArtKind;
  readMinutes: number;
  /** When the article last changed for real (YYYY-MM-DD). Feeds the sitemap
      and the article schema; bump it only when the content changes. */
  updated: string;
};

export const articles: ArticleEntry[] = [
  {
    href: "/how-to-sync-apple-notes-to-notion",
    title: "How to sync Apple Notes to Notion",
    summary:
      "Which method fits what you're doing, and a five-minute setup for a sync that stays up to date on its own.",
    kind: "Guide",
    art: "sync",
    readMinutes: 3,
    updated: "2026-12-22",
  },
  {
    href: "/export-apple-notes-to-notion",
    title: "Export Apple Notes to Notion for free, with Markdown",
    summary:
      "The free one-time move on macOS Tahoe: export notes as Markdown, import them into Notion, and know where it stops.",
    kind: "Guide",
    art: "export",
    readMinutes: 3,
    updated: "2026-12-22",
  },
  {
    href: "/apple-notes-api",
    title: "Is there an Apple Notes API?",
    summary: "Why Zapier can't connect to Apple Notes, and the three ways in that do exist.",
    kind: "Explainer",
    art: "api",
    readMinutes: 3,
    updated: "2026-12-20",
  },
  {
    href: "/alternatives",
    title: "Every way to get Apple Notes into Notion, compared",
    summary: "Six methods side by side, and the point where each one stops working.",
    kind: "Comparison",
    art: "compare",
    readMinutes: 3,
    updated: "2026-12-22",
  },
];
