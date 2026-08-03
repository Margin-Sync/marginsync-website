import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { DownloadButton } from "@/components/DownloadButton";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { PermissionExplainer } from "@/components/PermissionExplainer";
import { site } from "@/lib/site";
import { getLatestRelease, formatSize, formatDate } from "@/lib/releases";

export const metadata: Metadata = {
  title: "Download",
  description: `Download the free beta of Margin for macOS. ${site.requirements}.`,
};

export default async function DownloadPage() {
  const release = await getLatestRelease();
  const primary = release?.appleSilicon ?? release?.fallback ?? null;

  return (
    <>
      <Nav />
      <main className="aperture relative overflow-hidden px-6 pb-28 pt-32">
        <div className="relative z-10 mx-auto max-w-xl text-center">
          <Logo size={56} className="mx-auto text-paper" pulse />
          <p className="eyebrow mt-8 mb-5">Margin for macOS</p>
          <h1 className="font-serif text-[2.3rem] font-medium leading-tight tracking-[-0.02em] text-paper sm:text-[3rem]">
            Download the free beta.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[1.02rem] leading-relaxed text-muted">
            Install it, connect Notion, and your notes start arriving. It updates
            itself from here on.
          </p>

          {primary ? (
            <>
              <DownloadButton
                href={primary.url}
                version={release?.version}
                className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-green px-7 py-3.5 text-[15px] font-semibold text-ink shadow-[0_18px_50px_-24px_rgba(99,212,111,0.85)] transition hover:bg-green-hi"
              >
                <AppleIcon />
                Download for Mac
              </DownloadButton>
              <p className="mt-5 font-mono text-[11px] text-faint">
                {release?.version && `v${release.version}, `}
                {formatSize(primary.size)}
                {release?.publishedAt && `, ${formatDate(release.publishedAt)}`}
              </p>
            </>
          ) : (
            <>
              <a
                href={site.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-green px-7 py-3.5 text-[15px] font-semibold text-ink shadow-[0_18px_50px_-24px_rgba(99,212,111,0.85)] transition hover:bg-green-hi"
              >
                <AppleIcon />
                Get the latest release
              </a>
              <p className="mt-5 font-mono text-[11px] text-faint">
                Opens the release list on GitHub
              </p>
            </>
          )}

          <p className="mt-3 font-mono text-[11px] text-faint">
            {site.requirements}
          </p>

          {release?.intel && (
            <p className="mt-5 text-[13px] text-muted">
              On an Intel Mac?{" "}
              <a href={release.intel.url} className="text-accent underline underline-offset-4">
                Download the Intel build
              </a>
            </p>
          )}
        </div>

        {/* Install steps */}
        <div className="relative z-10 mx-auto mt-20 max-w-2xl">
          <div className="overflow-hidden rounded-2xl border border-line">
            {[
              {
                n: "01",
                t: "Open the DMG and drag Margin to Applications",
                d: "It's signed and notarized by Apple, so it opens without a Gatekeeper warning.",
              },
              {
                n: "02",
                t: "Grant access to Apple Notes",
                d: "macOS asks once, and words it alarmingly. That wording is Apple's, and it is identical for every app that automates another. It is the only permission Margin needs to sync, and the connection is read-only.",
              },
              {
                n: "03",
                t: "Connect Notion and pick one parent page",
                d: "Notion's own screen asks which pages Margin may touch. It needs exactly one, so pick or create a single empty page and your folders are built underneath it. Everything else in your workspace stays invisible to Margin.",
              },
            ].map((s, i) => (
              <div
                key={s.n}
                className={`grid gap-3 p-6 sm:grid-cols-[auto_1fr] sm:gap-7 ${
                  i > 0 ? "border-t border-line" : ""
                }`}
              >
                <p className="font-mono text-[11px] text-accent sm:w-10">{s.n}</p>
                <div>
                  <p className="text-[15px] font-medium text-paper">{s.t}</p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{s.d}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-[13.5px] text-muted">
            Want to know exactly what leaves your Mac first?{" "}
            <Link href="/privacy" className="text-accent underline underline-offset-4">
              Read the full breakdown
            </Link>
            .
          </p>
        </div>

        {/* The Automation prompt, explained where it's about to appear. */}
        <div className="relative z-10 mx-auto mt-24 max-w-5xl">
          <div className="max-w-2xl">
            <p className="eyebrow mb-5">On first run</p>
            <h2 className="font-serif text-[1.7rem] font-medium leading-snug tracking-[-0.015em] text-paper sm:text-[2.1rem]">
              macOS will ask for one permission.
            </h2>
          </div>
          <div className="mt-12">
            <PermissionExplainer />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function AppleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 12.53c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.75-.78-2.87-.76-1.48.02-2.84.86-3.6 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.14.84-1.23 1.18-2.42 1.2-2.48-.03-.01-2.3-.88-2.32-3.5zM14.88 5.6c.6-.74 1.01-1.76.9-2.78-.87.04-1.93.58-2.56 1.31-.56.65-1.06 1.69-.93 2.69.97.07 1.97-.49 2.59-1.22z" />
    </svg>
  );
}
