/**
 * Every article on the site, in the order the Guides page lists them.
 * Add an entry here when you add an article, and it shows up on /guides.
 */
export type ArticleShot = "hero" | "folders" | "activity" | "schedule" | "notion";

export type ArticleEntry = {
  href: string;
  title: string;
  /** One or two plain sentences for the card. */
  summary: string;
  kind: "Guide" | "Explainer" | "Comparison";
  shot: ArticleShot;
  readMinutes: number;
};

export const articles: ArticleEntry[] = [
  {
    href: "/how-to-sync-apple-notes-to-notion",
    title: "How to sync Apple Notes to Notion",
    summary:
      "Which method fits what you're doing, and a five-minute setup for a sync that stays up to date on its own.",
    kind: "Guide",
    shot: "folders",
    readMinutes: 3,
  },
  {
    href: "/apple-notes-api",
    title: "Is there an Apple Notes API?",
    summary: "Why Zapier can't connect to Apple Notes, and the three ways in that do exist.",
    kind: "Explainer",
    shot: "notion",
    readMinutes: 3,
  },
  {
    href: "/alternatives",
    title: "Every way to get Apple Notes into Notion, compared",
    summary: "Six methods side by side, and the point where each one stops working.",
    kind: "Comparison",
    shot: "activity",
    readMinutes: 3,
  },
];
