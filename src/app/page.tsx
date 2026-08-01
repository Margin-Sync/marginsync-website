import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SyncDemo } from "@/components/SyncDemo";
import { DownloadCta } from "@/components/DownloadCta";
import { Faq } from "@/components/Faq";
import { Alternatives } from "@/components/Alternatives";
import { Shot, ShotPlaceholder, shotExists } from "@/components/Shot";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="pt-16">
        <Hero />
        <Tried />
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

/* ── Section header ───────────────────────────────────────────────────────── */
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
      <p className="eyebrow mb-6">{label}</p>
      <h2 className="display-sm text-[2rem] text-paper sm:text-[2.7rem]">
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

/* ── Hero ─────────────────────────────────────────────────────────────────
   Screenshot-led: the product carries the hero, with the animated demo standing
   in until a real capture is dropped into public/shots/. */
function Hero() {
  const hasHero = shotExists("hero");

  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-20 sm:pt-28">
      {/* Deliberately bare: headline, one line, one button, then the product.
          No badge and no second CTA, both of which only delay the screenshot. */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Explicit lines so "Apple Notes" is never split across rows. */}
        <h1 className="display animate-rise text-[2.5rem] text-paper sm:text-[3.7rem]">
          <span className="block">Everything in Apple Notes.</span>
          <span className="block">
            <span className="text-accent">Now in Notion</span>, automatically.
          </span>
        </h1>
        <p
          className="animate-rise mx-auto mt-7 max-w-xl text-[1.08rem] leading-relaxed text-muted sm:text-[1.2rem]"
          style={{ animationDelay: "80ms" }}
        >
          Every note, folder and image in Notion, automatically. No API key, no
          Zapier, no copy-paste.
        </p>
        <div className="animate-rise mt-10" style={{ animationDelay: "160ms" }}>
          <DownloadCta only />
        </div>
      </div>

      <div
        className="animate-rise relative z-10 mx-auto mt-16 max-w-5xl"
        style={{ animationDelay: "240ms" }}
      >
        {hasHero ? (
          <Shot name="hero" alt="Margin syncing Apple Notes to Notion" priority />
        ) : (
          <SyncDemo />
        )}
      </div>
    </section>
  );
}

/* ── What everyone tries first ────────────────────────────────────────────── */
function Tried() {
  return (
    <section className="ruled px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHead
          label="The struggle"
          title={
            <>
              You&apos;ve probably already tried
              <br className="hidden sm:block" /> two or three of these.
            </>
          }
          standfirst="People have been asking for this since Notion launched. The workarounds all fail in the same place, and none of it is your fault."
        />
        <div className="mt-14">
          <Alternatives />
        </div>
      </div>
    </section>
  );
}

/* ── In the app ───────────────────────────────────────────────────────────
   Alternating screenshot/copy rows, the Raycast spine. Each row degrades to a
   labelled placeholder until its capture lands. */
