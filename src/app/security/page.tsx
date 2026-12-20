import type { Metadata } from "next";
import { PageShell, PageHero, Section, Head, CtaBand, TextLink } from "@/components/Page";
import { IconCheck, IconEyeOff, IconLock, IconMac, IconServer, IconShield, IconX } from "@/components/Icons";
import { neverStored, outboundHosts, permissions, remoteTables } from "@/lib/privacy";

export const metadata: Metadata = {
  title: "Privacy and security",
  description:
    "Margin reads your notes on your Mac and writes them to your Notion. Every server it can contact, everything it stores, and every permission it asks for.",
};

/**
 * The product-side trust page. Everything renders from lib/privacy.ts, which
 * is checked against the app source, so this page can't drift from what the
 * app does. The legal policy stays at /privacy.
 */
const promises = [
  {
    icon: <IconShield size={19} />,
    tone: "bg-tile-green text-accent",
    t: "Read-only at the source",
    d: "Margin can't change or delete a note you wrote. It reads, and that's all it can do.",
  },
  {
    icon: <IconServer size={19} />,
    tone: "bg-tile-blue text-blue dark:text-[#8fb0ff]",
    t: "Notes go to your Notion only",
    d: "Straight from your Mac to the workspace you connected. Never through our servers.",
  },
  {
    icon: <IconLock size={19} />,
    tone: "bg-tile-violet text-violet dark:text-[#b4a0ff]",
    t: "Your Notion key stays on your Mac",
    d: "Kept in the macOS Keychain, never in a file or on a server. Revoke it from Notion any time.",
  },
  {
    icon: <IconMac size={19} />,
    tone: "bg-tile-grey text-paper",
    t: "One permission to sync",
    d: "Automation for Notes. No contacts, location, camera or control of your Mac.",
  },
];

export default function SecurityPage() {
  return (
    <PageShell>
      <PageHero
        title={
          <>
            Your notes are yours.
            <br className="hidden sm:block" /> Here&apos;s the proof.
          </>
        }
        body="Margin reads your notes on your Mac and writes them to your Notion. Below is every server it can contact, everything it keeps, and every permission it asks for."
      />

      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p) => (
            <div key={p.t} className="card p-6">
              <span className={`tile h-10 w-10 ${p.tone}`}>{p.icon}</span>
              <p className="mt-5 text-[16px] font-semibold text-paper">{p.t}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <Section className="section-band">
        <Head
          title="Every server the app can talk to."
          body="All four of them, and exactly what each one receives. Only one ever sees a note: your own Notion."
        />
        <div className="card mt-12 overflow-x-auto">
          <table className="w-full min-w-[42rem] text-left">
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
                    <td className="max-w-md px-4 py-4 text-[13.5px] leading-relaxed text-muted">{h.why}</td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`pill ${
                          content ? "bg-tile-blue text-blue dark:text-[#8fb0ff]" : "bg-tile-green text-accent"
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
      </Section>

      <Section className="section-band">
        <Head
          title="What our server keeps. And what it never does."
          body="Just enough to link each note to its Notion page, so a reinstall never duplicates your library."
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <div className="grid gap-4 sm:grid-cols-3">
            {remoteTables.map((t) => (
              <div key={t.name} className="card p-5">
                <p className="font-mono text-[13px] font-medium text-paper">{t.name}</p>
                <p className="mt-1.5 text-[13px] leading-snug text-muted">{t.purpose}</p>
                <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                  {t.columns.map((c) => (
                    <li key={c.col} className="font-mono text-[12px] text-faint">
                      {c.col}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="card p-6">
            <span className="tile h-10 w-10 bg-[rgba(196,49,75,0.09)] text-danger">
              <IconEyeOff size={19} />
            </span>
            <p className="mt-5 text-[16px] font-semibold text-paper">Never stored by us</p>
            <ul className="mt-4 space-y-2.5">
              {neverStored.map((n) => (
                <li key={n} className="flex items-center gap-2.5 text-[14px] text-paper">
                  <span className="tile h-5 w-5 rounded-md bg-tile-grey text-muted">
                    <IconX size={11} />
                  </span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section className="section-band">
        <Head title="The permissions it asks for." body="One to sync. One optional. The rest, never." />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="card p-6">
            <span className="pill bg-tile-green text-accent">Needed</span>
            <p className="mt-4 text-[16px] font-semibold text-paper">{permissions.asked.name}</p>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">
              How macOS lets one app ask another for its content. Margin uses it to ask
              the Notes app for your notes, the same route Notes&apos; own export uses.
            </p>
          </div>
          <div className="card p-6">
            <span className="pill bg-tile-grey text-muted">Optional</span>
            <p className="mt-4 text-[16px] font-semibold text-paper">{permissions.optional.name}</p>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">{permissions.optional.why}</p>
          </div>
          <div className="card p-6">
            <span className="pill bg-[rgba(196,49,75,0.09)] text-danger">Never asked</span>
            <ul className="mt-4 space-y-2.5">
              {permissions.notAsked.map((n) => (
                <li key={n} className="flex items-center gap-2.5 text-[14px] text-paper">
                  <span className="tile h-5 w-5 rounded-md bg-tile-green text-accent">
                    <IconCheck size={12} />
                  </span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-10 text-[14px] text-muted">
          The full legal text is in the <TextLink href="/privacy">privacy policy</TextLink> and{" "}
          <TextLink href="/terms">terms</TextLink>.
        </p>
      </Section>

      <CtaBand />
    </PageShell>
  );
}
