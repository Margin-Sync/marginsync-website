import type { Metadata } from "next";
import { Article, Part, A, Verdict } from "@/components/Article";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

const PATH = "/apple-notes-api";
const PUBLISHED = "2026-08-03";

const TITLE = "Is there an Apple Notes API?";
const DESCRIPTION =
  "No, Apple publishes no Apple Notes API, which is why Zapier and IFTTT have no Apple Notes trigger. Here is what Apple ships instead, what each route can actually do, and what it means for automating your notes.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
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
        })}
      />
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Margin", path: "/" },
          { name: "Apple Notes API", path: PATH },
        ])}
      />

      <Article
        eyebrow="The technical answer"
        title={TITLE}
        standfirst="Short answer: no. There is no public API for Apple Notes, no REST endpoint, no webhook, and no way for a cloud service to read your notes. That single fact explains almost every frustration people have automating them, so it is worth understanding exactly what Apple does and doesn't ship."
      >
        <Part heading="What Apple actually provides" id="what-exists">
          <p>
            Apple Notes has no developer API in the sense the word is normally
            used. There is no documented framework in the SDK for reading a
            user&apos;s notes, no public iCloud endpoint that serves them, and
            nothing that can notify an external service when a note changes.
            Notes is one of the few first-party Apple apps with no equivalent of
            EventKit or Contacts&apos; address book access.
          </p>
          <p>
            What exists instead are three routes, all of them local to a Mac,
            and each with a hard limit that matters.
          </p>
        </Part>

        <Part heading="1. AppleScript and the Automation permission" id="applescript">
          <p>
            The Notes app ships a scripting dictionary. A script running on your
            Mac can ask Notes for its accounts, its folders, and the body of a
            note, and macOS gates that behind the Automation permission prompt
            you have probably seen: <em>&ldquo;X wants access to control
            Notes.&rdquo;</em>
          </p>
          <p>
            This is the only supported, documented way to read note content, and
            it is what Margin uses. Its limits are real: it only works on macOS,
            it only works while the Mac is awake, and it is not fast, so
            anything reading a large library has to be careful to ask for what
            changed rather than for everything.
          </p>
          <Verdict works="partly">
            Reads real note content, but only from a program running on a Mac.
            No server anywhere can use it.
          </Verdict>
        </Part>

        <Part heading="2. Shortcuts actions" id="shortcuts">
          <p>
            Shortcuts ships Notes actions on both macOS and iOS, and they are
            genuinely useful for one-shot jobs: grab a note, append to a note,
            create one from a share sheet.
          </p>
          <p>
            What Shortcuts cannot do is watch. There is no &ldquo;when a note
            changes&rdquo; trigger on either platform, so a shortcut runs when
            something runs it. It also has no concept of the structure inside a
            note: you get text, not headings and checklists and tables that
            could be rebuilt as blocks somewhere else. Everything past the plain
            text is yours to reconstruct.
          </p>
          <Verdict works="partly">
            Fine for capture and one-off moves. Cannot notice a change, and
            flattens formatting on the way out.
          </Verdict>
        </Part>

        <Part heading="3. The local database" id="database">
          <p>
            Apple Notes stores its data in a SQLite database inside a protected
            group container in your Library folder. It is readable in principle,
            and several open-source tools take this route, but it is not an API:
            it is an internal file format with no compatibility promise. The
            note bodies inside it are not plain text but a compressed,
            undocumented blob, and the schema is free to change in any macOS
            release without warning or migration path.
          </p>
          <p>
            macOS also puts it behind Full Disk Access, which is a far broader
            permission than reading notes: granting it hands an app your entire
            disk. That is a lot of trust to ask for a feature that a documented
            API would cover.
          </p>
          <Verdict works="partly">
            Powerful and completely unsupported. Can break on any macOS update,
            and requires the broadest permission macOS has.
          </Verdict>
        </Part>

        <Part heading="Why Zapier, Make and IFTTT have no Apple Notes trigger" id="why-not-zapier">
          <p>
            This is the question behind the question, and the answer follows
            directly from the above. Cloud automation platforms connect services
            to each other over the internet. To build an Apple Notes trigger,
            Zapier would need somewhere to send an authenticated request and
            something to tell it a note had changed. Neither exists. There is no
            Notes web API to call, and iCloud exposes nothing for third parties
            to subscribe to.
          </p>
          <p>
            So the absence isn&apos;t an oversight or a gap in their roadmap.
            None of them can build this integration, and no amount of waiting
            will change that while Apple ships no API. Any tool claiming to sync
            Apple Notes from the cloud is either syncing something else, or
            asking you to run something on a Mac and not saying so.
          </p>
        </Part>

        <Part heading="What this means in practice" id="what-it-means">
          <p>
            Every working approach to getting Apple Notes out has the same shape:
            something has to run on a Mac, with your permission, reading notes
            locally. That is the whole design space. The only real questions are
            whether it runs continuously or only when you launch it, whether it
            understands the structure inside a note or just the text, and where
            your notes go afterwards.
          </p>
          <p>
            Margin is one answer to that: a small Mac app that uses the
            Automation permission above, rebuilds each note as native Notion
            blocks, and keeps the mirror current in the background.{" "}
            <A href="/alternatives">
              The other approaches, and where each one stops working
            </A>
            , are worth reading first, along with{" "}
            <A href="/limitations">what Margin doesn&apos;t do yet</A>.
          </p>
          <p>
            If you already know you want the sync, the{" "}
            <A href="/how-to-sync-apple-notes-to-notion">step-by-step guide</A>{" "}
            takes about five minutes.
          </p>
        </Part>
      </Article>
    </>
  );
}
