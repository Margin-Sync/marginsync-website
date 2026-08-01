import Link from "next/link";
import { site } from "@/lib/site";

/**
 * The one button that matters, used in the hero and the closing section.
 *
 * `only` strips it back to a single button with no supporting note. The hero
 * uses that: a second button and a requirements line there just give the eye
 * somewhere else to go before it reaches the product.
 */
export function DownloadCta({
  align = "center",
  note = true,
  only = false,
}: {
  align?: "center" | "left";
  note?: boolean;
  only?: boolean;
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <div
        className={`flex flex-wrap items-center gap-3 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <Link
          href="/download"
          className="inline-flex items-center gap-2.5 rounded-full bg-green px-8 py-4 text-[15.5px] font-medium text-ink transition hover:bg-green-hi"
        >
          <AppleIcon />
          Get Margin for Mac
        </Link>
        {!only && (
          <Link
            href="/pricing"
            className="inline-flex items-center rounded-full border border-line-2 px-6 py-4 text-[15.5px] text-muted transition hover:border-paper hover:text-paper"
          >
            See pricing
          </Link>
        )}
      </div>
      {note && !only && (
        <p className="mt-5 font-mono text-[11px] text-faint">
          Free during the beta. {site.requirements}
        </p>
      )}
    </div>
  );
}

function AppleIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 12.53c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.75-.78-2.87-.76-1.48.02-2.84.86-3.6 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.14.84-1.23 1.18-2.42 1.2-2.48-.03-.01-2.3-.88-2.32-3.5zM14.88 5.6c.6-.74 1.01-1.76.9-2.78-.87.04-1.93.58-2.56 1.31-.56.65-1.06 1.69-.93 2.69.97.07 1.97-.49 2.59-1.22z" />
    </svg>
  );
}
