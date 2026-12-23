import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Article, Part, A, Verdict } from "@/components/Article";
import { JsonLd } from "@/components/JsonLd";
import { articles } from "@/lib/articles";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

const PATH = "/alternatives";
const PUBLISHED = "2026-08-03";

const TITLE = "Every way to get Apple Notes into Notion, compared";
const DESCRIPTION =
  "Copy and paste, Zapier, Shortcuts, Markdown export, the Web Clipper and open-source scripts: what each one does with your Apple Notes, and where it stops working.";

export const metadata: Metadata = {
  ...pageMeta({ title: TITLE, description: DESCRIPTION, path: PATH, shareTitle: TITLE }),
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
          modified: articles.find((a) => a.href === PATH)!.updated,
        })}
      />
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Margin", path: "/" },
          { name: "Alternatives", path: PATH },
        ])}
      />

      <Article
        title={TITLE}
        art="compare"
        readMinutes={3}
        updated="December 2026"
        standfirst="Here are six ways people try to get Apple Notes into Notion, judged on one thing: will it still be working in six months without you thinking about it? Two of them are the right choice for some people, and we'll say which."
      >
        <Part heading="Copy and paste" id="copy-paste">
          <p>
            Don&apos;t underestimate it. Notion handles text pasted from Apple
            Notes pretty well, so headings and lists usually come through, and
            there&apos;s nothing to install or sign in to.
          </p>
          <p>
            The problems are volume and time. Twenty notes takes an afternoon.
            Four hundred isn&apos;t realistic. And the copy never changes, so as
            soon as you edit the original, the Notion version is out of date and
            nothing tells you.
          </p>
          <Verdict works="yes">
            The right choice if you&apos;re moving a handful of notes once. If
            that&apos;s you, you can stop reading here.
          </Verdict>
        </Part>

        <Part heading="Zapier, Make and IFTTT" id="zapier">
          <p>
            Most people try these first, and they&apos;re the most confusing,
            because none of them explain why Apple Notes is missing. It&apos;s
            just not on the list of triggers.
          </p>
          <p>
            That&apos;s not them being lazy. A service like Zapier needs an API it
            can call and a way to hear about changes, and Apple offers neither
            for Notes.{" "}
            <A href="/apple-notes-api">Here&apos;s the longer explanation</A>. It
            also rules out any future tool that works the same way.
          </p>
          <Verdict works="no">
            Not something they&apos;ll add later. It can&apos;t be built while
            Apple has no Notes API.
          </Verdict>
        </Part>

        <Part heading="Apple Shortcuts" id="shortcuts">
          <p>
            Shortcuts can get at your notes, and it&apos;s free. For capture, like
            sending a note to Notion right after you write it, it works fine.
          </p>
          <p>
            For keeping things in sync, it falls short in two ways. It can&apos;t
            watch for changes, so it only runs when you run it. And it gives you
            plain text, so headings, checklists and tables come out flat, and
            images have to be moved by hand.
          </p>
          <Verdict works="partly">
            Good for capture, not for sync. It won&apos;t notice a note you
            edited yesterday.
          </Verdict>
        </Part>

        <Part heading="Export, then import" id="export">
          <p>
            Since macOS Tahoe, Apple Notes can export a note as Markdown (File →
            Export as → Markdown), and Notion imports Markdown. That&apos;s the
            best free way to move notes once, and the pages you get are
            editable.{" "}
            <A href="/export-apple-notes-to-notion">Here&apos;s how to do it step by step</A>.
            On older versions of macOS, Notes can only export PDFs.
          </p>
          <p>
            What you lose: Notes exports one note at a time, your folders
            don&apos;t come with it, and it&apos;s a one-time snapshot. Like copy
            and paste, it&apos;s out of date the moment you edit anything.
          </p>
          <Verdict works="partly">
            The best free option for moving notes once, on macOS Tahoe. It
            won&apos;t keep anything in sync.
          </Verdict>
        </Part>

        <Part heading="The Notion Web Clipper" id="web-clipper">
          <p>
            It comes up in every forum thread, so to be clear: the Web Clipper
            saves web pages. Apple Notes isn&apos;t a web page, so there&apos;s
            nothing for it to clip.
          </p>
          <Verdict works="no">Not the right tool for this.</Verdict>
        </Part>

        <Part heading="Open-source scripts" id="scripts">
          <p>
            There are a few, and if you&apos;re comfortable with the terminal they
            can do the job. One well-known example is{" "}
            <A href="https://github.com/jheddings/notes2notion" external>
              notes2notion
            </A>
            . They&apos;re free, you can read the code, and you control exactly
            what runs.
          </p>
          <p>
            The usual trade-offs apply. You set up your own Notion integration
            token, you run the script yourself each time, and when a macOS update
            breaks something, fixing it is on you. Scripts that read Notes&apos;
            database file directly also need Full Disk Access.
          </p>
          <Verdict works="partly">
            A real option for developers who want a one-time import and
            don&apos;t mind maintaining it. It won&apos;t keep running on its own.
          </Verdict>
        </Part>

        <Part heading="Margin" id="margin">
          <p>
            That leaves the one thing none of the above do: keeping Notion up to
            date without you thinking about it. Margin is a Mac app that watches
            the folders you pick, figures out what changed, turns each note into
            Notion blocks with its images, and runs on a schedule in the
            background.
          </p>
          <p>
            It only goes one way, Apple Notes to Notion, and it can&apos;t change
            your notes. Your notes go straight from your Mac to your Notion, not
            through our servers.
          </p>
          <p>
            It isn&apos;t for everyone. If you&apos;re moving twenty notes once,
            copy and paste is better, and free. You can{" "}
            <A href="/roadmap">see what Margin doesn&apos;t do yet</A>, and the{" "}
            <A href="/how-to-sync-apple-notes-to-notion">setup guide</A> shows
            every step before you download anything.
          </p>
          <Verdict works="yes">
            Keeps Notion up to date on its own, with your formatting. Free during
            the beta.
          </Verdict>
        </Part>
      </Article>
    </>
  );
}
