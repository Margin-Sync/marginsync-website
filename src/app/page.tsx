import Link from "next/link";
import { Shot } from "@/components/Shot";
import { JsonLd } from "@/components/JsonLd";
import { Ways } from "@/components/Ways";
import { CountUp } from "@/components/CountUp";
import { NoteToNotion } from "@/components/NoteToNotion";
import { ProductTour } from "@/components/ProductTour";
import { PageShell, Section, Head, AppleIcon, CtaBand } from "@/components/Page";
import {
  IconActivity,
  IconArrowRight,
  IconClock,
  IconFolder,
  IconPage,
  IconShield,
} from "@/components/Icons";
import { stats, floorLabel } from "@/lib/stats";
import { softwareApplicationSchema } from "@/lib/schema";

/**
 * The homepage tells the story and sells; the detail lives on its own pages
 * (Features, Security, Roadmap, FAQ). Every number here is either a property
 * of the shipping app or a real count from the sync backend (lib/stats.ts).
 */
export default function Home() {
  return (
    <PageShell>
      <JsonLd schema={softwareApplicationSchema()} />
      <Hero />
      <Numbers />
      <BeforeAfter />
      <Tour />
      <Workarounds />
      <Explore />
      <CtaBand />
    </PageShell>
  );
}

/* ── 1. Hero ─────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="overflow-hidden px-6 pb-10 pt-16 sm:pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl text-center">
          <Link
            href="/download"
            className="animate-rise inline-flex items-center gap-2 rounded-full border border-line bg-card py-1 pl-1 pr-3 text-[13px] font-medium text-muted transition hover:text-paper"
          >
            <span className="pill bg-green text-ink">New</span>
            The public beta is here, and it&apos;s free
            <IconArrowRight size={14} />
          </Link>
          <h1 className="display animate-rise mt-8 text-[3.3rem] leading-[0.98] text-paper sm:text-[5.6rem] lg:text-[6.6rem]">
            Your Apple Notes.
            <span className="block bg-[linear-gradient(90deg,var(--color-accent),#2fb3a0)] bg-clip-text text-transparent">
              Now in Notion.
            </span>
          </h1>
          <p
            className="animate-rise mx-auto mt-7 max-w-2xl text-[1.12rem] leading-relaxed text-muted sm:text-[1.3rem]"
            style={{ animationDelay: "80ms" }}
          >
            Margin turns the notes you choose into real Notion pages, then keeps
            them current on its own. The bridge Apple never built.
          </p>
          <div
            className="animate-rise mt-10 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: "140ms" }}
          >
            <Link href="/download" className="btn-primary px-8 py-4 text-[16px]">
              <AppleIcon />
              Download for Mac
            </Link>
            <a href="#tour" className="btn-secondary px-7 py-4 text-[16px]">
              See it work
            </a>
          </div>
          <p
            className="animate-rise mt-6 inline-flex items-center gap-2 text-[14px] text-muted"
            style={{ animationDelay: "180ms" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
            </span>
            <span>
              <span className="font-semibold text-paper">{floorLabel(stats.notes)}</span> notes
              already synced to Notion
            </span>
          </p>
        </div>

        <div className="tilt-stage mx-auto mt-16 max-w-5xl sm:mt-20">
          <div className="tilt-in">
            <Shot
              name="hero"
              alt="Margin's Home screen: 331 notes synced from 10 folders, recent changes and sync health"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 2. Real numbers ─────────────────────────────────────────────────── */

