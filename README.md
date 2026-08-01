# marginsync.app

Marketing site for **Margin** - the macOS app that syncs Apple Notes to Notion.

Not to be confused with [margin9.com](https://margin9.com), which is a separate
project that happens to share the name.

## Stack

Next.js 16 (App Router, Turbopack) - React 19 - Tailwind CSS v4 - TypeScript.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Brand

Sourced from the app monorepo (`packages/core/brand/README.md` and
`apps/sync/src/styles/tokens.css`) - **green `#40C558` on ink `#14131A`**, the
aperture mark, Newsreader for display, Inter for body, JetBrains Mono for labels.
All tokens live in `src/app/globals.css`. Dark is the default; light is opt-in
and persisted to `localStorage` under `margin-theme`.

> The gold `#FFC233` palette in the monorepo's `packages/core/design-system/colors.ts`
> is dead. Don't reintroduce it.

## Where the content comes from

`src/lib/site.ts` holds every fact the site repeats (price, sync interval, system
requirements). Change it there, not in the pages.

The download page reads the **live** GitHub release from
[`martinoyovo/margin-releases`](https://github.com/martinoyovo/margin-releases)
via `src/lib/releases.ts`, revalidating hourly - so the version, size and date
follow whatever `release.sh` last published. If an Intel DMG ever ships, the page
picks it up on its own.

## The positioning

Margin is a **struggle-fixer for a problem nobody had solved**, not "another sync
app" and not an AI product. The whole argument of the homepage is:

1. You've already tried copy-paste, Zapier, Shortcuts, exporting to a folder.
2. None of them work because **Apple publishes no Apple Notes API** - that's why
   Zapier has no trigger for it, and it isn't your fault.
3. Then straight to the product: what the app looks like, what survives the
   trip, and why your notes are safe.

**Do not publish the implementation.** A removed `Pipeline.tsx` section once
listed the actual sync stages by name, which is a blueprint for cloning the
product and buys nothing a buyer cares about. Keep public copy at the level of
"this is harder than it looks, and it's handled". The same applies to change
detection and attachment de-duplication: describe the outcome, never the method.
The no-API argument still lives where it converts, in the comparison table and
the FAQ, without the recipe attached.

Don't foreground the AI assistant. It isn't in the shipping build, and it pulls
the site away from the problem people are actually searching for.

## Claims to keep honest

The copy deliberately describes only what the shipping app does:

- Sync, folders, attachments and soft deletes are **real** and described as such.
- The AI assistant is **not** in the build. It appears only in the "on the
  roadmap" section - don't promote it until it ships.
- Only an arm64 build is published, so the site says Apple silicon.
- Deleting a note does **not** delete in Notion by default (`deleteRemovedNotes`
  is off), so the site says "off by default" rather than "deletes are soft".

## The privacy claims are load-bearing

`src/lib/privacy.ts` is the single source for every data-handling statement, and
each line was read out of the app source rather than written from memory. The
homepage section and `/privacy` both render from it, so they cannot drift apart.
If the app's data flow changes, change that file first.

Two earlier drafts of this site shipped claims that were **false**, and both are
the kind a technical reader disproves in an afternoon:

- *"There is no Margin server in the middle."* There is. Supabase holds
  `note_mappings` / `folder_mappings` / `account_mappings` so a reinstall
  re-links pages instead of duplicating the library.
- *"Your notes never leave your Mac."* They leave for Notion the moment you
  sync, which is the entire product.

The current copy states the awkward parts on purpose, including that
`apple_folder_path` means **folder names do reach the server** (note titles and
bodies never do). Don't quietly smooth that back out: for a tool that reads
private notes, a disprovable claim costs more than the thing it was hiding.

Verified absent from the app, and therefore claimed on the site: no analytics,
crash-reporting or ad SDK of any kind, and exactly one macOS permission
(Automation for Notes). Re-check with a grep before repeating either claim.

## Before launch

- [ ] Point `marginsync.app` at this Vercel project
- [ ] Have the privacy policy and terms reviewed - they're written in good faith
      from how the app actually behaves, not by a lawyer
- [ ] Confirm the macOS version floor (currently stated as 11+)
- [ ] Set up a real inbox for `hello@marginsync.app`
