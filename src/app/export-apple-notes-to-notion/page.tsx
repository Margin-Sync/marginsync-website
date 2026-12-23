import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Article, Part, Step, A, Verdict } from "@/components/Article";
import { JsonLd } from "@/components/JsonLd";
import { articles } from "@/lib/articles";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

const PATH = "/export-apple-notes-to-notion";
const PUBLISHED = "2026-12-22";

const TITLE = "Export Apple Notes to Notion for free, with Markdown";
const DESCRIPTION =
  "Since macOS Tahoe, Apple Notes can save a note as Markdown, and Notion imports Markdown. How to move notes this way, where it stops, and when you need a sync instead.";

export const metadata: Metadata = {
  ...pageMeta({ title: TITLE, description: DESCRIPTION, path: PATH, shareTitle: TITLE }),
};

/**
 * The free route, told straight. Someone moving a few notes once doesn't need
 * Margin, and saying so is what makes the rest of the site believable.
 *
 * Sources, checked December 2026:
 * - Apple: support.apple.com/guide/notes/not201900c07 (Notes 4.13, macOS 26).
 *   File > Export as > Markdown, one note at a time. Says nothing about how
 *   images, checklists or tables come out.
 * - Our own export, macOS 26.4.1, 2026-12-22: Title/Heading styles become # and
 *   ##, checklists become - [ ] and - [x], tables become Markdown tables, and
 *   images are linked from an Attachments folder beside the .md file. Text made
 *   big and bold without a Heading style stays plain bold.
 * - Our own import, notion.com on the Free plan, same day: Text & Markdown takes
 *   10 files at once and no zips; zips go in "Import your content" (5 MiB max).
 *   The .md alone left "This image couldn't be found" boxes; the
 *   zip kept the images. "## Heading"
 *   straight after a paragraph stayed literal, and Notes' ++underline++ did too.
 * - Notion: notion.com/help/import-data-into-notion. Settings > Import >
 *   Text & Markdown; several .md files at once or a ZIP; desktop and web only;
 *   5 MB per file on Free, 50 MB paid; about 120 imports every 12 hours;
 *   keeps headings, lists and code blocks, drops nonstandard Markdown.
 * Before changing a claim about images, checklists or tables, run a real note
 * through both apps again.
 */
