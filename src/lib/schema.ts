import { site } from "./site";
import { faqItems } from "./faq";

/**
 * JSON-LD for the search engines.
 *
 * Two rules govern everything in here, and both are worth stating because
 * breaking either is actively worse than shipping no structured data at all:
 *
 * 1. Every value must be true and must appear on the page a human sees.
 *    Schema is a machine-readable restatement of the page, not a place to make
 *    extra claims.
 * 2. No aggregateRating and no review. Those produce the star ratings in search
 *    results, they are the single most abused property in schema, and Margin
 *    has no reviews to report. Inventing them is a manual-action risk and a lie.
 */

type Json = Record<string, unknown>;

/**
 * The app itself. `SoftwareApplication` is what Google understands for a
 * downloadable program: category, platform, price, and where to get it.
 */
export function softwareApplicationSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    applicationCategory: "UtilitiesApplication",
    applicationSubCategory: "Productivity",
    operatingSystem: "macOS 13.0 or later",
    processorRequirements: "Apple silicon",
    url: site.url,
    downloadUrl: `${site.url}/download`,
    description: site.description,
    screenshot: `${site.url}/shots/hero-dark.png`,
    softwareHelp: `${site.url}/how-to-sync-apple-notes-to-notion`,
    releaseNotes: site.releasesUrl,
    /** Free for the whole beta. When that changes, this must change with it. */
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${site.url}/download`,
    },
    author: {
      "@type": "Person",
      name: site.author.name,
      url: site.author.socials.find((s) => s.label === "LinkedIn")?.href,
    },
    publisher: { "@type": "Person", name: site.author.name },
  };
}

/**
 * The homepage FAQ, restated for the FAQPage rich result. Generated from the
 * same array the accordion renders, so the two cannot disagree.
 */
export function faqPageSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** Margin as the publisher: the name and logo Google shows beside results. */
const ORG = {
  "@type": "Organization",
  "@id": `${site.url}/#org`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo.png`,
};

/**
 * Who publishes the site and what it's called. Goes on the homepage, where
 * Google looks for it; every other page points back to it by @id.
 */
export function siteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...ORG, email: site.email },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        alternateName: site.domain,
        url: site.url,
        publisher: { "@id": ORG["@id"] },
      },
    ],
  };
}

/**
 * A named article, for the guide pages. No fake dates - if a date is wrong it
 * is worse than absent, so callers pass the real ones. The byline says
 * "From Margin", so the author here is Margin too.
 */
export function articleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  published: string;
  modified: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    url: `${site.url}${opts.path}`,
    mainEntityOfPage: `${site.url}${opts.path}`,
    image: `${site.url}${opts.path}/opengraph-image.jpg`,
    datePublished: opts.published,
    dateModified: opts.modified,
    author: ORG,
    publisher: ORG,
    isPartOf: { "@id": `${site.url}/#website` },
  };
}

/** The Guides page: the articles it lists, in order. */
export function guidesSchema(items: { title: string; href: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Guides",
    url: `${site.url}/guides`,
    isPartOf: { "@id": `${site.url}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${site.url}${a.href}`,
        name: a.title,
      })),
    },
  };
}

/** Where a page sits, so search results can show a path rather than a bare URL. */
export function breadcrumbSchema(
  trail: { name: string; path: string }[],
): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${site.url}${crumb.path}`,
    })),
  };
}