function Numbers() {
  const items = [
    { n: Math.floor(stats.notes / 100) * 100, label: "notes synced into Notion" },
    { n: Math.floor(stats.folders / 10) * 10, label: "Apple Notes folders mirrored" },
    { n: Math.floor(stats.lastDay / 100) * 100, label: "notes synced in the last 24 hours" },
  ];
  return (
    <section className="px-3 py-10 sm:px-6">
      <div className="ink-band mx-auto max-w-[84rem] overflow-hidden rounded-[32px] px-6 py-20 sm:px-12 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="display-sm max-w-3xl text-[2.2rem] text-white sm:text-[3.2rem]">
            People were waiting for this. It shows.
          </h2>
          <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-6">
            {items.map((it) => (
              <div key={it.label} className="border-t border-white/12 pt-6">
                <p className="text-[3.2rem] font-semibold leading-none tracking-tight text-white sm:text-[3.4rem] lg:text-[4.4rem]">
                  <CountUp to={it.n} suffix="+" />
                </p>
                <p className="mt-3 text-[15px] text-white/60">{it.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-[12.5px] text-white/40">
            Counted from Margin&apos;s own sync records, {stats.asOf}. Rounded down.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── 3. One note, before and after ───────────────────────────────────── */

function BeforeAfter() {
  return (
    <Section id="how">
      <Head
        title="The same note, rebuilt as real Notion blocks."
        body="Not a pasted blob or an attached file. Headings stay headings, checkboxes stay checkable, tables stay tables, and your images come with them. Each block on the right is labelled with the Notion type it becomes."
      />
      <div className="mt-12">
        <NoteToNotion />
      </div>
      <p className="mt-6 text-[13.5px] text-muted">
        Folders carry over too: each Apple Notes folder becomes a Notion page that
        holds its notes, under one <span className="text-paper">Apple Notes</span> page
        Margin makes for you.
      </p>
    </Section>
  );
}

/* ── 4. Inside the app ───────────────────────────────────────────────── */

function Tour() {
  const items = [
    {
      id: "folders",
      label: "Folders",
      icon: <IconFolder size={15} />,
      title: "Pick exactly what goes to Notion",
      body: "Whole accounts or single folders, with every note's status beside it. Folders you leave unchecked are never read.",
      shot: <Shot name="folders" alt="Margin Folders screen with per-note sync status" />,
    },
    {
      id: "activity",
      label: "Activity",
      icon: <IconActivity size={15} />,
      title: "Every run leaves a record",
      body: "Every page Margin created, updated or removed in Notion, and exactly when.",
      shot: <Shot name="activity" alt="Margin Activity log" />,
    },
    {
      id: "schedule",
      label: "Schedule",
      icon: <IconClock size={15} />,
      title: "As often as you want, as quiet as you want",
      body: "Every 15 minutes up to once a day, or off entirely and sync by hand from the menu bar.",
      shot: <Shot name="schedule" alt="Margin Schedule settings" />,
    },
    {
      id: "notion",
      label: "Notion",
      icon: <IconPage size={15} />,
      title: "You decide how Notion is kept",
      body: "Choose whether edits update their page and whether deleted notes are archived. Disconnect any time; your pages stay.",
      shot: <Shot name="notion" alt="Margin Notion settings" />,
    },
  ];

  return (
    <Section id="tour" className="section-band">
      <Head
        center
        title="A real Mac app you can see working."
        body="No black box. Every screen below is the current build."
      />
      <div className="mt-12">
        <ProductTour items={items} />
      </div>
    </Section>
  );
}

/* ── 5. Why nothing else worked ──────────────────────────────────────── */

function Workarounds() {
  return (
    <Section className="section-band">
      <Head
        center
        title="You've probably tried the other ways."
        body="They don't fail because they're badly made. They fail because Apple never opened Notes up to them."
      />
      <div className="mt-14">
        <Ways />
      </div>
    </Section>
  );
}

/* ── 6. Explore ───────────────────────────────────────────────────────── */

function Explore() {
  const cards = [
    {
      href: "/features",
      icon: <IconPage size={19} />,
      tone: "bg-tile-green text-accent",
      t: "Features",
      d: "Folders, schedule, activity, and the 15 formats that carry over.",
    },
    {
      href: "/security",
      icon: <IconShield size={19} />,
      tone: "bg-tile-blue text-blue dark:text-[#8fb0ff]",
      t: "Privacy and security",
      d: "Every server it talks to, and everything it never stores.",
    },
    {
      href: "/roadmap",
      icon: <IconClock size={19} />,
      tone: "bg-tile-violet text-violet dark:text-[#b4a0ff]",
      t: "Roadmap",
      d: "What's shipped, what we're building, and what's next.",
    },
  ];
  return (
    <Section className="section-band">
      <Head title="Go deeper." />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="card group flex flex-col p-7 transition hover:-translate-y-0.5 hover:border-line-2"
          >
            <span className={`tile h-10 w-10 ${c.tone}`}>{c.icon}</span>
            <p className="mt-6 flex items-center gap-2 text-[1.25rem] font-semibold text-paper">
              {c.t}
              <span className="text-faint transition group-hover:translate-x-1 group-hover:text-paper">
                <IconArrowRight size={17} />
              </span>
            </p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{c.d}</p>
          </Link>
        ))}
      </div>
    </Section>
  );
}
