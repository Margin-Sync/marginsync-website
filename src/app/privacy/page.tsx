import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { LegalPage, Section } from "@/components/Legal";
import { DataFlow } from "@/components/DataFlow";
import { SyncDirection } from "@/components/SyncDirection";
import { outboundHosts, permissions } from "@/lib/privacy";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMeta({ title: "Privacy", description: "What Margin reads, sends and stores, field by field, and every server the app connects to.", path: "/privacy" }),
};

/**
 * The complete technical disclosure. The homepage makes four short guarantees;
 * this page is where anyone who wants to verify them can check the schema, the
 * host list and the permission set for themselves.
 */
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy" updated="30 July 2026">
      <Section heading="The short version">
        <p>
          Margin reads your Apple Notes on your Mac and writes them into the
          Notion workspace you authorised. Your note content is never sent to us
          and never stored on our servers. No part of the app is capable of it.
        </p>
        <p>
          What is stored is a mapping of note identifiers to Notion page
          identifiers, so that reinstalling Margin re-links your existing pages
          instead of duplicating your library. Every field of it is listed below,
          along with every server the app can contact.
        </p>
      </Section>

      <Section heading="The permission Margin asks for">
        <p>
          One that matters: <span className="text-paper">{permissions.asked.name}</span>.
          {" "}
          {permissions.asked.why}
        </p>
        <p>
          One that is optional: <span className="text-paper">{permissions.optional.name}</span>.
          {" "}
          {permissions.optional.why}
        </p>
        <p>
          Margin does not request contacts, calendars, reminders, camera,
          microphone, screen recording, location, or accessibility control.
          You can withdraw the Automation permission at
          any time in System Settings, under Privacy &amp; Security, then
          Automation.
        </p>
      </Section>

      <Section heading="What stays on your Mac">
        <p>
          Note content, note titles, and every attachment. Margin keeps a local
          SQLite database and a working folder inside{" "}
          <span className="font-mono text-[0.9em] text-paper">
            ~/Library/Application Support/Margin/
          </span>{" "}
          to track what has already been synced, and stores your Notion access
          token in the macOS Keychain rather than in any file. All of it is on
          your machine, and removing the app removes it.
        </p>
      </Section>

      <Section heading="What goes to Notion">
        <p>
          The notes in the folders you selected, sent from your Mac straight to
          Notion&apos;s API using the access you granted during setup. We do not
          proxy that connection and cannot see what travels over it.
        </p>
        <p>
          Notion&apos;s authorisation screen asks which pages Margin may touch.
          Margin needs exactly one and creates everything underneath it, so the
          rest of your workspace stays invisible to it. You can revoke the
          connection from your Notion settings at any time.
        </p>
      </Section>

      <Section heading="What our server stores">
        <p>
          Your account email, your licence status, and the three mapping tables
          below. Row-level security means the server will only ever return rows
          stamped with your own account id.
        </p>
      </Section>

      <div className="my-10">
        <DataFlow />
      </div>

      <Section heading="Every server the app can contact">
        <ul className="space-y-4">
          {outboundHosts.map((h) => (
            <li key={h.host}>
              <span className="font-mono text-[0.9em] text-paper">{h.host}</span>{" "}
              {h.why}{" "}
              <span className="text-faint">({h.carries.toLowerCase()})</span>
            </li>
          ))}
        </ul>
        <p>
          That is the complete list. There is no third-party analytics service
          and no advertising network in Margin, because no such library is
          included in the build.
        </p>
        <p>
          This website is a separate thing from the app, and it does count page
          views, through Vercel Web Analytics. It sets no cookies, does not
          follow you to other sites, and builds no profile of you. It is how we
          learn that a page was read, not who read it. The app itself remains
          untouched by any of it.
        </p>
      </Section>

      <Section heading="Error reports (off by default)">
        <p>
          Margin can report failures so they can be fixed without you having to
          describe them by hand. It is <span className="text-paper">off</span>{" "}
          until you switch it on in Permissions, and switching it back off takes
          effect immediately.
        </p>
        <p>
          When it is on, each sync reports whether it worked, the type of error if
          it failed, how long it took, how many notes were involved, the app and
          macOS versions, the kind of Mac (its model, chip and memory, never its
          serial number or name), and a random install identifier. That identifier is not your account: it
          exists so one person failing forty times can be told apart from forty
          people failing once.
        </p>
        <p>
          <span className="text-paper">
            It cannot send your note content, titles or folder names.
          </span>{" "}
          That is a property of the design rather than a promise to be careful:
          the app accepts only a fixed list of error codes and bounded numbers,
          so there is no free-text field for your words to travel in, and the
          server re-checks every field and discards anything it doesn&apos;t
          recognise. There is no screen tracking, no click tracking and no
          session recording of any kind.
        </p>
      </Section>

      <Section heading="Which way the sync flows">
        <p>
          Margin is a one-way mirror: Apple Notes is always the source of truth,
          and the connection to Notes is read-only. Here is exactly how that
          plays out, including the one case where a Notion-side edit is replaced.
        </p>
      </Section>

      <div className="my-10">
        <SyncDirection />
      </div>

      <Section heading="Payments">
        <p>
          Payments are handled by Polar, acting as merchant of record. They
          process your payment details; we never see or store your card
          information. What reaches us is a confirmation that a purchase
          succeeded, tied to your account id.
        </p>
      </Section>

      <Section heading="Diagnostics">
        <p>
          Margin writes logs locally on your Mac so a failed sync can be
          debugged. They are never uploaded automatically. If you send one in to
          report a problem, that is a deliberate choice, and worth a glance
          first, since a log can contain note titles.
        </p>
      </Section>

      <Section heading="Deleting your data">
        <p>
          You can delete your account from inside the app, which removes your
          account record and every mapping row with it. That does not touch
          anything already synced into your Notion workspace, and it does not
          touch your Apple Notes. Both are yours and stay exactly where they
          are. Removing the app deletes the local database, the working folder
          and the Keychain entry.
        </p>
      </Section>

      <Section heading="What we don't do">
        <p>
          We don&apos;t sell your data, share it with advertisers, or use your
          notes to train any model. If that ever changed it would require
          shipping a new version of the app, and it would be announced here
          first.
        </p>
      </Section>

      <Section heading="Contact">
        <p>
          Questions about any of this:{" "}
          <span className="text-paper">{site.email}</span>. If something on this
          page turns out to be wrong or incomplete, tell us and we&apos;ll
          correct it.
        </p>
      </Section>
    </LegalPage>
  );
}
