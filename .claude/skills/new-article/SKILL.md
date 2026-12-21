---
name: new-article
description: How to add a new article (guide, explainer or comparison) to marginsync.app, including its illustrated cover art. Use whenever someone asks to write, publish or add an article, guide or blog post to the site, or to make cover art for one.
---

# Adding an article to marginsync.app

Every article has five parts: the page, the cover art, the entry in the
article list, the link-preview card, and the sitemap. Do all five, then
preview, then publish only when the owner says to.

## 1. Write it in a plain, human voice

The owner has rejected copy that sounds machine-written. Before writing,
read an existing article (`src/app/how-to-sync-apple-notes-to-notion/page.tsx`)
and match it.

- Short sentences, everyday words, second person ("you").
- No slogans or stock phrasing: no "genuinely", "the question behind the
  question", "dead on arrival", "waiting for nothing", "by design",
  "here's the proof", "the bridge Apple never built".
- No author name anywhere. The byline says "From Margin" (the layout does
  this already).
- Every claim about what the app does must be checked against the app
  source (the `apple-notes-to-notion` repo, latest `main`), not written
  from memory. Things that have been wrong before: deleted notes are
  *archived* in Notion (there is no Deleted folder); the note-to-page ID
  table lives on Margin's server, not on the Mac; Full Disk Access is
  optional, not never requested; the minimum macOS is the app's
  `minimumSystemVersion` (13.0 today, see `src/lib/site.ts`); Intel Macs
  are not supported or planned.
- About 600 words reads in 3 minutes; set `readMinutes` to match.

## 2. Create the page

Copy an existing article folder under `src/app/<slug>/` and keep its
shape:

```tsx
export const metadata: Metadata = {
  ...pageMeta({ title: TITLE, description: DESCRIPTION, path: PATH, shareTitle: TITLE }),
};
// ...
<Article title={TITLE} standfirst="..." art="<art-kind>" readMinutes={3} updated="<Month Year>">
  <Part heading="..." id="...">...</Part>
</Article>
```

Keep the `articleSchema` and `breadcrumbSchema` JSON-LD blocks. Link to
other articles and to `/roadmap`, `/security`, `/download` where it helps.
Apostrophes in JSX text must be written `&apos;` (lint fails otherwise).

## 3. Draw the cover art

Covers live in `src/components/ArticleArt.tsx`. Add a new `ArtKind`, a
background colour in `BG`, and a function that draws it. The look is
editorial art in the style of Anthropic's blog covers: beautiful first,
meaning second.

**Style rules**
- Canvas 1600 × 720, cropped to fit (keep the important shapes inside
  x 220 to 1380 so the 16:9 cards don't cut them).
- One flat, muted background colour per article, different from the
  others. Used so far: sage `#cddcc6` (sync), clay `#e8c1ad` (api), soft
  blue `#c4d4ea` (compare).
- Ink line work: `INK` (#1d1c1a), strokes 4 to 6 px, round caps and joins.
- Fills only from `CREAM` (#f6f1e7), `SUN` (#f2c14e), the background or a
  slightly darker shade of it. The grain overlay is added automatically.
- A few small "+" sparkles for balance. No text, no logos, no app
  screenshots, no Apple or Notion marks.
- One or two shapes may drift slowly: add `className="art-float"` or
  `"art-drift"` to a group. Nothing faster.

**The one rule that matters most:** use a single, everyday metaphor that
reads at a glance without explanation. Test it by asking "would someone
who hasn't read the article say what's going on?" A cover that needs a
caption has failed.
- Build it from simple geometry (circles, rounded rectangles, stars,
  triangles, straight and gently curved lines). Hand-coded SVG can draw
  those precisely; it can't fake realistic mechanical objects, which need
  perspective and overlap to look right.
- Worked: loose note sheets threading into a neat grid (syncing); a plug
  in front of a closed door with a question bubble (no API); a
  shape-sorter where only the gold star fits the hole (comparing options).
- Failed: abstract winding paths with dead-end bars (read as a tangle of
  lines); a key ring with keys and a padlock, redrawn three times (keys
  fanned like spokes, a key painted across the lock, a ring that didn't
  look like a ring). Don't draw keys, chains, hands or other objects that
  only look right in perspective.

## 4. Add it to the article list

Add an entry to `src/lib/articles.ts` (href, title, a one-or-two-sentence
plain summary, kind: Guide / Explainer / Comparison, art, readMinutes).
The Guides page (`/guides`) lists from this array in order; the first
entry is shown large.

Also add it to the footer's Guides column in `src/components/Footer.tsx`.

## 5. Link-preview card and sitemap

- The preview card is the article's cover art with a small "Margin · Guides"
  tag, no title (every app prints the title under the card). Add
  `[slug, art]` to `CARDS` in `scripts/render-og-art.tsx`, run
  `npm run og:art` (needs Chrome and macOS `sips`), and commit the
  `src/app/<slug>/opengraph-image.jpg` it writes. Re-run whenever the art
  changes. Keep each card under ~300 KB so chat apps show it.
- Write the card's alt text (the article title) to
  `src/app/<slug>/opengraph-image.alt.txt`, with no trailing newline.
- Add the path to `src/app/sitemap.ts`.

## 6. Check, then stop

- `npx tsc --noEmit -p . && npx eslint src && npx next build`
- Preview in the browser at desktop and 375 px wide, light and dark. Look
  at the cover art closely, not as a thumbnail.
- Check nothing pokes past the screen edge on phones (it makes them open
  zoomed in).
- Commit on `main`. Do not push or deploy until the owner says so; pushing
  `main` deploys to production through Vercel.
