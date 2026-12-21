import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Title, description and link-preview text for one page.
 *
 * Next replaces (not merges) a parent's openGraph/twitter objects when a page
 * sets its own, so every page sets all of it here. The preview image comes
 * from the opengraph-image file in the page's own folder.
 */
export function pageMeta({
  title,
  description,
  path,
  shareTitle,
}: {
  title: string;
  description: string;
  path: string;
  /** What the preview shows as its title; defaults to "<title> | Margin". */
  shareTitle?: string;
}): Metadata {
  const t = shareTitle ?? `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, url: path, title: t, description },
    twitter: { card: "summary_large_image", title: t, description },
  };
}
