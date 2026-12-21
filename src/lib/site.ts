/**
 * Single source of truth for the facts the site repeats.
 * Keep these in sync with the app: apps/sync/package.json (version, productName),
 * docs/go-live-runbook.md (pricing) and packages/core/config.ts (PRO_PRICE_DISPLAY).
 */

export const site = {
  name: "Margin",
  domain: "marginsync.app",
  url: "https://marginsync.app",
  /**
   * Category-defining rather than descriptive: "the connector" claims the slot,
   * and it doubles as the phrase people actually search for. Deliberately not
   * "the #1 connector" - an unverifiable ranking is the one kind of claim this
   * site can't afford, given the whole pitch rests on being checkable.
   */
  tagline: "The Apple Notes to Notion connector for Mac",
  /**
   * Leads with the struggle, because that's what people are searching for -
   * they've tried Zapier and Shortcuts and want to know why nothing works.
   *
   * Careful with the privacy half of this sentence. An earlier draft claimed
   * notes "never leave your Mac", which is false the moment they reach Notion -
   * a claim a technical reader can disprove is worse than no claim at all.
   */
  description:
    "Apple ships no Notes API, so Zapier and Shortcuts can't do this. Margin can: the notes, folders and images you choose, synced to Notion automatically from your Mac's menu bar. Read-only at the source, and your notes never touch our servers.",

  /** The repo holding the notarized DMG and the electron-updater feed. */
  releasesRepo: "martinoyovo/margin-releases",
  releasesUrl: "https://github.com/martinoyovo/margin-releases/releases",

  /**
   * Pricing, such as it is: free for the whole beta.
   *
   * The future price deliberately does not live here. It used to, and the site
   * quoted it as settled fact: a specific number plus a founding discount for
   * beta users. Both were promises that would have to be honoured, made before
   * anyone knew what the product would be worth. If a price is set later, it
   * gets announced on its own terms rather than sitting on a marketing page
   * waiting to become a commitment.
   */
  price: {
    beta: "Free",
  },

  /**
   * Only an arm64 DMG is published today (release.sh builds for the host arch),
   * so the site advertises Apple silicon only. The macOS floor follows Electron 28
   * plus the PyInstaller JIT entitlement; the app sets minimumSystemVersion 13.0.
   * If an Intel build starts shipping, the download page picks it up automatically.
   */
  requirements: "macOS 13 or later, Apple silicon",

  email: "hello@marginsync.app",

  /**
   * Where to find the person who makes it.
   *
   * An indie Mac app is bought partly on the strength of there being a real
   * name behind it, so these are an asset rather than an aside. Framed as
   * "built by", never as "it is only me". The same fact reads as either
   * craftsmanship or apology depending entirely on the wording.
   *
   * Only verifiable handles belong here. Add a platform by adding a line; the
   * footer renders whatever it finds.
   */
  author: {
    name: "Martino Yovo",
    socials: [
      { label: "X", href: "https://x.com/martinoyovo" },
      { label: "LinkedIn", href: "https://linkedin.com/in/martino-yovo" },
      { label: "Instagram", href: "https://instagram.com/martinoyovo" },
      // TikTok profiles only resolve with the @ prefix; without it the path
      // 404s rather than redirecting.
      { label: "TikTok", href: "https://tiktok.com/@martinoyovo1" },
      { label: "GitHub", href: "https://github.com/martinoyovo" },
    ] as { label: string; href: string }[],
  },

  /** How often the app syncs, stated once so the copy can't drift. */
  syncInterval: "every 15 minutes or on your schedule",
} as const;
