import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { PageShell, PageHero, Section, Head, DownloadButton, CtaBand, TextLink } from "@/components/Page";
import { Shot } from "@/components/Shot";
import { Formats } from "@/components/Formats";
import { IconCheck } from "@/components/Icons";
import { reveal } from "@/lib/reveal";

export const metadata: Metadata = {
  ...pageMeta({ title: "Features: Apple Notes to Notion sync", shareTitle: "Features | Margin", description: "Pick folders, set a schedule, and see every change. Notes arrive in Notion as normal blocks, images included.", path: "/features" }),
};

/**
 * Everything the app does, one screen at a time. Bullet points describe the
 * shipping build; check them against the app before changing any.
 */
const features = [
  {
    shot: "folders",
    title: "Pick the folders to sync.",
    body: "Choose whole accounts or single folders. Margin only reads the ones you tick.",
    points: [
      "iCloud, On My Mac and other accounts stay separate",
      "Each note shows whether it's in Notion yet",
      "Unticked folders are never read",
    ],
  },
  {
    shot: "activity",
    title: "See what changed.",
    body: "Every page Margin creates, updates or removes in Notion is listed with the time.",
    points: [
      "New pages, updates and removals, newest first",
      "An Issues page for anything that needs you",
      "Grouped by day",
    ],
  },
  {
    shot: "schedule",
    title: "Set how often it runs.",
    body: "Margin syncs in the background on the schedule you pick.",
    points: [
      "Every 15 minutes, up to once a day",
      "Pause any time, or sync now by hand",
      "Picks up where it left off after sleep",
    ],
  },
  {
    shot: "notion",
    title: "Choose what happens in Notion.",
    body: "Two switches control the Notion side. You can disconnect at any time.",
    points: [
      "Edits in Apple Notes update their page",
      "Deleted notes are archived only if you say so",
      "If you disconnect, your pages stay in Notion",
    ],
  },
];

const safety = [
  {
    t: "Never writes to Apple Notes",
    d: "The connection is read-only, so Margin can't edit or delete your notes.",
  },
  {
    t: "Leaves unchanged notes alone",
    d: "If a note hasn't changed, Margin doesn't touch its page, so anything you added in Notion stays."
  },
  {
    t: "Asks before a big change",
    d: "On a new Mac, your notes can look brand new to Margin. It stops and asks instead of creating duplicates.",
  },
];

export default function FeaturesPage() {
  return (
    <PageShell>
      <PageHero
        title={
          <>
            Everything
            <br className="hidden sm:block" /> Margin does.
          </>
        }
        body="Pick folders, set a schedule, and check what changed. Here's each part of the app."
      >
        <DownloadButton large />
      </PageHero>

      {features.map((f, i) => (
        <section key={f.shot} className={`px-6 py-20 sm:py-24 ${i > 0 ? "section-band" : ""}`}>
          <div className="mx-auto max-w-6xl">
            <div {...reveal()} className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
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
            <div {...reveal(1, "zoom")} className="mt-12">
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
          PDFs and other attachments are in progress. <TextLink href="/roadmap">See the roadmap</TextLink>
        </p>
      </Section>

      <Section className="section-band">
        <Head
          title="How Margin keeps your notes safe."
          body="Three rules that are built into every sync."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {safety.map((s, i) => (
            <div key={s.t} {...reveal(i)} className="card lift p-7">
              <p className="text-[17px] font-semibold text-paper">{s.t}</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{s.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-[14px] text-muted">
          More on what leaves your Mac: <TextLink href="/security">Privacy and security</TextLink>
        </p>
      </Section>

      <CtaBand />
    </PageShell>
  );
}
