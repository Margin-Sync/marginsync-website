import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Article, Part, A, Verdict } from "@/components/Article";
import { JsonLd } from "@/components/JsonLd";
import { articles } from "@/lib/articles";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

const PATH = "/apple-notes-api";
const PUBLISHED = "2026-08-03";

const TITLE = "Is there an Apple Notes API?";
const DESCRIPTION =
  "No. Apple has no API for Notes, which is why Zapier and IFTTT have no Apple Notes trigger. Here's what does exist, and what each option can do.";

export const metadata: Metadata = {
  ...pageMeta({ title: TITLE, description: DESCRIPTION, path: PATH, shareTitle: TITLE }),
};

/**
 * The single most valuable page on this site, and the one least like a pitch.
 *
 * "Apple Notes API" is what people search when an automation has already
 * failed. Every existing result is either a forum thread or an article that
 * assumes the API exists. Answering the question properly - including the
 * routes that have nothing to do with Margin - is what earns the link.
 */
export default function AppleNotesApiPage() {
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
          { name: "Apple Notes API", path: PATH },
        ])}
      />

      <Article
        title={TITLE}
        art="api"
        readMinutes={3}
        updated="December 2026"
        standfirst="No. Apple doesn't offer a public API for Notes: no web endpoint, no webhooks, nothing a cloud service can use to read your notes. That one fact explains most of the trouble people run into when they try to automate them."
      >
        <Part heading="What Apple does offer" id="what-exists">
          <p>
            There&apos;s no developer API for Notes in the usual sense. Apple&apos;s
            SDK has nothing for reading someone&apos;s notes, iCloud doesn&apos;t
            serve them to other apps, and nothing can tell an outside service
            that a note changed. Calendar and Contacts have proper frameworks.
            Notes doesn&apos;t.
          </p>
          <p>
            What you do have are three ways in. All of them only work on a Mac,
            and each comes with a catch.
          </p>
        </Part>

        <Part heading="1. AppleScript" id="applescript">
          <p>
            The Notes app can be scripted. A script running on your Mac can ask
            Notes for its accounts, folders and note contents. macOS asks for
            your permission first, with the prompt you may have seen:{" "}
            <em>&ldquo;X wants access to control Notes.&rdquo;</em>
          </p>
          <p>
            This is the only supported way to read what&apos;s inside your notes,
            and it&apos;s what Margin uses. The catch: it only works on a Mac, only
            while the Mac is awake, and it&apos;s slow. Anything reading a big
            library has to ask only for what changed, not everything each time.
          </p>
          <Verdict works="partly">
            Reads your real notes, but only from an app running on a Mac. No
            server can use it.
          </Verdict>
        </Part>

        <Part heading="2. Shortcuts" id="shortcuts">
          <p>
            Shortcuts has Notes actions on Mac, iPhone and iPad. They&apos;re handy
            for one-off jobs: grab a note, add to a note, or save something from
            the share sheet.
          </p>
          <p>
            What Shortcuts can&apos;t do is watch. There&apos;s no &ldquo;when a note
            changes&rdquo; trigger, so a shortcut only runs when you run it. It
            also hands you plain text, not the headings, checklists and tables
            inside the note, so you&apos;d have to rebuild those yourself.
          </p>
          <Verdict works="partly">
            Good for quick captures and one-time moves. It can&apos;t notice
            changes, and you lose the formatting.
          </Verdict>
        </Part>

        <Part heading="3. Reading the database directly" id="database">
          <p>
            Notes keeps everything in a database file in a protected part of
            your Library folder. Some open-source tools read it directly, but
            it&apos;s not an API. It&apos;s Apple&apos;s internal format, the note
            contents are stored in a compressed format Apple doesn&apos;t
            document, and any macOS update can change it without warning.
          </p>
          <p>
            Getting to it also needs Full Disk Access, which gives an app your
            whole disk, not just your notes. That&apos;s a lot to hand over for
            something a real API would do.
          </p>
          <Verdict works="partly">
            Powerful but unsupported. It can break with any macOS update, and it
            needs the broadest permission macOS has.
          </Verdict>
        </Part>

        <Part heading="Why Zapier, Make and IFTTT can't do it" id="why-not-zapier">
          <p>
            These services connect apps over the internet. For an Apple Notes
            trigger, Zapier would need somewhere to ask for your notes and
            something to tell it when one changed. Neither exists: there&apos;s no
            Notes web API, and iCloud doesn&apos;t let other services listen for
            changes.
          </p>
          <p>
            So it&apos;s not that they haven&apos;t gotten around to it. They
            can&apos;t build it while Apple offers no API. If a tool says it syncs
            Apple Notes from the cloud, it&apos;s either syncing something else or
            quietly running something on a Mac.
          </p>
        </Part>

        <Part heading="What this means for you" id="what-it-means">
          <p>
            Every approach that works looks the same: something runs on your Mac,
            with your permission, and reads your notes there. The differences are
            whether it runs on its own or only when you start it, whether it
            keeps your formatting, and where your notes end up.
          </p>
          <p>
            Margin is a Mac app built that way. It uses the AppleScript route
            above, turns each note into Notion blocks, and keeps Notion up to
            date in the background. You can{" "}
            <A href="/alternatives">compare it with the other options</A> and{" "}
            <A href="/roadmap">see what it doesn&apos;t do yet</A>.
          </p>
          <p>
            Ready to set it up? The{" "}
            <A href="/how-to-sync-apple-notes-to-notion">setup guide</A> takes
            about five minutes.
          </p>
        </Part>
      </Article>
    </>
  );
}
