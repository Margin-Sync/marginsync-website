import type { Metadata } from "next";
import { PageShell, PageHero, Section, Head, DownloadButton, CtaBand, TextLink } from "@/components/Page";
import { Shot } from "@/components/Shot";
import { Formats } from "@/components/Formats";
import { IconCheck } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Choose folders, set a schedule, and Margin keeps Notion in step with Apple Notes: real Notion blocks, images included, with a record of every change.",
};

/**
 * Everything the app does, one screen at a time. Bullet points describe the
 * shipping build; check them against the app before changing any.
 */
const features = [
  {
    shot: "folders",
    title: "Choose exactly what goes to Notion.",
    body: "Pick whole accounts or single folders. Margin only ever reads the ones you tick.",
    points: [
      "iCloud, On My Mac and other accounts stay separate",
      "Every note shows whether it's in Notion yet",
      "Unticked folders are never read",
    ],
  },
  {
    shot: "activity",
    title: "See every change it makes.",
    body: "Each page Margin creates, updates or removes in Notion is logged with the time it happened.",
    points: [
      "New pages, updates and removals, newest first",
      "An Issues page for anything that needs you",
      "Nothing happens without a record",
    ],
  },
  {
    shot: "schedule",
    title: "Runs on its own.",
    body: "Set it once. Margin syncs in the background, as often or as rarely as you like.",
    points: [
      "Every 15 minutes, up to once a day",
      "Pause any time, or sync now by hand",
      "Picks up where it left off after sleep",
    ],
  },
  {
    shot: "notion",
    title: "You decide how Notion is kept.",
    body: "Two switches cover what happens on the Notion side, and you can disconnect whenever you like.",
    points: [
      "Edits in Apple Notes update their page",
      "Deleted notes are archived only if you say so",
      "Disconnect any time. Your pages stay",
    ],
  },
];

const safety = [
  {
    t: "Never writes to Apple Notes",
    d: "The connection is read-only. No bug in a sync can touch a note you wrote.",
  },
  {
    t: "Leaves unchanged notes alone",
    d: "If a note hasn't changed, its page isn't touched, so anything you added in Notion stays put.",
  },
  {
    t: "Stops itself if a run looks wrong",
    d: "Move to a new Mac and your library can look brand new. Margin pauses and asks rather than duplicating it.",
  },
];

export default function FeaturesPage() {
  return (
    <PageShell>
      <PageHero
        title={
          <>
            Built for the notes
            <br className="hidden sm:block" /> you already have.
          </>
        }
        body="Pick your folders, set a schedule, and Margin keeps Notion in step with Apple Notes. Here's everything it does."
      >
        <DownloadButton large />
      </PageHero>

      {features.map((f, i) => (
        <section key={f.shot} className={`px-6 py-20 sm:py-24 ${i > 0 ? "section-band" : ""}`}>
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <h2 className="display-sm text-[2rem] text-paper sm:text-[2.8rem]">{f.title}</h2>
                <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-muted">{f.body}</p>
              </div>
              <ul className="space-y-3">
                {f.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-[15px] text-paper">
                    <span className="tile h-6 w-6 rounded-lg bg-tile-green text-accent">
                      <IconCheck size={14} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-12">
              <Shot name={f.shot} alt={f.title} />
            </div>
          </div>
        </section>
      ))}

      <Section id="formats" className="section-band">
        <Head
          title="Everything you wrote, the way you wrote it."
          body="15 kinds of formatting come across as real Notion blocks you can keep editing."
        />
        <div className="mt-12">
          <Formats showNotYet={false} />
        </div>
        <p className="mt-8 text-[14px] text-muted">
          PDFs and other attachments are next. <TextLink href="/roadmap">See the roadmap</TextLink>
        </p>
      </Section>

      <Section className="section-band">
        <Head
          title="Careful with your notes, by design."
          body="A sync tool touches the things you can't afford to lose. These rules are built into how Margin works."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {safety.map((s) => (
            <div key={s.t} className="card p-7">
              <p className="text-[17px] font-semibold text-paper">{s.t}</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{s.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-[14px] text-muted">
          What leaves your Mac, and what never does. <TextLink href="/security">Privacy and security</TextLink>
        </p>
      </Section>

      <CtaBand />
    </PageShell>
  );
}
