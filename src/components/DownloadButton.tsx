"use client";

import { track } from "@vercel/analytics";

/**
 * The real download link, with a click event attached.
 *
 * Page views already tell you how many people reached this page. They do not
 * tell you how many actually took the file, and that gap is the interesting
 * number: someone who reads the page and leaves is a different problem from
 * someone who never found it.
 *
 * GitHub counts the downloads themselves, server-side, and that stays the
 * source of truth because it cannot be blocked. This measures the step before
 * it. The two disagreeing is itself informative: clicks well above downloads
 * means people are starting and abandoning, and clicks below downloads means
 * traffic arriving at the release page directly rather than through the site.
 *
 * A client component because `track` needs a real click handler, and the
 * download page is server-rendered so it can read the live release feed.
 */
export function DownloadButton({
  href,
  version,
  className,
  children,
}: {
  href: string;
  version?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => {
        // Fire and forget. Never block or delay the download for a metric: if
        // the beacon is slow or blocked, the file still starts immediately.
        try {
          track("download", { version: version ?? "unknown" });
        } catch {
          /* analytics blocked or unavailable; the download is what matters */
        }
      }}
    >
      {children}
    </a>
  );
}
