import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Faq } from "@/components/Faq";
import { Shot } from "@/components/Shot";
import { JsonLd } from "@/components/JsonLd";
import { Compare } from "@/components/Compare";
import { NoteToNotion } from "@/components/NoteToNotion";
import { ProductTour } from "@/components/ProductTour";
import {
  IconActivity,
  IconArrowRight,
  IconCheck,
  IconClock,
  IconEyeOff,
  IconFolder,
  IconLock,
  IconMac,
  IconPage,
  IconServer,
  IconShield,
  IconSync,
} from "@/components/Icons";
import { site } from "@/lib/site";
import { neverStored, outboundHosts } from "@/lib/privacy";
import { faqPageSchema, softwareApplicationSchema } from "@/lib/schema";

/**
 * The homepage, rebuilt around the redesigned app.
 *
 * The rule for every section: show the thing, not an adjective about it.
 * Real screenshots, a note before and after, a table of what each workaround
 * can and can't do, and the actual list of servers the app talks to. Every
 * number on this page is a fact about the shipping app that someone can check,
 * never a usage statistic we can't prove.
 */
export default function Home() {
  return (
    <>
      <JsonLd schema={softwareApplicationSchema()} />
      <JsonLd schema={faqPageSchema()} />
      <Nav />
      <main className="pt-16">
        <Hero />
        <Facts />
        <BeforeAfter />
        <Tour />
        <Workarounds />
        <Fidelity />
        <Trust />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

/* ── Shared ──────────────────────────────────────────────────────────── */

function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-16 px-6 py-24 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

function Head({
  label,
  title,
  body,
  center = false,
}: {
  label: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{label}</p>
      <h2 className="display-sm mt-3 text-[2rem] text-paper sm:text-[2.6rem]">{title}</h2>
      {body && (
        <p className="mt-4 text-[1.02rem] leading-relaxed text-muted sm:text-[1.08rem]">{body}</p>
      )}
    </div>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 font-medium text-paper underline decoration-line-2 underline-offset-4 transition hover:decoration-paper"
    >
      {children}
    </Link>
  );
}

function AppleIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 12.53c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.75-.78-2.87-.76-1.48.02-2.84.86-3.6 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.14.84-1.23 1.18-2.42 1.2-2.48-.03-.01-2.3-.88-2.32-3.5zM14.88 5.6c.6-.74 1.01-1.76.9-2.78-.87.04-1.93.58-2.56 1.31-.56.65-1.06 1.69-.93 2.69.97.07 1.97-.49 2.59-1.22z" />
    </svg>
  );
}

/* ── 1. Hero ─────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="px-6 pb-20 pt-20 sm:pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <Link
            href="/apple-notes-api"
            className="animate-rise inline-flex items-center gap-2 rounded-full border border-line bg-card py-1 pl-1 pr-3 text-[13px] text-muted transition hover:text-paper"
          >
            <span className="pill bg-tile-green text-accent">Beta</span>
            Apple ships no Notes API. So we built the bridge.
            <IconArrowRight size={14} />
          </Link>
          <h1 className="display animate-rise mt-7 text-[2.8rem] text-paper sm:text-[4.3rem]">
            Apple Notes to Notion.
            <span className="block text-muted">Kept in sync, on its own.</span>
          </h1>
          <p
            className="animate-rise mx-auto mt-6 max-w-xl text-[1.08rem] leading-relaxed text-muted sm:text-[1.15rem]"
            style={{ animationDelay: "80ms" }}
          >
            Margin is a Mac app that turns the notes you choose into real Notion
            pages, then keeps them up to date {site.syncInterval}.
          </p>
          <div
            className="animate-rise mt-9 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: "140ms" }}
          >
            <Link href="/download" className="btn-primary px-6 py-3 text-[15px]">
              <AppleIcon />
              Download for Mac
            </Link>
            <a href="#tour" className="btn-secondary px-6 py-3 text-[15px]">
              See the app
            </a>
          </div>
          <p
            className="animate-rise mt-5 text-[13px] text-faint"
            style={{ animationDelay: "180ms" }}
          >
            Free during the beta · {site.requirements} · Notarized by Apple
          </p>
        </div>

        <div className="animate-rise mx-auto mt-16 max-w-5xl" style={{ animationDelay: "240ms" }}>
          <Shot
            name="hero"
            alt="Margin's Home screen: 331 notes synced from 10 folders, recent activity and sync health"
            priority
          />
          <p className="mt-4 text-center text-[12.5px] text-faint">
            The Home screen of the current build. Notes shown are sample data.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── 2. Facts ────────────────────────────────────────────────────────── */

