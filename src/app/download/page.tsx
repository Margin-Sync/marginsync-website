import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { PageShell, Section, Head, TextLink, AppleIcon } from "@/components/Page";
import { DownloadButton } from "@/components/DownloadButton";
import { Logo } from "@/components/Logo";
import { PermissionExplainer } from "@/components/PermissionExplainer";
import { site } from "@/lib/site";
import { getLatestRelease, formatSize, formatDate } from "@/lib/releases";
import { reveal } from "@/lib/reveal";

export const metadata: Metadata = {
  ...pageMeta({ title: "Download for Mac", shareTitle: "Download Margin for Mac", description: `Download the free beta of Margin, the Mac app that syncs Apple Notes to Notion. ${site.requirements}.`, path: "/download" }),
};

export default async function DownloadPage() {
  const release = await getLatestRelease();
  const primary = release?.appleSilicon ?? release?.fallback ?? null;

  const steps = [
    {
      n: "1",
      t: "Install",
      d: "Open the DMG and drag Margin to Applications. It's notarized by Apple, so it opens without a warning.",
    },
    {
      n: "2",
      t: "Allow access to Notes",
      d: "macOS asks once. It's the only permission Margin needs, and it can only read your notes.",
    },
    {
      n: "3",
      t: "Connect Notion",
      d: "Sign in to Notion and pick one empty page. Margin puts your folders and notes under it.",
    },
  ];

  return (
    <PageShell>
      <section className="px-6 pb-20 pt-20 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-[28px] border border-line bg-card text-paper shadow-[0_18px_50px_-24px_rgba(0,0,0,0.35)]">
            <Logo size={56} pulse />
          </div>
          <h1 className="display mt-8 text-[2.9rem] leading-[1.02] text-paper sm:text-[4.6rem]">
            Download Margin.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-[1.1rem] leading-relaxed text-muted sm:text-[1.2rem]">
            Free during the beta. It updates itself after you install it.
          </p>

          {primary ? (
            <>
              <DownloadButton
                href={primary.url}
                version={release?.version}
                className="mt-10 btn-primary px-8 py-4 text-[16px]"
              >
                <AppleIcon />
                Download for Mac
              </DownloadButton>
              <p className="mt-5 text-[13.5px] text-faint">
                {release?.version && `Version ${release.version}`}
                {primary.size ? ` · ${formatSize(primary.size)}` : ""}
                {release?.publishedAt && ` · ${formatDate(release.publishedAt)}`}
              </p>
            </>
          ) : (
            <>
              <a
                href={site.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 btn-primary px-8 py-4 text-[16px]"
              >
                <AppleIcon />
                Get the latest release
              </a>
              <p className="mt-5 text-[13.5px] text-faint">Opens the release list on GitHub</p>
            </>
          )}
          <p className="mt-1.5 text-[13.5px] text-faint">{site.requirements}</p>

          {release?.intel && (
            <p className="mt-4 text-[13.5px] text-muted">
              On an Intel Mac?{" "}
              <a href={release.intel.url} className="font-medium text-paper underline decoration-line-2 underline-offset-4">
                Download the Intel build
              </a>
            </p>
          )}
        </div>
      </section>

      <Section className="section-band">
        <Head title="Set up in three steps." body="It takes about five minutes." />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.n} {...reveal(i)} className="card lift p-7">
              <span className="tile h-10 w-10 rounded-full bg-btn text-[15px] font-semibold text-btn-text">
                {s.n}
              </span>
              <p className="mt-6 text-[1.2rem] font-semibold text-paper">{s.t}</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{s.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-[14px] text-muted">
          Want the full walkthrough? <TextLink href="/how-to-sync-apple-notes-to-notion">Read the setup guide</TextLink>
        </p>
      </Section>

      <Section className="section-band">
        <Head
          title="About the permission prompt."
          body="macOS shows this the first time Margin opens. Here's what it means."
        />
        <div {...reveal()} className="mt-12">
          <PermissionExplainer />
        </div>
        <p className="mt-10 text-[14px] text-muted">
          Everything the app sends and stores is on the <TextLink href="/security">privacy and security page</TextLink>.
        </p>
      </Section>
    </PageShell>
  );
}
