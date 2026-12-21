/**
 * The verified data-flow facts.
 *
 * Every claim here was read out of the app source, not written from memory.
 * If you change how the app handles data, change it here first - the homepage
 * trust section and the /privacy disclosure both render from this file, so they
 * can never drift apart or quietly overstate the case.
 *
 * Sources (in the apple-notes-to-notion monorepo):
 *   apps/sync/entitlements.mac.plist          - the permission set
 *   apps/sync/package.json                    - NSAppleEventsUsageDescription
 *   packages/core/config.ts                   - every outbound host
 *   packages/core/auth/keychain.ts            - where the Notion token lives
 *   apps/sync/electron/sync/mappingStore.ts   - the exact remote row shapes
 *   apps/sync/electron/sync/exporterSyncEngine.ts - change detection + overwrite
 */

/** The three tables Margin's server holds, column for column. */
export const remoteTables = [
  {
    name: "note_mappings",
    purpose: "Re-link a note to its existing Notion page after a reinstall.",
    columns: [
      { col: "user_id", what: "Your account id" },
      { col: "apple_note_id", what: "Apple's opaque note identifier" },
      { col: "notion_page_id", what: "The Notion page it maps to" },
      { col: "install_id", what: "A random UUID for this install" },
      { col: "last_synced_at", what: "A timestamp" },
    ],
  },
  {
    name: "folder_mappings",
    purpose: "Re-link a folder to its existing Notion page.",
    columns: [
      { col: "user_id", what: "Your account id" },
      { col: "apple_folder_path", what: "The folder path (see the note below)" },
      { col: "notion_page_id", what: "The Notion page it maps to" },
      { col: "install_id", what: "A random UUID for this install" },
      { col: "last_synced_at", what: "A timestamp" },
    ],
  },
  {
    name: "account_mappings",
    purpose: "Re-link an account container (iCloud, On My Mac) to its page.",
    columns: [
      { col: "user_id", what: "Your account id" },
      { col: "apple_account_id", what: "Apple's account identifier" },
      { col: "notion_page_id", what: "The Notion page it maps to" },
      { col: "install_id", what: "A random UUID for this install" },
      { col: "last_synced_at", what: "A timestamp" },
    ],
  },
] as const;

/** What is categorically absent from those tables. */
export const neverStored = [
  "The text of a note",
  "The title of a note",
  "Images or any other attachment",
  "Checklists, tables or any block content",
  "Your Notion token",
  "Your Apple ID",
] as const;

/** Every host the app is capable of contacting, and why. */
export const outboundHosts = [
  {
    host: "api.notion.com",
    who: "Notion",
    why: "Your own workspace. This is where your notes are going. It is the entire point of the app.",
    carries: "Note content",
  },
  {
    host: "oauth.namelesstools.com",
    who: "Margin's connect broker",
    why: "Holds the Notion app secret so it isn't baked into a binary on your Mac. It hands the connection back to the app and steps out of the way.",
    carries: "No note data",
  },
  {
    host: "supabase.co",
    who: "Margin's account backend",
    why: "Your account, your licence, and the id-to-id mapping table above. Also error reports, but only if you switch them on.",
    carries: "No note data",
  },
  {
    host: "github.com",
    who: "The update feed",
    why: "Checks whether a newer signed release exists.",
    carries: "No note data",
  },
] as const;

/** The macOS permissions the app asks for - and the ones it pointedly doesn't. */
export const permissions = {
  asked: {
    name: "Automation for Notes",
    prompt: "Margin needs access to read your Notes for syncing to Notion.",
    why: "This is the permission that matters, and the only one Margin needs in order to sync. It is macOS's way of asking whether one app may talk to another. Margin uses it to ask the Notes app to hand over your notes, the same route the Notes app's own export uses. It never reads the contents of Apple's notes database.",
    scary:
      "macOS words this dialog alarmingly. It warns about \"documents and data\" and the ability to \"perform actions\". That text is written by Apple and is identical for every app that automates another, whether it reads one note or rewrites your whole library. It is not describing what Margin does.",
  },
  /**
   * Listed as optional rather than left out, because the app has a Permissions
   * screen that offers Full Disk Access. A site claiming Margin never asks for
   * it would be contradicted by the product within a minute of installing.
   *
   * What it actually buys: Margin watches the modification time of the Notes
   * database file, so a new or renamed folder shows up immediately. It never
   * opens that file or reads a byte out of it. Folder names and note content
   * both come from the Notes app over Automation. Declined, syncing is
   * unaffected; folder changes are picked up on the next scan instead.
   */
  optional: {
    name: "Full Disk Access",
    why: "Only so Margin notices a new or renamed folder straight away, by watching when the Notes database file last changed. It never opens that file or reads anything out of it, and syncing works the same without it. Skip it if you would rather.",
  },
  notAsked: [
    "Contacts, Calendar or Reminders",
    "Camera, microphone or screen recording",
    "Location",
    "Accessibility control of your Mac",
  ],
} as const;

/** Sync direction and the overwrite rule, stated exactly as the engine behaves. */
export const syncRules = [
  {
    t: "Margin never writes to Apple Notes",
    d: "Not a character. The connection to Notes is read-only, so no bug in a sync can touch your originals.",
  },
  {
    t: "Apple Notes is the source of truth",
    d: "Margin decides what to sync by comparing the Apple note against the version it last saw, never by reading your Notion pages back. It does ask Notion whether a page still exists before writing to it, so an archived page is reported rather than silently recreated.",
  },
  {
    t: "An unchanged note is never touched",
    d: "If the Apple note hasn't changed, Margin does not rewrite its page, and anything you added on the Notion side stays exactly where it is. A periodic check does ask Notion whether the page is still there, so you get told if one was archived or deleted.",
  },
  {
    t: "A changed note is rebuilt, not merged",
    d: "When the Apple note does change, Margin replaces that page's body with the new version, so edits made on the Notion side of that one page are replaced. There is a switch to turn this off.",
  },
  {
    t: "Deleting is off by default",
    d: "Removing a note in Apple Notes does not remove it from Notion unless you turn that on. When you do, the page is archived in Notion, where you can still restore it.",
  },
  {
    t: "A run that looks wrong stops itself",
    d: "Apple renumbers your notes when an account is re-added, or when you move to a new Mac, which can make a synced library look brand new. Rather than create it all a second time, Margin halts the run and tells you what it was about to do.",
  },
] as const;
