import type { Metadata } from "next";
import { Article, Part, Step, A } from "@/components/Article";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const PATH = "/how-to-sync-apple-notes-to-notion";
const PUBLISHED = "2026-08-03";

const TITLE = "How to sync Apple Notes to Notion";
const DESCRIPTION =
  "Every way to get Apple Notes into Notion, what each one costs you, and a step-by-step setup for continuous sync that keeps your folders, formatting and images intact.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

/**
 * The task page: someone has decided they want this and wants to know how.
 *
 * It names the free routes first and honestly, because a guide that opens by
 * selling is a guide nobody trusts or links to - and because for a one-time
 * move of a handful of notes, the free routes genuinely are the right answer.
 */
export default function HowToPage() {
  return (
    <>
      <JsonLd
        schema={articleSchema({
          headline: TITLE,
          description: DESCRIPTION,
          path: PATH,
          published: PUBLISHED,
        })}
      />
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Margin", path: "/" },
          { name: "How to sync Apple Notes to Notion", path: PATH },
        ])}
      />

      <Article
        eyebrow="Guide"
        title={TITLE}
        standfirst="There are four ways to do this and they are not equivalent. Which one is right depends almost entirely on whether you are moving your notes once or keeping them current forever."
      >
        <Part heading="First, decide which job you actually have" id="which-job">
          <p>
            <strong className="text-paper">Moving a few notes, once.</strong>{" "}
            Copy and paste. Genuinely. For under about twenty notes it is faster
            than setting anything up, and Notion handles pasted rich text well.
            Nothing below will beat it on effort.
          </p>
          <p>
            <strong className="text-paper">Moving everything, once.</strong>{" "}
            Export your notes and import the files. You will lose your folder
            structure and your images will detach from the text, but it is free
            and it is finished in an afternoon.
          </p>
          <p>
            <strong className="text-paper">
              Keeping both current, indefinitely.
            </strong>{" "}
            This is the hard one, and it is the only case that needs software.
            Nothing built into macOS can watch your notes for changes, so
            something has to run on your Mac and do it.{" "}
            <A href="/apple-notes-api">
              The reason why comes down to Apple shipping no Notes API
            </A>
            , which also explains why Zapier and IFTTT can&apos;t help.
          </p>
          <p>
            The rest of this page is the third case.{" "}
            <A href="/alternatives">
              Each of the other methods is examined in detail here
            </A>
            , including where exactly it breaks.
          </p>
        </Part>

        <Part heading="Setting up continuous sync" id="setup">
          <p>
            This is the setup for Margin, the Mac app this site is about. It
            takes about five minutes, most of which is macOS asking you for
            permission. {site.requirements}.
          </p>
          <div className="mt-8 space-y-7">
            <Step n={1} heading="Install the app">
              <p>
                <A href="/download">Download the beta</A> and drag Margin to
                your Applications folder. Every release is notarized by Apple,
                so it opens without a Gatekeeper warning and updates itself in
                place from then on.
              </p>
            </Step>

            <Step n={2} heading="Let it read your notes">
              <p>
                On first launch macOS asks whether Margin may control Notes.
                This is the standard Automation prompt, worded by Apple, and it
                is the only permission the app needs to sync. The connection is
                read-only: Margin reads, and that is the entire extent of what
                it can do to your Apple Notes.
              </p>
              <p>
                Margin also offers Full Disk Access, which is optional. It does
                one thing: it lets the app notice a new or renamed folder
                straight away rather than at the next scan. Sync works without
                it.
              </p>
            </Step>

            <Step n={3} heading="Create your Margin account">
              <p>
                Sign in with Google, or with a link sent to your email address.
                This is what your licence and settings attach to. Your notes are
                not part of it. They never reach Margin&apos;s servers, which{" "}
                <A href="/privacy">the privacy page documents field by field</A>.
              </p>
            </Step>

            <Step n={4} heading="Connect Notion and hand over one page">
              <p>
                Margin opens Notion&apos;s own authorisation screen, so there is
                no API key to generate or paste. Notion will ask which pages the
                app may access: pick or create a single empty page. Margin
                builds your whole folder structure underneath it, and everything
                else in your workspace stays invisible to the app. It cannot
                read a page you didn&apos;t give it.
              </p>
              <p>
                The resulting connection is stored in your Mac&apos;s Keychain,
                and you can revoke it from Notion whenever you like.
              </p>
            </Step>

            <Step n={5} heading="Choose what gets mirrored">
              <p>
                Open Folders and tick what you want. Accounts stay separate
                (iCloud, On My Mac, and any Gmail or Exchange accounts), and
                Margin only ever exports the folders you checked. Everything
                else is left unread.
              </p>
            </Step>

            <Step n={6} heading="Set the cadence and let it run">
              <p>
                Auto-sync starts at {site.syncInterval}, and you can stretch the
                interval whenever you want the app to be quieter. From here on
                it lives in your menu bar: the first run creates the pages, and
                every run after that touches only the notes that actually
                changed.
              </p>
            </Step>
          </div>
        </Part>

        <Part heading="What arrives in Notion" id="what-arrives">
          <p>
            Notes are rebuilt as native Notion blocks rather than pasted as one
            lump of text, which means headings stay headings and checkboxes stay
            checkboxes: editable and searchable on the other side. Headings,
            bulleted and numbered lists, checkboxes, tables, code blocks,
            quotes, dividers, bold, italics, strikethrough, underline, inline
            code, links and images inside notes all carry across.
          </p>
          <p>
            PDFs and other file attachments do not sync yet.{" "}
            <A href="/limitations">
              The full list of what Margin doesn&apos;t do, with the reason for
              each
            </A>
            , is kept deliberately public.
          </p>
        </Part>

        <Part heading="Living with it afterwards" id="afterwards">
          <p>
            <strong className="text-paper">Editing in Notion.</strong> Apple
            Notes wins. Margin only rewrites a page when the note behind it has
            changed, so your Notion edits survive until you next edit that note.
            If you would rather nothing was ever rewritten, switch off Sync
            updates and Margin will create pages without touching them again.
          </p>
          <p>
            <strong className="text-paper">Deleting a note.</strong> Nothing
            happens in Notion by default. Turn deletion on and the page moves to
            a Deleted folder rather than being destroyed, so a mistake is always
            recoverable.
          </p>
          <p>
            <strong className="text-paper">Reinstalling.</strong> Margin keeps a
            small local table linking each note to the page it created, so
            setting the app up again mirrors onto the existing pages instead of
            duplicating your library.
          </p>
        </Part>
      </Article>
    </>
  );
}
