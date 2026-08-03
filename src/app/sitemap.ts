import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/download", priority: 0.9 },
    /* The written pages. Someone searching the problem rather than the product
       lands here first, so they rank above the reference pages. */
    { path: "/how-to-sync-apple-notes-to-notion", priority: 0.8 },
    { path: "/apple-notes-api", priority: 0.8 },
    { path: "/alternatives", priority: 0.7 },
    { path: "/limitations", priority: 0.5 },
    { path: "/privacy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
  ];
  return routes.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  }));
}
