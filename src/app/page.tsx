import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SyncDemo } from "@/components/SyncDemo";
import { DownloadCta } from "@/components/DownloadCta";
import { Faq } from "@/components/Faq";
import { Alternatives } from "@/components/Alternatives";
import { Shot, shotExists } from "@/components/Shot";
import { Logo } from "@/components/Logo";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { faqPageSchema, softwareApplicationSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      {/* The FAQ schema belongs on this page specifically: it is where the
          questions are actually visible, which is what Google requires. */}
      <JsonLd schema={softwareApplicationSchema()} />
      <JsonLd schema={faqPageSchema()} />
      <Nav />
      <main className="pt-16">
        <Hero />
        {/* Paused: roll back the post-CTA flow to the earlier hero -> Tried rhythm. */}
        {/* <ProofBand /> */}
        <Tried />
        <SyncStory />
        <InTheApp />
        <Fidelity />
        <Trust />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

function SectionHead({
  label,
  title,
  standfirst,
  center = false,
}: {
  label: string;
  title: React.ReactNode;
  standfirst?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}>
      <p className="eyebrow mb-5">{label}</p>
      <h2 className="display-sm text-[2rem] text-paper sm:text-[2.75rem]">
        {title}
      </h2>
      {standfirst && (
        <p className="mt-5 text-[1.02rem] leading-relaxed text-muted sm:text-[1.08rem]">
          {standfirst}
        </p>
      )}
    </div>
  );
}