function Facts() {
  // Each one is a property of the shipping app, checkable against its source
  // or its Settings. No user counts, no ratings: nothing we can't prove.
  const facts = [
    {
      icon: <IconShield size={17} />,
      tone: "bg-tile-green text-accent",
      value: "0",
      label: "Writes to Apple Notes",
      sub: "The connection is read-only.",
    },
    {
      icon: <IconLock size={17} />,
      tone: "bg-tile-blue text-blue dark:text-[#8fb0ff]",
      value: "1",
      label: "Permission needed to sync",
      sub: "Automation for Notes. That's it.",
    },
    {
      icon: <IconServer size={17} />,
      tone: "bg-tile-violet text-violet dark:text-[#b4a0ff]",
      value: "1",
      label: "Place your notes are sent",
      sub: "Your own Notion workspace.",
    },
    {
      icon: <IconClock size={17} />,
      tone: "bg-tile-grey text-muted",
      value: "15 min",
      label: "Fastest sync interval",
      sub: "Or 30 min, hourly, up to daily.",
    },
  ];

  return (
    <section className="px-6 pb-8">
      <div className="mx-auto grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="card p-6">
            <span className={`tile h-9 w-9 ${f.tone}`}>{f.icon}</span>
            <p className="mt-5 text-[2rem] font-semibold leading-none tracking-tight text-paper">
              {f.value}
            </p>
            <p className="mt-2 text-[14px] font-medium text-paper">{f.label}</p>
            <p className="mt-1 text-[13px] text-muted">{f.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── 3. One note, before and after ───────────────────────────────────── */

function BeforeAfter() {
  return (
    <Section id="how">
      <Head
        label="What you get"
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
      body: "What synced, which pages were created or updated, which images were uploaded, and anything that went wrong, filtered how you like.",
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
        label="Inside the app"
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
        label="Why this was hard"
        title="You've probably tried the other ways."
        body={
          <>
            They don&apos;t fail because they&apos;re badly made. They fail because
            Apple publishes no Apple Notes API, so there&apos;s nothing for an
            automation to hook into. Margin reads your notes on your Mac, where
            they actually live. <TextLink href="/alternatives">Each one, in detail</TextLink>
          </>
        }
      />
      <div className="mt-12">
        <Compare />
      </div>
    </Section>
  );
}

/* ── 6. Fidelity ─────────────────────────────────────────────────────── */

function Fidelity() {
  const survives = [
    "Headings",
    "Bulleted lists",
    "Numbered lists",
    "Checklists",
    "Tables",
    "Code blocks",
    "Quotes",
    "Dividers",
    "Bold",
    "Italic",
    "Strikethrough",
    "Underline",
    "Inline code",
    "Links",
    "Images",
  ];

  const notYet = [
    { t: "PDFs and other file attachments", s: "Being built" },
    { t: "Intel Macs", s: "On the list" },
    { t: "Syncing while your Mac sleeps", s: "Not possible" },
    { t: "Notion back to Apple Notes", s: "Not planned" },
  ];

  return (
    <Section className="section-band">
      <Head
        label="What carries over"
        title={`${survives.length} kinds of formatting, kept intact.`}
        body="And the short list of what isn't supported, so there are no surprises after you install."
      />
      <div className="mt-12 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="card p-6 sm:p-7">
          <p className="text-[13px] font-medium text-faint">Supported today</p>
          <div className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-3">
            {survives.map((s) => (
              <span key={s} className="flex items-center gap-2.5 text-[14px] text-paper">
                <span className="tile h-5 w-5 rounded-md bg-tile-green text-accent">
                  <IconCheck size={12} />
                </span>
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="card p-6 sm:p-7">
          <p className="text-[13px] font-medium text-faint">Not yet, or not ever</p>
          <ul className="mt-4 divide-y divide-line">
            {notYet.map((n) => (
              <li key={n.t} className="flex items-center justify-between gap-4 py-2.5 first:pt-0">
                <span className="text-[14px] text-paper">{n.t}</span>
                <span className="pill bg-tile-grey text-muted">{n.s}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-muted">
            <TextLink href="/limitations">The reason for each</TextLink>
          </p>
        </div>
      </div>
    </Section>
  );
}

/* ── 7. Trust ────────────────────────────────────────────────────────── */

function Trust() {
  return (
    <Section id="privacy" className="section-band">
      <Head
        label="Privacy"
        title="Every server the app can talk to. All four of them."
        body="Your notes travel from your Mac straight to your Notion. Here is everything else, and exactly what each one receives."
      />

      <div className="card mt-12 overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left">
          <thead>
            <tr className="border-b border-line text-[12.5px] text-faint">
              <th className="px-6 py-3.5 font-medium">Server</th>
              <th className="px-4 py-3.5 font-medium">Who</th>
              <th className="px-4 py-3.5 font-medium">Why</th>
              <th className="px-6 py-3.5 text-right font-medium">Receives</th>
            </tr>
          </thead>
          <tbody>
            {outboundHosts.map((h) => {
              const content = h.carries === "Note content";
              return (
                <tr key={h.host} className="border-t border-line align-top first:border-t-0">
                  <td className="px-6 py-4 font-mono text-[13px] text-paper">{h.host}</td>
                  <td className="px-4 py-4 text-[14px] text-paper">{h.who}</td>
                  <td className="max-w-md px-4 py-4 text-[13.5px] leading-relaxed text-muted">
                    {h.why.split(". ")[0].replace(/\.$/, "")}.
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span
                      className={`pill ${
                        content
                          ? "bg-tile-blue text-blue dark:text-[#8fb0ff]"
                          : "bg-tile-green text-accent"
                      }`}
                    >
                      {content ? "Your notes" : "No note data"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="card p-6">
          <span className="tile h-9 w-9 bg-tile-green text-accent">
            <IconShield size={17} />
          </span>
          <p className="mt-4 text-[15px] font-semibold text-paper">Read-only at the source</p>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
            Margin can&apos;t change or delete a note you wrote. Sync runs one way,
            Apple Notes to Notion.
          </p>
        </div>
        <div className="card p-6">
          <span className="tile h-9 w-9 bg-tile-blue text-blue dark:text-[#8fb0ff]">
            <IconMac size={17} />
          </span>
          <p className="mt-4 text-[15px] font-semibold text-paper">
            Your Notion key stays on your Mac
          </p>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
            Stored in the macOS Keychain, never in a file or on a server. Revoke it
            from Notion whenever you like.
          </p>
        </div>
        <div className="card p-6">
          <span className="tile h-9 w-9 bg-tile-violet text-violet dark:text-[#b4a0ff]">
            <IconEyeOff size={17} />
          </span>
          <p className="mt-4 text-[15px] font-semibold text-paper">What our server never holds</p>
          <ul className="mt-2 space-y-1">
            {neverStored.slice(0, 4).map((n) => (
              <li key={n} className="flex items-center gap-2 text-[13.5px] text-muted">
                <span className="h-1 w-1 rounded-full bg-faint" />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-6 text-[13.5px] text-muted">
        Margin&apos;s server keeps only an id-to-id table so a reinstall doesn&apos;t
        duplicate your pages.{" "}
        <TextLink href="/privacy">Every column of it is on the privacy page</TextLink>
      </p>
    </Section>
  );
}

/* ── 8. FAQ ──────────────────────────────────────────────────────────── */

function FaqSection() {
  return (
    <Section id="faq" className="section-band">
      <div className="mx-auto max-w-2xl">
        <Head center label="Questions" title="Worth asking before you install." />
        <div className="mt-12">
          <Faq />
        </div>
      </div>
    </Section>
  );
}

/* ── 9. Close ────────────────────────────────────────────────────────── */

function FinalCta() {
  return (
    <section className="px-6 pb-24">
      <div className="card mx-auto max-w-6xl px-6 py-16 text-center sm:py-20">
        <span className="tile h-12 w-12 bg-tile-green text-accent">
          <IconSync size={22} />
        </span>
        <h2 className="display-sm mx-auto mt-6 max-w-xl text-[2rem] text-paper sm:text-[2.6rem]">
          Set it up once. Your notes keep up.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[1.02rem] leading-relaxed text-muted">
          About five minutes from download to your first synced page.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/download" className="btn-primary px-6 py-3 text-[15px]">
            <AppleIcon />
            Download for Mac
          </Link>
          <Link
            href="/how-to-sync-apple-notes-to-notion"
            className="btn-secondary px-6 py-3 text-[15px]"
          >
            Read the setup guide
          </Link>
        </div>
        <p className="mt-5 text-[13px] text-faint">Free during the beta · {site.requirements}</p>
      </div>
    </section>
  );
}
