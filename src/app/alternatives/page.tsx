import type { Metadata } from "next";
import { Article, Part, A, Verdict } from "@/components/Article";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

const PATH = "/alternatives";
const PUBLISHED = "2026-08-03";

const TITLE = "Every way to get Apple Notes into Notion, compared";
const DESCRIPTION =
  "Zapier, Apple Shortcuts, exporting to a folder, the Notion Web Clipper, open-source scripts and copy-paste: what each one actually does with your Apple Notes, and the point at which it stops working.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

/**
 * The method-by-method page, for the searches that name a tool rather than the
 * task: "apple notes zapier", "apple notes shortcuts notion", "export apple
 * notes to notion".
 *
 * It has to be honest to be worth anything. Two of these methods are the right
 * answer for some people, and saying so is what makes the verdict on the other
 * four credible.
 */
export default function AlternativesPage() {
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
          { name: "Alternatives", path: PATH },
        ])}
      />

      <Article
        eyebrow="Compared"
        title={TITLE}
        standfirst="Six approaches, assessed on one question: does it still work in six months, without you thinking about it? Two of them are genuinely the right choice for some people, and this page says which."
      >
        <Part heading="Copy and paste" id="copy-paste">
          <p>
            Underrated. Notion accepts rich text from Apple Notes reasonably
            well, so headings and lists usually survive the journey, and there
            is nothing to install, authorise or trust.
          </p>
          <p>
            It fails on scale and on time. Twenty notes is an afternoon; four
            hundred is not a plan. And the copy is frozen at the moment you made
            it, so the first time you edit the original, the Notion version is
            quietly wrong, and stays wrong, invisibly, forever.
          </p>
          <Verdict works="yes">
            The correct answer for a one-time move of a handful of notes. Stop
            reading if that is your situation.
          </Verdict>
        </Part>

        <Part heading="Zapier, Make and IFTTT" id="zapier">
          <p>
            The first thing most people try, and the one that produces the most
            confusion, because the platforms give no reason for the absence.
            None of them list Apple Notes as a trigger.
          </p>
          <p>
            They are not being lazy or deprioritising it. A cloud automation
            platform needs an API to call and an event to subscribe to, and
            Apple publishes neither for Notes. There is no endpoint that serves
            your notes and nothing that announces a note has changed.{" "}
            <A href="/apple-notes-api">
              The technical detail is worth reading once
            </A>
            , because it also rules out every future tool of this shape.
          </p>
          <Verdict works="no">
            Not a gap in their catalogue. Structurally impossible while Apple
            ships no Notes API, so waiting for it is waiting for nothing.
          </Verdict>
        </Part>

        <Part heading="Apple Shortcuts" id="shortcuts">
          <p>
            Shortcuts can reach your notes, and for capture (firing a note into
            Notion the moment you write it) it is a reasonable tool that costs
            nothing.
          </p>
          <p>
            For sync it comes apart on two points. It cannot watch: there is no
            &ldquo;when a note changes&rdquo; trigger, so a shortcut runs when
            you run it, and a mirror that only updates when you remember to
            update it is not a mirror. And it hands you the text without the
            structure, so headings, checklists and tables arrive as flat lines,
            and images are yours to move by hand.
          </p>
          <Verdict works="partly">
            Good for capture, wrong for sync. Nothing you build on it will
            notice a note you edited yesterday.
          </Verdict>
        </Part>

        <Part heading="Export to a folder, then import" id="export">
          <p>
            Apple Notes exports to PDF, and various tools will produce HTML.
            Notion imports HTML and Markdown. So this works, in the narrow sense
            that files come out and pages go in, and for a full archive in one
            sitting it is a legitimate route.
          </p>
          <p>
            The cost is structural: folder hierarchies flatten, formatting
            degrades on the way through the file format, and images detach from
            the notes that contained them. And like copy and paste it is a
            snapshot, dead on arrival, out of date the moment you edit anything.
          </p>
          <Verdict works="partly">
            Acceptable for a one-time archive if you can live without your
            folder structure. Never a sync.
          </Verdict>
        </Part>

        <Part heading="The Notion Web Clipper" id="web-clipper">
          <p>
            It comes up in every thread on this subject, so it is worth being
            clear: the Web Clipper saves web pages. Apple Notes is not a web
            page, and there is no URL to point it at.
          </p>
          <Verdict works="no">Wrong tool for this job entirely.</Verdict>
        </Part>

        <Part heading="Open-source scripts" id="scripts">
          <p>
            Several exist, and if you are comfortable in a terminal they can do
            real work. The best known is{" "}
            <A href="https://github.com/jheddings/notes2notion" external>
              notes2notion
            </A>
            , which imports Apple Notes into Notion via Python. They are free,
            inspectable, and you keep full control of what runs.
          </p>
          <p>
            The trade-offs are the usual ones. You supply your own Notion
            integration token, you run it yourself whenever you want it to
            happen, and you own it when a macOS update changes something
            underneath. Most take the local-database route, which means Full
            Disk Access and no compatibility promise from Apple.
          </p>
          <Verdict works="partly">
            A real option for developers who want a one-time import and
            don&apos;t mind maintaining it. Still not continuous.
          </Verdict>
        </Part>

        <Part heading="Margin" id="margin">
          <p>
            Which leaves the case none of the above covers: keeping the two in
            step, indefinitely, without thinking about it. Margin is a Mac app
            that watches the folders you choose, works out what actually
            changed, rebuilds each note as native Notion blocks, carries the
            images across, and runs on a schedule from the menu bar.
          </p>
          <p>
            It is one way, Apple Notes to Notion, and read-only at the source:
            nothing it does can alter a note you wrote. Your notes go from your
            Mac to your Notion without passing through anyone&apos;s server in
            between.
          </p>
          <p>
            It is not the answer to every version of this question. If you are
            moving twenty notes once, the first method on this page is better
            and free.{" "}
            <A href="/limitations">
              What Margin doesn&apos;t do yet is listed in public
            </A>
            , and the{" "}
            <A href="/how-to-sync-apple-notes-to-notion">setup guide</A> shows
            exactly what installing it involves before you download anything.
          </p>
          <Verdict works="yes">
            Continuous, structure-preserving, and unattended. Free for the whole
            beta.
          </Verdict>
        </Part>
      </Article>
    </>
  );
}
