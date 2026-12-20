import type { Metadata } from "next";
import { PageShell, PageHero, Section, Head, CtaBand } from "@/components/Page";
import { IconCheck, IconMac, IconArrowRight, IconSync, IconShield } from "@/components/Icons";
import { site } from "@/lib/site";
import { reveal } from "@/lib/reveal";

export const metadata: Metadata = {
  title: "Roadmap",
  description:
    "What Margin does today, what's being built, what's next, and the two things it won't do on purpose.",
};

/**
 * Replaces the old "limitations" page. Same facts, told as where the product
 * is going. Keep every line true to the shipping app: "Shipped" means in the
 * current release, and nothing moves to it until it is.
 */
const columns = [
  {
    name: "Shipped",
    tone: "bg-tile-green text-accent",
    dot: "bg-green",
    items: [
      { t: "Notes as Notion blocks", d: "15 kinds of formatting, including checklists, tables and code." },
      { t: "Images in notes", d: "Each image is uploaded once and reused." },
      { t: "Folders", d: "Each folder becomes a Notion page that holds its notes." },
      { t: "Background sync on a schedule", d: "Every 15 minutes up to daily, or by hand." },
      { t: "Activity and Issues", d: "A list of every change, and anything that needs your attention." },
      { t: "Duplicate protection", d: "Stops and asks if a new Mac would create a second copy of your notes." },
    ],
  },
  {
    name: "Building now",
    tone: "bg-tile-blue text-blue dark:text-[#8fb0ff]",
    dot: "bg-blue",
    items: [
      {
        t: "PDFs and file attachments",
        d: "Also audio, sketches and scanned documents. Apple stores these separately from the note, so they need extra work.",
      },
    ],
  },
  {
    name: "Up next",
    tone: "bg-tile-violet text-violet dark:text-[#b4a0ff]",
    dot: "bg-violet",
    items: [
      {
        t: "Intel Macs",
        d: "Margin only runs on Apple silicon today. Email us if you'd like to test an Intel build.",
      },
    ],
  },
];

export default function RoadmapPage() {
  return (
    <PageShell>
      <PageHero
        title="Roadmap."
        body="What's done, what we're working on, and what's next. We update it when things ship."
      />

      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-3">
          {columns.map((c, i) => (
            <div key={c.name} {...reveal(i)} className="card flex flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className={`pill ${c.tone} text-[13px]`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
                  {c.name}
                </span>
                <span className="text-[13px] tabular-nums text-faint">{c.items.length}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {c.items.map((it) => (
                  <li key={it.t} className="rounded-2xl border border-line bg-surface/60 p-4">
                    <p className="flex items-start gap-2.5 text-[15px] font-semibold text-paper">
                      {c.name === "Shipped" && (
                        <span className="tile mt-0.5 h-5 w-5 rounded-md bg-tile-green text-accent">
                          <IconCheck size={12} />
                        </span>
                      )}
                      {it.t}
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{it.d}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Section className="section-band">
        <Head
          title="What Margin won't do."
          body="We decided against these to keep your notes safe."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <div {...reveal(0)} className="card lift p-7 sm:p-8">
            <span className="tile h-10 w-10 bg-tile-green text-accent">
              <IconShield size={19} />
            </span>
            <p className="mt-5 text-[1.3rem] font-semibold text-paper">One direction only</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
              Margin copies Apple Notes into Notion and never writes back. With
              two-way sync, a conflict between edits can overwrite a note, and we
              don&apos;t want that risk.
            </p>
          </div>
          <div {...reveal(1)} className="card lift p-7 sm:p-8">
            <span className="tile h-10 w-10 bg-tile-blue text-blue dark:text-[#8fb0ff]">
              <IconMac size={19} />
            </span>
            <p className="mt-5 text-[1.3rem] font-semibold text-paper">Sync while your Mac is asleep</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
              Your notes are read on your Mac, not on a server, so Margin only syncs
              while your Mac is awake. When it wakes, it catches up. Notes written on
              your iPhone sync once they reach your Mac.
            </p>
          </div>
        </div>
      </Section>

      <Section className="section-band">
        <div {...reveal()} className="card flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
          <span className="tile h-12 w-12 bg-tile-grey text-paper">
            <IconSync size={22} />
          </span>
          <div className="flex-1">
            <p className="text-[1.4rem] font-semibold text-paper">Missing something?</p>
            <p className="mt-1.5 text-[15px] text-muted">
              Tell us what you need. Requests from users decide what we build next.
            </p>
          </div>
          <a href={`mailto:${site.email}?subject=Margin%20feature%20request`} className="btn-primary px-6 py-3 text-[15px]">
            Suggest a feature <IconArrowRight size={15} />
          </a>
        </div>
      </Section>

      <CtaBand />
    </PageShell>
  );
}