function Hero() {
  const hasHero = shotExists("hero");

  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-20 sm:pb-20 sm:pt-28">
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow animate-rise mb-6">Mac sync utility</p>
          <h1 className="display animate-rise text-[2.7rem] text-paper sm:text-[4.4rem]">
            Your Apple Notes,
            <span className="block text-accent">rebuilt in Notion.</span>
          </h1>
          <p
            className="animate-rise mx-auto mt-7 max-w-2xl text-[1.08rem] leading-relaxed text-muted sm:text-[1.22rem]"
            style={{ animationDelay: "80ms" }}
          >
            Margin watches the notes you choose, converts them into editable
            Notion blocks, and keeps them current from your Mac menu bar.
          </p>
          <div
            className="animate-rise mt-9"
            style={{ animationDelay: "160ms" }}
          >
            <DownloadCta only />
          </div>
          <div
            className="animate-rise mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2"
            style={{ animationDelay: "220ms" }}
          >
            {[
              "No API key",
              "No Zapier",
              "Read-only Apple Notes",
              "Notes never touch our servers",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-line bg-surface px-3 py-1.5 text-[12.5px] font-medium text-muted"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div
          className="animate-rise relative mx-auto mt-14 max-w-5xl"
          style={{ animationDelay: "280ms" }}
        >
          <div className="absolute -inset-x-8 top-1/3 -z-10 h-52 bg-accent-soft blur-3xl" />
          {hasHero ? (
            <Shot name="hero" alt="Margin syncing Apple Notes to Notion" priority />
          ) : (
            <SyncDemo />
          )}
        </div>
      </div>
    </section>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function ProofBand() {
  const items = [
    { value: "15 min+", label: "customizable background sync" },
    { value: "1-way", label: "Apple Notes stays read-only" },
    { value: "native", label: "Notion blocks, not flat files" },
    { value: site.price.beta, label: "during the beta" },
  ];

  return (
    <section className="border-y border-line px-6">
      <div className="mx-auto grid max-w-6xl divide-y divide-line md:grid-cols-4 md:divide-x md:divide-y-0">
        {items.map((item) => (
          <div key={item.label} className="py-6 md:px-7">
            <p className="text-[1.45rem] font-semibold text-paper">{item.value}</p>
            <p className="mt-1 text-[13.5px] text-muted">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Tried() {
  return (
    <section className="section-band px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHead
          label="The gap"
          title={
            <>
              Apple Notes was never built
              <br className="hidden sm:block" /> for automation.
            </>
          }
          standfirst="That is why the usual workarounds feel brittle. Margin is not another Zapier recipe. It is a small Mac app built around the one place your notes can actually be read: your Mac."
        />
        <div className="mt-14">
          <Alternatives />
        </div>
        <p className="mt-8 max-w-3xl text-[14.5px] leading-relaxed text-muted">
          Each of these is examined properly on{" "}
          <Link
            href="/alternatives"
            className="text-accent underline decoration-accent-line underline-offset-4 transition hover:text-paper"
          >
            the comparison page
          </Link>
          , and the reason none of them can work is{" "}
          <Link
            href="/apple-notes-api"
            className="text-accent underline decoration-accent-line underline-offset-4 transition hover:text-paper"
          >
            that Apple ships no Apple Notes API
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

function SyncStory() {
  return (
    <section id="transfer" className="section-band scroll-mt-16 px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          label="The transfer"
          title="A clean bridge between two apps that never planned to meet."
          standfirst="Margin sits between Apple Notes and Notion, preserving the structure you care about while keeping the permissions deliberately narrow."
          center
        />

        <div className="mt-14">
          <SyncDemo forceMotion />
        </div>

        <p className="mx-auto mt-10 max-w-xl text-center text-[14.5px] leading-relaxed text-muted">
          <Link
            href="/how-to-sync-apple-notes-to-notion"
            className="text-accent underline decoration-accent-line underline-offset-4 transition hover:text-paper"
          >
            The full setup, step by step
          </Link>
          . About five minutes, most of it macOS asking permission.
        </p>
      </div>
    </section>
  );
}

function InTheApp() {
  const rows = [
    {
      shot: "folders",
      label: "folders" as const,
      t: "Choose exactly what gets mirrored",
      d: "Pick whole accounts or individual folders. iCloud, On My Mac and any Gmail or Exchange accounts stay separate, and Margin only exports the folders you chose.",
    },
    {
      shot: "schedule",
      label: "menubar" as const,
      t: "Sync on the cadence your work needs",
      d: `Auto-sync starts at ${site.syncInterval}, and you can stretch the interval whenever you want Margin to be quieter.`,
    },
    {
      shot: "activity",
      label: "issues" as const,
      t: "Every run leaves a readable trail",
      d: "The activity log shows what started, what completed, and when the next sync is due, so you never have to wonder whether the mirror is alive.",
    },
  ];

  return (
    <section id="how" className="section-band scroll-mt-16 px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          label="Inside the app"
          title="Built like a Mac utility, not a web automation duct-tape job."
          standfirst="The app is small because the job is precise: read selected notes, rebuild them faithfully, and tell you plainly when anything needs attention."
        />

        <div className="mt-16 space-y-16 sm:space-y-24">
          {rows.map((r, i) => (
            <div
              key={r.shot}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                {shotExists(r.shot) ? (
                  <Shot name={r.shot} alt={r.t} />
                ) : (
                  <FeatureVisual kind={r.label} />
                )}
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <h3 className="display-sm text-[1.5rem] text-paper sm:text-[1.9rem]">
                  {r.t}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">
                  {r.d}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureVisual({ kind }: { kind: "folders" | "menubar" | "issues" }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line-2 bg-card shadow-[0_28px_90px_-40px_rgba(0,0,0,0.78)]">
      <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3">
        <span className="h-[11px] w-[11px] rounded-full bg-[#ff5f57]" />
        <span className="h-[11px] w-[11px] rounded-full bg-[#febc2e]" />
        <span className="h-[11px] w-[11px] rounded-full bg-[#28c840]" />
        <p className="ml-3 font-mono text-[11px] text-faint">Margin</p>
      </div>
      <div className="min-h-[20rem] p-5 sm:p-6">
        {kind === "folders" && <FolderPickerMock />}
        {kind === "menubar" && <MenuBarMock />}
        {kind === "issues" && <IssuesMock />}
      </div>
    </div>
  );
}

function FolderPickerMock() {
  const folders = [
    ["iCloud", "12 folders", true],
    ["Work", "83 notes", true],
    ["Ideas", "41 notes", true],
    ["Archive", "218 notes", false],
    ["On My Mac", "6 folders", false],
  ] as const;

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[1.05rem] font-semibold text-paper">Select folders</p>
          <p className="mt-1 text-[13px] text-faint">Only checked folders are read.</p>
        </div>
        <span className="rounded-full border border-accent-line bg-accent-soft px-3 py-1.5 font-mono text-[11px] text-accent">
          136 notes
        </span>
      </div>
      <div className="mt-6 space-y-2">
        {folders.map(([name, meta, active]) => (
          <div
            key={name}
            className="flex items-center gap-3 rounded-md border border-line bg-surface px-3.5 py-3"
          >
            <span
              className={`grid h-5 w-5 place-items-center rounded-md border ${
                active ? "border-accent bg-green text-ink" : "border-line-2"
              }`}
            >
              {active ? "✓" : ""}
            </span>
            <span className="font-medium text-paper">{name}</span>
            <span className="ml-auto font-mono text-[11px] text-faint">{meta}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MenuBarMock() {
  return (
    <div className="mx-auto max-w-sm rounded-lg border border-line-2 bg-bg p-5 shadow-[0_24px_70px_-34px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo size={24} pulse />
          <div>
            <p className="text-[15px] font-semibold text-paper">Syncing notes</p>
            <p className="font-mono text-[11px] text-faint">2 of 4 changed</p>
          </div>
        </div>
        <span className="status-dot bg-green" />
      </div>
      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-surface-2">
        <span className="block h-full w-[68%] rounded-full bg-green" />
      </div>
      <div className="mt-5 space-y-3">
        {["Mirroring folders", "Rebuilding native blocks", "Uploading roadmap.png"].map(
          (item, i) => (
            <div key={item} className="flex items-center gap-3 text-[13px] text-muted">
              <span
                className={`h-2 w-2 rounded-full ${
                  i < 2 ? "bg-green" : "bg-line-2"
                }`}
              />
              {item}
            </div>
          ),
        )}
      </div>
      <span className="mt-6 block w-full rounded-full border border-line-2 px-4 py-2.5 text-center text-[13px] font-medium text-paper">
        Sync now
      </span>
    </div>
  );
}

function IssuesMock() {
  const rows = [
    ["Archived Notion page", "Reconnect page", "Needs action"],
    ["Large attachment", "Skipped safely", "Explained"],
    ["Permission lapsed", "Open Settings", "Fix ready"],
  ] as const;

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[1.05rem] font-semibold text-paper">Issues</p>
          <p className="mt-1 text-[13px] text-faint">Everything that needs attention.</p>
        </div>
        <span className="rounded-full border border-line-2 px-3 py-1.5 font-mono text-[11px] text-faint">
          3 open
        </span>
      </div>
      <div className="mt-6 overflow-hidden rounded-lg border border-line">
        {rows.map(([name, fix, status], i) => (
          <div
            key={name}
            className={`grid gap-2 bg-surface px-4 py-3 sm:grid-cols-[1fr_8rem_7rem] ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <p className="text-[13.5px] font-medium text-paper">{name}</p>
            <p className="text-[13px] text-muted">{fix}</p>
            <p className="font-mono text-[11px] text-accent">{status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Fidelity() {
  const survives = [
    "Headings",
    "Bulleted lists",
    "Numbered lists",
    "Checkboxes",
    "Tables",
    "Code blocks",
    "Quotes",
    "Dividers",
    "Bold",
    "Italics",
    "Strikethrough",
    "Underline",
    "Inline code",
    "Links",
    "Images in notes",
  ];

  return (
    <section className="section-band px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHead
          label="Fidelity"
          title="The whole note. Not a flattened export."
          standfirst="Margin rebuilds your notes as the native Notion primitives they should have been: editable, searchable, and ready to work with."
        />

        <div className="mt-12 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {survives.map((s) => (
            <span
              key={s}
              className="rounded-lg border border-line bg-surface px-4 py-3 text-[13.5px] font-medium text-muted"
            >
              <span className="mr-2 text-accent">✓</span>
              {s}
            </span>
          ))}
        </div>

        <p className="mt-10 text-[14.5px] leading-relaxed text-muted">
          There are things Margin does not do yet, including PDFs and other file
          attachments.{" "}
          <Link
            href="/limitations"
            className="text-accent underline decoration-accent-line underline-offset-4 transition hover:text-paper"
          >
            We list all of them, with reasons
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

function Trust() {
  const points = [
    {
      t: "Your notes go to your Notion. Nowhere else.",
      d: "Notes are read on your Mac and sent straight to the workspace you authorized. They never reach our servers, and nothing in the app is capable of sending them there.",
    },
    {
      t: "Apple Notes is never written to.",
      d: "The connection to Notes is read-only. Margin reads, and that is the entire extent of what it can do. No bug and no update can alter a note you wrote.",
    },
    {
      t: "One permission to sync, no tracking by default.",
      d: "Automation access to Notes is all Margin needs. It asks for nothing else it can work without: no contacts, no location, no accessibility control. Error reports stay off until you switch them on, and they never include your notes.",
    },
    {
      t: "Your Notion connection stays in Keychain.",
      d: "Stored by macOS, on your machine, never in a file and never on a server. Revoke it from Notion whenever you like.",
    },
  ];

  return (
    <section id="privacy" className="section-band scroll-mt-16 px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHead
            label="Trust"
            title="A sync tool should earn the permission it asks for."
            standfirst="The product is designed around a hard boundary: your Mac reads Apple Notes, your Notion receives the pages, and Margin's server never handles note content."
          />

          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {points.map((p) => (
              <div key={p.t} className="bg-bg p-7">
                <p className="text-[15px] font-semibold text-paper">{p.t}</p>
                <p className="mt-2.5 text-[14px] leading-relaxed text-muted">
                  {p.d}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-[14.5px] leading-relaxed text-muted">
          Margin keeps a small table linking each note to the Notion page it
          created, so reinstalling never duplicates your library.{" "}
          <Link
            href="/privacy"
            className="text-accent underline decoration-accent-line underline-offset-4 transition hover:text-paper"
          >
            Every field of it is documented
          </Link>
          , along with every server the app can contact.
        </p>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section id="faq" className="section-band scroll-mt-16 px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-2xl">
        <div className="mb-12 text-center">
          <p className="eyebrow mb-5">Questions</p>
          <h2 className="display-sm text-[1.9rem] text-paper sm:text-[2.4rem]">
            The things worth asking first.
          </h2>
        </div>
        <Faq />
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="section-band relative overflow-hidden px-6 py-28 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-48 bg-accent-soft blur-3xl" />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h2 className="display text-[2.2rem] text-paper sm:text-[3.1rem]">
          Put your notes where your work happens.
        </h2>
        <p className="mx-auto mt-6 max-w-md text-[1.05rem] leading-relaxed text-muted">
          Install it once, connect Notion, and let Margin keep the mirror fresh.
          The beta is free to use.
        </p>
        <div className="mt-9">
          <DownloadCta />
        </div>
      </div>
    </section>
  );
}
