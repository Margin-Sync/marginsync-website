import { site } from "./site";

/**
 * The objections that actually stop someone installing a sync tool, answered
 * plainly. Every answer is a real behaviour of the app - but stated as a
 * guarantee, not as a confession. The exhaustive technical detail lives on
 * /privacy for anyone who wants to verify it.
 *
 * This lives in lib rather than in the component because two things render it:
 * the accordion on the homepage, and the FAQPage structured data in the same
 * page's <head>. Google penalises schema that doesn't match the visible text,
 * so the two must be the same strings, not two copies that drift.
 */
export const faqItems = [
  {
    q: "Why can't Zapier or Shortcuts already do this?",
    a: "Apple doesn't offer an API for Notes, so Zapier, Make and IFTTT have no Apple Notes trigger. Shortcuts can read a note when you run it, but it can't run in the background, notice changes, create Notion blocks or bring images along. Margin does all of that.",
  },
  {
    q: "How is this different from exporting my notes?",
    a: "An export is a one-time copy: on macOS Tahoe, Notes can export one note at a time as Markdown, and the copy is out of date as soon as you edit the note. Folders don't come with it. Margin keeps Notion updated, turns each note into Notion blocks, and only re-sends notes that changed.",
  },
  {
    q: "Can Margin change or delete my Apple Notes?",
    a: "No. Margin can only read from Notes. Sync goes one way, from Apple Notes to Notion.",
  },
  {
    q: "Do my notes go through your servers?",
    a: "No. Notes go from your Mac straight to Notion. Our server only stores IDs that link each note to its Notion page, so reinstalling doesn't create duplicates. The security page lists every field.",
  },
  {
    q: "Is there any tracking or analytics?",
    a: "The app has no analytics and no ads. Error reports are off unless you turn them on in Permissions. When on, a failed sync sends an error code, how long it ran and how many notes it saw. It can't send note text, titles or folder names. This website counts page views without cookies.",
  },
  {
    q: "Why does macOS ask for access to my Notes?",
    a: "That's the standard macOS prompt for one app talking to another, and Apple writes the wording. Margin needs it to read your notes. Full Disk Access is optional: it only helps Margin notice new or renamed folders right away. You can revoke either in System Settings.",
  },
  {
    q: "What if I edit the synced page in Notion?",
    a: "Apple Notes wins. Margin leaves the page alone until you edit that note again, then updates the page to match. If you'd rather keep Notion edits, turn off Sync updates and Margin will only create new pages.",
  },
  {
    q: "What happens when I delete a note?",
    a: "By default, nothing in Notion changes. If you turn on Remove deleted notes, the page is archived in Notion on the next full sync, so you can still restore it.",
  },
  {
    q: "What about images and attachments?",
    a: "Images sync. Each image is uploaded once and reused, even if it appears in several notes. PDFs and other attachments don't sync yet. We're working on it.",
  },
  {
    q: "Notion asks me to pick pages. Which do I choose?",
    a: "Pick or create one empty page. Margin puts all your folders and notes under it and can't see anything else in your workspace.",
  },
  {
    q: "Do I need a Notion API key?",
    a: "No. You connect through Notion's sign-in screen. The connection is stored in your Mac's Keychain, and you can revoke it from Notion at any time.",
  },
  {
    q: "Who builds Margin?",
    a: "An independent developer. Every release is signed with an Apple Developer ID, and support emails go straight to the person who writes the code.",
  },
  {
    q: "Is it a subscription?",
    a: "Margin is free during the beta, with no card needed. If that changes, you'll hear about it first. Your pages live in your own Notion either way.",
  },
  {
    q: "What are the requirements?",
    a: `${site.requirements}. Releases are notarized by Apple, so they open without a warning and update themselves.`,
  },
] as const;
