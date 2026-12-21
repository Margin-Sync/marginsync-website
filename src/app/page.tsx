import type { Metadata } from "next";
import Link from "next/link";
import { Shot } from "@/components/Shot";
import { HeroFlow } from "@/components/HeroFlow";
import { JsonLd } from "@/components/JsonLd";
import { Ways } from "@/components/Ways";
import { CountUp } from "@/components/CountUp";
import { Formats } from "@/components/Formats";
import { ProductTour } from "@/components/ProductTour";
import { LiveApp } from "@/components/LiveApp";
import { PageShell, Section, Head, AppleIcon, CtaBand } from "@/components/Page";
import {
  IconActivity,
  IconArrowRight,
  IconClock,
  IconFolder,
  IconPage,
  IconShield,
} from "@/components/Icons";
import { getStats, floorLabel, floorNice, type Stats } from "@/lib/stats";
import { siteSchema, softwareApplicationSchema } from "@/lib/schema";
import { reveal } from "@/lib/reveal";

/**
 * The homepage tells the story and sells; the detail lives on its own pages
 * (Features, Security, Roadmap, FAQ). Every number here is either a property
 * of the shipping app or a real count from the sync backend (lib/stats.ts).
 */
/** The usage numbers refresh from the sync backend at most once an hour. */
export const revalidate = 3600;

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const stats = await getStats();
  return (
    <PageShell>
      <JsonLd schema={siteSchema()} />
      <JsonLd schema={softwareApplicationSchema()} />
      <Hero stats={stats} />
      <Numbers stats={stats} />
      <Tour />
      <Formatting />
      <Workarounds />
      <Explore />
      <CtaBand />
    </PageShell>
  );
}

/* ── 1. Hero ─────────────────────────────────────────────────────────── */

function Hero({ stats }: { stats: Stats }) {
  return (
    <section className="overflow-hidden px-6 pb-10 pt-6">
      <div className="mx-auto max-w-6xl">
        <div className="relative pb-28 pt-28">
        <HeroFlow position="top" />
        <HeroFlow position="bottom" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Link
            href="/download"
            className="animate-rise inline-flex items-center gap-2 rounded-full border border-line bg-card py-1 pl-1 pr-3 text-[13px] font-medium text-muted transition hover:text-paper"
          >
            <span className="pill bg-green text-ink">New</span>
            Free during the public beta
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
            Margin copies the Apple Notes folders you pick into Notion, then keeps
            them up to date in the background.
          </p>
          <div
            className="animate-rise mt-10 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: "140ms" }}
          >
            <Link href="/download" className="btn-primary px-8 py-4 text-[16px]">
              <AppleIcon />
              Download for Mac
            </Link>
            <a href="#app" className="btn-secondary px-7 py-4 text-[16px]">
              See the app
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
        </div>

        <div id="app" className="relative z-20 mx-auto mt-16 max-w-5xl scroll-mt-24 sm:mt-20">
          {/* Desktop: the real app, clickable. Phones: a screenshot. */}
          <div {...reveal(0, "tilt")} className="hidden lg:block">
            <LiveApp />
          </div>
          <div className="lg:hidden">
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

function Numbers({ stats }: { stats: Stats }) {
  const items = [
    { n: floorNice(stats.notes), label: "notes in Notion" },
    { n: floorNice(stats.folders), label: "folders synced" },
    { n: floorNice(stats.lastDay), label: "notes synced in the last 24 hours" },
  ];
  return (
    <section className="px-3 py-10 sm:px-6">
      <div {...reveal(0, "zoom")} className="ink-band mx-auto max-w-[84rem] overflow-hidden rounded-[20px] px-6 sm:rounded-[32px] py-20 sm:px-12 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="display-sm max-w-3xl text-[2.2rem] text-white sm:text-[3.2rem]">
            What people have synced so far.
          </h2>
          <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-6">
            {items.map((it, i) => (
              <div key={it.label} {...reveal(i + 2)} className="border-t border-white/12 pt-6">
                <p className="text-[3.2rem] font-semibold leading-none tracking-tight text-white sm:text-[3.4rem] lg:text-[4.4rem]">
                  <CountUp to={it.n} suffix="+" />
                </p>
                <p className="mt-3 text-[15px] text-white/60">{it.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 3. Formatting ─────────────────────────────────────────────────── */

function Formatting() {
  return (
    <Section id="how" className="section-band">
      <Head
        title="Everything you wrote, the way you wrote it."
        body="Headings, checklists, tables, images and the rest show up in Notion as normal blocks you can keep editing."
      />
      <div className="mt-12">
        <Formats />
      </div>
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
      title: "Pick the folders to sync",
      body: "Choose whole accounts or single folders. Margin only reads the ones you tick, and shows which notes are already in Notion.",
      shot: <Shot name="folders" alt="Margin Folders screen with per-note sync status" />,
    },
    {
      id: "activity",
      label: "Activity",
      icon: <IconActivity size={15} />,
      title: "See what changed",
      body: "Every page Margin creates, updates or removes, with the time it happened.",
      shot: <Shot name="activity" alt="Margin Activity log" />,
    },
    {
      id: "schedule",
      label: "Schedule",
      icon: <IconClock size={15} />,
      title: "Set how often it runs",
      body: "Every 15 minutes up to once a day. You can also pause it or sync by hand.",
      shot: <Shot name="schedule" alt="Margin Schedule settings" />,
    },
    {
      id: "notion",
      label: "Notion",
      icon: <IconPage size={15} />,
      title: "Choose what happens in Notion",
      body: "Decide whether edits update the page and whether deleted notes get archived. If you disconnect, your pages stay.",
      shot: <Shot name="notion" alt="Margin Notion settings" />,
    },
  ];

  return (
    <Section id="tour" className="section-band lg:hidden">
      <Head center title="See the app." body="Screenshots from the current version." />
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
        title="Why Zapier and Shortcuts can't do this."
        body="Apple doesn't offer an API for Notes, so automation tools have nothing to connect to."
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
      d: "Every screen in the app and what it does.",
    },
    {
      href: "/security",
      icon: <IconShield size={19} />,
      tone: "bg-tile-blue text-blue dark:text-[#8fb0ff]",
      t: "Privacy and security",
      d: "Which servers the app talks to and what we store.",
    },
    {
      href: "/roadmap",
      icon: <IconClock size={19} />,
      tone: "bg-tile-violet text-violet dark:text-[#b4a0ff]",
      t: "Roadmap",
      d: "What's done and what we're working on.",
    },
  ];
  return (
    <Section className="section-band">
      <Head title="More about Margin." />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {cards.map((c, i) => (
          <Link
            key={c.href}
            href={c.href}
            {...reveal(i)}
            className="card lift group flex flex-col p-7 hover:border-line-2"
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
