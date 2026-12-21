# marginsync.app

Marketing site for **Margin**, the macOS app that syncs Apple Notes to Notion.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript.

## Where things live

| What | Where |
| --- | --- |
| Every fact the site repeats | `src/lib/site.ts` |
| Every data-handling claim | `src/lib/privacy.ts` |
| The homepage FAQ, and its schema | `src/lib/faq.ts` |
| Structured data (JSON-LD) | `src/lib/schema.ts` |
| Design tokens, both themes | `src/app/globals.css` |
| Product screenshots | `public/shots/` |

Change facts in `site.ts` rather than in the pages, so two pages can never
disagree with each other.

The download page reads the **live** GitHub release from
[`martinoyovo/margin-releases`](https://github.com/martinoyovo/margin-releases)
via `src/lib/releases.ts`, revalidating hourly, so the version, size and date
follow whatever the release script last published.

## Screenshots

Generated, never taken by hand:

```bash
cd ../apple-notes-to-notion/apps/sync
npm run shots
```

That runs the app's own renderer against invented demo fixtures and writes both
themes straight into `public/shots/`. Fixtures rather than a real machine
because these files ship publicly, and capturing a real library would publish
whatever folder names and note titles happen to be on it.

The captures are clean app UI. `Shot.tsx` draws the macOS titlebar and traffic
lights in CSS, so they stay sharp at any size and follow the page theme.

## The privacy claims are load-bearing

`src/lib/privacy.ts` is the single source for every data-handling statement on
the site, and each line was read out of the app source rather than written from
memory. The homepage trust section and `/privacy` both render from it, so the
two cannot drift apart.

**If the app's data flow changes, change that file first.** For a tool that
reads private notes, a claim a reader can disprove costs more than whatever it
was hiding, so the copy states the awkward parts deliberately: folder names do
reach the server, note titles and bodies never do.

Verify against the app source before repeating any claim here. More than one has
needed correcting already.

## Search

The site has to be findable by someone searching the problem, not the product
name, because "Margin" collides with MarginNote in every result. Three pages
exist for that, and they are written to be useful whether or not you install
anything:

| Page | The search it answers |
| --- | --- |
| `/apple-notes-api` | "is there an apple notes api", "apple notes zapier trigger" |
| `/how-to-sync-apple-notes-to-notion` | "how to sync apple notes to notion" |
| `/alternatives` | "apple notes shortcuts notion", "export apple notes to notion" |

They are linked from the nav, the footer and the homepage body. An orphan page
doesn't rank, so anything added here needs a link from somewhere real.

**Structured data** lives in `src/lib/schema.ts`: `SoftwareApplication` and
`FAQPage` on the homepage, `Article` and `BreadcrumbList` on each guide. Two
rules, both non-negotiable: every value must also be visible to a human on the
page, and no `aggregateRating` or `review` until there are real ones to report.
Fabricated stars are the fastest route to a manual action.

**Search Console** ownership is verified by a meta tag, switched on by setting
`GOOGLE_SITE_VERIFICATION` in the Vercel project to the token Google gives you.
Unset, the tag is omitted, which is what preview deployments and forks should
do. After it verifies, submit `/sitemap.xml` once.

## Notes

- Dark is the default theme. Light is opt-in and persisted to `localStorage`
  under `margin-theme`.
- `/pricing` exists but is unlisted: nothing links to it, it is out of the
  sitemap, and it is marked `noindex`. To restore it, re-add the nav and footer
  entries, put it back in `sitemap.ts`, and drop the `robots` block on the page.
- The site counts page views with Vercel Web Analytics. Cookieless, no profile,
  and disclosed on `/privacy`. It only reports when hosted on Vercel.
- The copy avoids the characters `—`, `·` and `→` throughout.

## Before launch

- [ ] Point `marginsync.app` at the Vercel project
- [ ] Set `GOOGLE_SITE_VERIFICATION`, verify in Search Console, submit the
      sitemap. Nothing else about search matters until this is done.
- [ ] Have the privacy policy and terms reviewed by a lawyer. They are written
      in good faith from how the app actually behaves, not by one.
- [ ] Confirm the macOS version floor, currently stated as 11 or later
- [ ] Set up a real inbox for `hello@marginsync.app`
- [ ] Click through the five footer social links and confirm they resolve

## The interactive demo (`public/demo`)

The clickable app in the "See the app" section is the Margin app's own UI,
built in demo mode with sample data. Rebuild it from the app repo after a UI
change:

```bash
cd apps/sync   # in the apple-notes-to-notion repo, on the latest main
VITE_DEMO=1 npx vite build --target es2022 --outDir <this repo>/public/demo --emptyOutDir
```

Demo mode replaces the app's link to the Mac with fixed answers, and
`next.config.ts` blocks the demo from making any network request.
Current build: app commit a94b82c.
