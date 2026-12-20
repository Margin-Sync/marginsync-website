import type { Metadata } from "next";
import { PageShell, PageHero, Section, Head, CtaBand } from "@/components/Page";
import { IconCheck, IconMac, IconArrowRight, IconSync, IconShield } from "@/components/Icons";
import { site } from "@/lib/site";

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
      { t: "Notes as real Notion blocks", d: "Headings, checklists, tables, code, quotes and 15 formats in all." },
      { t: "Images inside notes", d: "Uploaded once and reused, never duplicated." },
      { t: "Folders mirrored", d: "Each folder becomes a Notion page holding its notes." },
      { t: "Background sync on a schedule", d: "Every 15 minutes up to daily, or by hand." },
      { t: "Activity log and Issues", d: "A record of every change, and anything that needs you." },
      { t: "New-Mac duplicate guard", d: "Pauses and asks instead of copying your library twice." },
    ],
  },
  {
    name: "Building now",
    tone: "bg-tile-blue text-blue dark:text-[#8fb0ff]",
    dot: "bg-blue",
    items: [
      {
        t: "PDFs and file attachments",
        d: "Also audio, sketches and scanned documents. Apple keeps these outside the note itself, so they need their own path into Notion.",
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
        d: "Today's build is for Apple silicon. Email us and you'll be first to try an Intel build.",
      },
    ],
  },
];

export default function RoadmapPage() {
  return (
    <PageShell>
      <PageHero
        title="Where Margin is going."
        body="What it does today, what we're building, and what comes next. Updated as things ship."
      />

      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-3">
          {columns.map((c) => (
            <div key={c.name} className="card flex flex-col p-6 sm:p-7">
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
          title="Two things we won't do, on purpose."
          body="Both are choices that keep your notes safe, not gaps waiting to be filled."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <div className="card p-7 sm:p-8">
            <span className="tile h-10 w-10 bg-tile-green text-accent">
              <IconShield size={19} />
            </span>
            <p className="mt-5 text-[1.3rem] font-semibold text-paper">One direction only</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
              Margin copies Apple Notes into Notion and never writes back. Two-way
              sync means guessing which edit wins, and that guess is exactly where
              sync tools quietly lose notes. One direction is a promise we can keep.
            </p>
          </div>
          <div className="card p-7 sm:p-8">
            <span className="tile h-10 w-10 bg-tile-blue text-blue dark:text-[#8fb0ff]">
              <IconMac size={19} />
            </span>
            <p className="mt-5 text-[1.3rem] font-semibold text-paper">Your Mac does the reading</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
              Notes are read on your Mac, never by a server, so sync runs while your
              Mac is awake. Close the lid and it picks up where it left off. A note
              written on your iPhone arrives once your Mac has seen it.
            </p>
          </div>
        </div>
      </Section>

      <Section className="section-band">
        <div className="card flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
          <span className="tile h-12 w-12 bg-tile-grey text-paper">
            <IconSync size={22} />
          </span>
          <div className="flex-1">
            <p className="text-[1.4rem] font-semibold text-paper">Something you need?</p>
            <p className="mt-1.5 text-[15px] text-muted">
              The roadmap is shaped by the people using Margin. Tell us what would make it work for you.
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