function InTheApp() {
  const rows = [
    {
      shot: "folders",
      label: "The folder picker, with a few folders expanded",
      t: "Sync exactly what you choose",
      d: "Pick whole accounts or individual folders. iCloud, On My Mac and any Gmail or Exchange accounts stay separate rather than being flattened into one heap, and anything you don't select is never read.",
    },
    {
      shot: "menubar",
      label: "The menu bar popover mid-sync",
      t: "Lives in the menu bar, not the dock",
      d: `A quiet popover showing what it's doing and when it last ran. Sync happens ${site.syncInterval} on its own. There's a manual button, but you'll rarely reach for it.`,
    },
    {
      shot: "issues",
      label: "The Issues page listing a failed note",
      t: "Nothing fails silently",
      d: "If a note can't sync, whether from an archived Notion page, a file Notion rejects or a permission that lapsed, it's named on the Issues page with the reason and a way to resolve it. No silent drops, no wondering whether it worked.",
    },
  ];

  return (
    <section id="how" className="ruled scroll-mt-16 px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHead
          label="Inside the app"
          title="Small, quiet, and honest about what it's doing."
        />

        <div className="mt-16 space-y-20 sm:space-y-28">
          {rows.map((r, i) => (
            <div
              key={r.shot}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                {shotExists(r.shot) ? (
                  <Shot name={r.shot} alt={r.t} />
                ) : (
                  <ShotPlaceholder label={r.label} />
                )}
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <h3 className="display-sm text-[1.5rem] text-paper sm:text-[1.85rem]">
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

/* ── Fidelity ─────────────────────────────────────────────────────────────── */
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
    <section className="ruled px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHead
          label="Fidelity"
          title="The whole note. Not a summary of it."
          standfirst="Everything below arrives as the native Notion primitive it should have been: editable, searchable, and indistinguishable from something you typed in Notion yourself."
        />

        <div className="mt-12 flex flex-wrap gap-2.5">
          {survives.map((s) => (
            <span
              key={s}
              className="rounded-full border border-line px-4 py-2 text-[13.5px] text-muted"
            >
              <span className="mr-2 text-accent">✓</span>
              {s}
            </span>
          ))}
        </div>

        {/* The limitations page is only worth writing if people can find it. */}
        <p className="mt-10 text-[14.5px] leading-relaxed text-muted">
          There are things Margin doesn&apos;t do yet, including PDFs and other
          file attachments.{" "}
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

/* ── Trust ────────────────────────────────────────────────────────────────── */
function Trust() {
  const points = [
    {
      t: "Your notes go to your Notion. Nowhere else.",
      d: "Notes are read on your Mac and sent straight to the workspace you authorised. They never reach our servers, and nothing in the app is capable of sending them there.",
    },
    {
      t: "Apple Notes is never written to.",
      d: "The connection to Notes is read-only. Margin reads, and that is the entire extent of what it can do. No bug and no update can alter a note you wrote.",
    },
    {
      t: "One permission, and no tracking by default.",
      d: "Access to Notes, and nothing else: no Full Disk Access, no contacts, no location. There is no behavioural analytics or ad code at all. Error reports exist, but they are off until you switch them on, and they never include your notes.",
    },
    {
      t: "Your Notion connection stays in your Keychain.",
      d: "Stored by macOS, on your machine, never in a file and never on a server. Revoke it from Notion whenever you like.",
    },
  ];

  return (
    <section id="privacy" className="ruled scroll-mt-16 px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHead
          label="Your notes stay yours"
          title="Built so that trusting it isn't a leap of faith."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {points.map((p) => (
            <div key={p.t} className="bg-bg p-8">
              <p className="text-[15px] font-medium text-paper">{p.t}</p>
              <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{p.d}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-[14.5px] leading-relaxed text-muted">
          Margin keeps a small table linking each note to the Notion page it
          created, so reinstalling never duplicates your library.{" "}
          <Link
            href="/privacy"
            className="text-accent underline decoration-accent-line underline-offset-4 transition hover:text-paper"
          >
            Every field of it is documented
          </Link>{" "}
          , along with every server the app can contact.
        </p>
      </div>
    </section>
  );
}

/* ── FAQ ──────────────────────────────────────────────────────────────────── */
function FaqSection() {
  return (
    <section id="faq" className="ruled scroll-mt-16 px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-2xl">
        <div className="mb-12 text-center">
          <p className="eyebrow mb-6">Questions</p>
          <h2 className="display-sm text-[1.9rem] text-paper sm:text-[2.4rem]">
            The things worth asking first.
          </h2>
        </div>
        <Faq />
      </div>
    </section>
  );
}

/* ── Final CTA ────────────────────────────────────────────────────────────── */
function FinalCta() {
  return (
    <section className="aperture ruled relative overflow-hidden px-6 py-28 sm:py-32">
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h2 className="display text-[2.2rem] text-paper sm:text-[3.1rem]">
          Stop copying notes by hand.
        </h2>
        <p className="mx-auto mt-6 max-w-md text-[1.05rem] leading-relaxed text-muted">
          Install it once, connect Notion, and let it run. Free while Margin is
          in beta.
        </p>
        <div className="mt-9">
          <DownloadCta />
        </div>
      </div>
    </section>
  );
}
