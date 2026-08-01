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
    "Apple ships no Notes API, so Zapier and Shortcuts can't do this. Margin can: every note, folder and image synced to Notion automatically, from your Mac's menu bar. Read-only at the source, and your notes never touch our servers.",

  /** The repo holding the notarized DMG and the electron-updater feed. */
  releasesRepo: "martinoyovo/margin-releases",
  releasesUrl: "https://github.com/martinoyovo/margin-releases/releases",

  /** Pricing - free during the beta, one-time afterwards. See go-live-runbook.md */
  price: {
    beta: "Free",
    full: "$29",
    founding: "$19",
  },

  /**
   * Only an arm64 DMG is published today (release.sh builds for the host arch),
   * so the site advertises Apple silicon only. The macOS floor follows Electron 28
   * plus the PyInstaller JIT entitlement, which wants macOS 11+.
   * If an Intel build starts shipping, the download page picks it up automatically.
   */
  requirements: "macOS 11 or later, Apple silicon",

  email: "hello@marginsync.app",

  /** How often the app syncs, stated once so the copy can't drift. */
  syncInterval: "every 2 minutes",
} as const;
