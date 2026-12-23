import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Article, Part, Step, A } from "@/components/Article";
import { JsonLd } from "@/components/JsonLd";
import { articles } from "@/lib/articles";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const PATH = "/how-to-sync-apple-notes-to-notion";
const PUBLISHED = "2026-08-03";

const TITLE = "How to sync Apple Notes to Notion";
const DESCRIPTION =
  "The ways to get Apple Notes into Notion, which one fits what you're doing, and how to set up a sync that keeps your folders, formatting and images.";

export const metadata: Metadata = {
  ...pageMeta({ title: TITLE, description: DESCRIPTION, path: PATH, shareTitle: TITLE }),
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
          modified: articles.find((a) => a.href === PATH)!.updated,
        })}
      />
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Margin", path: "/" },
          { name: "How to sync Apple Notes to Notion", path: PATH },
        ])}
      />

      <Article
        title={TITLE}
        art="sync"
        readMinutes={3}
        updated="December 2026"
        standfirst="There are a few ways to do this, and the right one depends on a simple question: are you moving your notes once, or do you want Notion to stay up to date?"
      >
        <Part heading="Start with what you're trying to do" id="which-job">
          <p>
            <strong className="text-paper">Moving a handful of notes.</strong>{" "}
            Just copy and paste. If it&apos;s twenty notes or fewer, that&apos;s quicker
            than setting anything up, and Notion keeps most of the formatting.
          </p>
          <p>
            <strong className="text-paper">Moving everything, one time.</strong>{" "}
            Export your notes and import the files into Notion. On macOS Tahoe,
            Notes can export Markdown, which Notion imports as editable pages.
            It&apos;s free, but it goes one note at a time and your folders
            don&apos;t come with it.{" "}
            <A href="/export-apple-notes-to-notion">Here&apos;s how</A>.
          </p>
          <p>
            <strong className="text-paper">Keeping Notion up to date.</strong>{" "}
            This is the hard one, and the only case where you need an app.
            Nothing built into macOS watches your notes for changes, so something
            has to run on your Mac and do it. Zapier and IFTTT can&apos;t help
            either,{" "}
            <A href="/apple-notes-api">because Apple doesn&apos;t offer an API for Notes</A>.
          </p>
          <p>
            The rest of this guide covers that last case. If you want the details
            on the other options,{" "}
            <A href="/alternatives">there&apos;s a full comparison here</A>.
          </p>
        </Part>

        <Part heading="Setting up the sync" id="setup">
          <p>
            These steps are for Margin, the Mac app this site is about. It takes
            about five minutes, and most of that is macOS asking for permission.
            You&apos;ll need {site.requirements}.
          </p>
          <div className="mt-8 space-y-7">
            <Step n={1} heading="Install the app">
              <p>
                <A href="/download">Download Margin</A>{" "}
                and drag it into your
                Applications folder. It&apos;s notarized by Apple, so it opens
                without a warning, and it updates itself after that.
              </p>
            </Step>

            <Step n={2} heading="Let it read your notes">
              <p>
                The first time it opens, macOS asks whether Margin can control
                Notes. That&apos;s the standard prompt for one app talking to
                another, and Apple writes the wording. It&apos;s the only
                permission Margin needs. Margin can read your notes, but it
                can&apos;t change or delete them.
              </p>
              <p>
                Margin will also offer Full Disk Access. You can skip it. All it
                does is let Margin spot a new or renamed folder right away instead
                of on the next check.
              </p>
            </Step>

            <Step n={3} heading="Create your Margin account">
              <p>
                Sign in with Google or with a link sent to your email. Your
                account holds your settings, not your notes. Notes never go to
                our servers, and{" "}
                <A href="/security">the security page lists exactly what does</A>.
              </p>
            </Step>

            <Step n={4} heading="Connect Notion and pick one page">
              <p>
                Margin opens Notion&apos;s own sign-in screen, so there&apos;s no
                API key to copy. Notion will ask which pages Margin can use. Pick
                or create one empty page. Margin puts all your folders and notes
                under it and can&apos;t see anything else in your workspace.
              </p>
              <p>
                The connection is stored in your Mac&apos;s Keychain, and you can
                revoke it from Notion whenever you want.
              </p>
            </Step>

            <Step n={5} heading="Pick your folders">
              <p>
                Open Folders and tick the ones you want in Notion. Each account
                (iCloud, On My Mac, Google and so on) is listed on its own. Margin
                only reads the folders you tick.
              </p>
            </Step>

            <Step n={6} heading="Choose how often it syncs">
              <p>
                It syncs {site.syncInterval}. The first sync creates your pages.
                After that, only notes you&apos;ve changed get updated.
              </p>
            </Step>
          </div>
        </Part>

        <Part heading="What shows up in Notion" id="what-arrives">
          <p>
            Your notes come through as normal Notion blocks, not one big pasted
            chunk. Headings, bulleted and numbered lists, checklists, tables,
            code blocks, quotes, dividers, bold, italic, strikethrough,
            underline, inline code, links and images all carry over, and you
            can keep editing them in Notion.
          </p>
          <p>
            PDFs and other attachments don&apos;t sync yet.{" "}
            <A href="/roadmap">The roadmap shows what&apos;s coming</A>.
          </p>
        </Part>

        <Part heading="After it's set up" id="afterwards">
          <p>
            <strong className="text-paper">If you edit a page in Notion.</strong>{" "}
            Apple Notes wins. Margin only updates a page when you change the note
            it came from, so your Notion edits stay until then. If you&apos;d
            rather keep them for good, turn off Sync updates and Margin will only
            create new pages.
          </p>
          <p>
            <strong className="text-paper">If you delete a note.</strong> By
            default nothing happens in Notion. If you turn on Remove deleted
            notes, the page is archived in Notion, so you can still get it back.
          </p>
          <p>
            <strong className="text-paper">If you reinstall.</strong> Our server
            keeps a small table linking each note to its Notion page (just IDs,
            no content). So when you set Margin up again, it finds your existing
            pages instead of making copies.
          </p>
        </Part>
      </Article>
    </>
  );
}
