import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { LegalPage, Section } from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMeta({ title: "Terms", description: "The terms for using Margin, the Mac app that syncs Apple Notes to Notion.", path: "/terms" }),
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" updated="30 July 2026">
      <Section heading="The agreement">
        <p>
          By downloading or using Margin, you agree to these terms. If you
          don&apos;t, please don&apos;t use the app.
        </p>
      </Section>

      <Section heading="Your licence">
        <p>
          Margin is licensed to you, not sold. During the beta it is provided free
          of charge. A purchased licence is personal, covers your own Macs, and
          does not expire. You keep the version you bought and its updates.
        </p>
        <p>
          You may not resell, redistribute or reverse-engineer the app, or strip
          out its licensing.
        </p>
      </Section>

      <Section heading="Beta software">
        <p>
          Margin is in beta. It may contain defects, and behaviour may change
          between releases. Sync is one-way and non-destructive by design, but you
          remain responsible for your own backups, of both your Apple Notes and
          your Notion workspace.
        </p>
      </Section>

      <Section heading="Your content">
        <p>
          Your notes are yours. We claim no ownership of anything Margin syncs and
          we never access it. You are responsible for having the right to copy the
          content you sync into Notion.
        </p>
      </Section>

      <Section heading="Third-party services">
        <p>
          Margin works with Notion, and payments run through Polar. Your use of
          those services is governed by their own terms. We are not responsible
          for outages, API changes or data loss originating with them.
        </p>
      </Section>

      <Section heading="Refunds">
        <p>
          If a paid version of Margin doesn&apos;t work for you, email us within
          30 days of purchase and we&apos;ll refund it. The beta is free, so
          there is nothing to refund during it.
        </p>
      </Section>

      <Section heading="Warranty and liability">
        <p>
          Margin is provided &ldquo;as is&rdquo;, without warranty of any kind. To
          the fullest extent permitted by law, our liability is limited to the
          amount you paid for the app.
        </p>
      </Section>

      <Section heading="Changes">
        <p>
          We may update these terms as the app develops. Material changes will be
          noted here with a new date, and continuing to use Margin means accepting
          the revised version.
        </p>
      </Section>

      <Section heading="Contact">
        <p>
          Anything unclear: <span className="text-paper">{site.email}</span>.
        </p>
      </Section>
    </LegalPage>
  );
}
