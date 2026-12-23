import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { articles } from "@/lib/articles";

/**
 * Only real dates go in lastModified. Stamping every page with the build time
 * tells Google the whole site changed on every deploy, and it learns to ignore
 * the field. Articles carry their own date; other pages leave it out.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Map(articles.map((a) => [a.href, a.updated]));
  const latestArticle = articles.map((a) => a.updated).sort().at(-1);
  const routes: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/download", priority: 0.9 },
    { path: "/features", priority: 0.9 },
    { path: "/guides", priority: 0.8 },
    { path: "/security", priority: 0.7 },
    { path: "/faq", priority: 0.7 },
    /* The written pages. Someone searching the problem rather than the product
       lands here first, so they rank above the reference pages. */
    { path: "/how-to-sync-apple-notes-to-notion", priority: 0.8 },
    { path: "/apple-notes-api", priority: 0.8 },
    { path: "/export-apple-notes-to-notion", priority: 0.8 },
    { path: "/alternatives", priority: 0.7 },
    { path: "/roadmap", priority: 0.6 },
    { path: "/privacy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
  ];
  return routes.map(({ path, priority }) => {
    const date = path === "/guides" ? latestArticle : updated.get(path);
    return {
      url: `${site.url}${path}`,
      ...(date ? { lastModified: new Date(date) } : {}),
      changeFrequency: "monthly",
      priority,
    };
  });
}