export default function ExportPage() {
  return (
    <>
      <JsonLd
        schema={articleSchema({
          headline: TITLE,
          description: DESCRIPTION,
          path: PATH,
          published: PUBLISHED,
          modified: articles.find((a) => a.href === PATH)!.updated,
        })}
      />
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Margin", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: "Export Apple Notes to Notion", path: PATH },
        ])}
      />

      <Article
        title={TITLE}
        art="export"
        readMinutes={3}
        updated="December 2026"
        standfirst="Since macOS Tahoe, Apple Notes can save a note as a Markdown file, and Notion can import Markdown. That gives you a free way to move notes across with no app at all. Here's how it works, where it stops, and how to tell whether a one-time copy is enough."
      >
        <Part heading="What you need" id="needs">
          <p>
            A Mac on macOS Tahoe (macOS 26) or later. Older versions of Notes can
            only export a note as a PDF. On the Notion side, the importer works
            in the desktop app and on the website, not on your phone.
          </p>
        </Part>

        <Part heading="Moving a note" id="steps">
          <div className="mt-8 space-y-7">
            <Step n={1} heading="Export it from Notes">
              <p>
                Open Notes on your Mac, click the note, then choose{" "}
                <strong className="text-paper">File → Export as → Markdown</strong>.
                Name the file if you like and click Export. Put all your exports
                in one folder so they&apos;re easy to find.
              </p>
              <p>
                If the note has pictures, Notes saves a folder instead: the
                Markdown file, with an{" "}
                <strong className="text-paper">Attachments</strong> folder next to
                it that holds the pictures. Keep the two together.
              </p>
              <p>
                Notes exports one note at a time. Apple doesn&apos;t offer a way
                to export a whole folder, so repeat this for each note you want
                to move.
              </p>
            </Step>

            <Step n={2} heading="Import it into Notion">
              <p>
                In Notion, open <strong className="text-paper">Settings → Import</strong>.
                What you do next depends on whether the notes have pictures.
              </p>
              <p>
                <strong className="text-paper">Text only:</strong>{" "}
                choose Text &amp; Markdown and pick your .md files, up to 10 at a time. Each one
                becomes a page.
              </p>
              <p>
                <strong className="text-paper">With pictures:</strong> zip the
                folder Notes made, then drop the zip in the{" "}
                <strong className="text-paper">Import your content</strong>{" "}
                box at the top. If you import the .md file by itself, each picture
                turns into a box that says &ldquo;This image couldn&apos;t be
                found.&rdquo;
              </p>
            </Step>

            <Step n={3} heading="Check one note before you do fifty">
              <p>
                Import one typical note, look at the page in Notion, and only
                then do the rest. The next section shows what to look for.
              </p>
            </Step>
          </div>
        </Part>

        <Part heading="What comes through" id="results">
          <p>
            Apple and Notion don&apos;t say what happens to pictures, checklists
            or tables, so we made a test note with all of them and moved it
            across in December 2026.
          </p>
          <p>
            <strong className="text-paper">These arrived fine:</strong> bold and
            italic text, bulleted and numbered lists, the table, and the
            checklist, with the ticked item still ticked. The pictures came
            through too, as long as we imported the zip.
          </p>
          <p>
            <strong className="text-paper">These needed fixing by hand:</strong> a
            heading right below a line of text showed up as plain text with ## in
            front of it, and underlined text had ++ on each side. The zip also
            added an extra page named Attachments.
          </p>
        </Part>

        <Part heading="Where it stops" id="limits">
          <p>
            <strong className="text-paper">It&apos;s one note at a time.</strong>{" "}
            Ten notes take a few minutes. Four hundred take a weekend.
          </p>
          <p>
            <strong className="text-paper">Your folders don&apos;t come with it.</strong>{" "}
            You rebuild them yourself, by sorting the files into folders before
            you zip them, or by moving pages around in Notion afterwards.
          </p>
          <p>
            <strong className="text-paper">Notion has import limits.</strong>{" "}
            On the free plan each file can be up to 5 MB (50 MB on paid plans).
            That includes zips, so a few notes full of photos can go over it.
            Notion also allows about 120 imports every 12 hours.
          </p>
          <p>
            <strong className="text-paper">It&apos;s a copy, not a link.</strong>{" "}
            Once a note is in Notion, the two have nothing to do with each other.
            Edit the note on your iPhone tomorrow and the Notion page won&apos;t
            change.
          </p>
        </Part>

        <Part heading="When a copy is enough" id="copy-or-sync">
          <p>
            If you&apos;re leaving Apple Notes for Notion, or you want an archive
            of some old notes, this is the right tool. It&apos;s free, it&apos;s
            built in, and you&apos;re done once the last file is imported.
          </p>
          <p>
            If you&apos;ll keep writing in Apple Notes, because it&apos;s quicker
            on your phone or it&apos;s where your notes already live, a copy goes
            out of date the first time you edit something. That&apos;s the case
            Margin is for. It runs on your Mac, sends the folders you pick to
            Notion, and keeps updating the pages as you edit your notes.{" "}
            <A href="/how-to-sync-apple-notes-to-notion">The setup takes about five minutes</A>.
          </p>
          <Verdict works="partly">
            A good free way to move notes once. It won&apos;t keep anything in
            sync.
          </Verdict>
          <p>
            For every other way to get notes across, from copy and paste to
            Zapier and Shortcuts,{" "}
            <A href="/alternatives">see the full comparison</A>.
          </p>
        </Part>
      </Article>
    </>
  );
}
