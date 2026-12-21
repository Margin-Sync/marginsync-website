import Link from "next/link";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { Logo } from "./Logo";
import { reveal } from "@/lib/reveal";

/**
 * The building blocks every product page shares, so Features, Security,
 * Roadmap and the homepage read as one site rather than a set of pages.
 */

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main className="pt-16">{children}</main>
      <Footer />
    </>
  );
}

/** The opening of a product page: one big statement, one line, optional actions. */
export function PageHero({
  title,
  body,
  children,
}: {
  title: React.ReactNode;
  body?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="px-6 pb-16 pt-20 sm:pb-20 sm:pt-28">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="display animate-rise text-[2.9rem] leading-[1.02] text-paper sm:text-[4.6rem]">
          {title}
        </h1>
        {body && (
          <p
            className="animate-rise mx-auto mt-6 max-w-2xl text-[1.1rem] leading-relaxed text-muted sm:text-[1.25rem]"
            style={{ animationDelay: "80ms" }}
          >
            {body}
          </p>
        )}
        {children && (
          <div className="animate-rise mt-9" style={{ animationDelay: "140ms" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

export function Section({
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

export function Head({
  title,
  body,
  center = false,
}: {
  title: React.ReactNode;
  body?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div {...reveal()} className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 className="display-sm text-[2rem] text-paper sm:text-[2.6rem]">{title}</h2>
      {body && (
        <p className="mt-4 text-[1.02rem] leading-relaxed text-muted sm:text-[1.08rem]">{body}</p>
      )}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 font-medium text-paper underline decoration-line-2 underline-offset-4 transition hover:decoration-paper"
    >
      {children}
    </Link>
  );
}

export function AppleIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 12.53c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.75-.78-2.87-.76-1.48.02-2.84.86-3.6 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.14.84-1.23 1.18-2.42 1.2-2.48-.03-.01-2.3-.88-2.32-3.5zM14.88 5.6c.6-.74 1.01-1.76.9-2.78-.87.04-1.93.58-2.56 1.31-.56.65-1.06 1.69-.93 2.69.97.07 1.97-.49 2.59-1.22z" />
    </svg>
  );
}

export function DownloadButton({ large = false }: { large?: boolean }) {
  return (
    <Link
      href="/download"
      className={`btn-primary ${large ? "px-8 py-4 text-[16px]" : "px-6 py-3 text-[15px]"}`}
    >
      <AppleIcon />
      Download for Mac
    </Link>
  );
}

/** The dark closing band every page ends on. */
export function CtaBand({
  title = "Try Margin free.",
  body = "Free during the beta. Setup takes about five minutes.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="px-3 pb-10 pt-6 sm:px-6">
      <div {...reveal(0, "zoom")} className="ink-band relative mx-auto max-w-[84rem] overflow-hidden rounded-[20px] px-6 sm:rounded-[32px] py-24 text-center sm:py-32">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-[24px] bg-white text-ink shadow-[0_0_0_8px_rgba(64,197,88,0.14)]">
          <Logo size={44} pulse />
        </div>
        <h2 className="display mx-auto mt-8 max-w-3xl text-[2.6rem] text-white sm:text-[4.4rem]">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-md text-[1.08rem] leading-relaxed text-white/60">{body}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/download"
            className="inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-[16px] font-semibold text-ink transition hover:opacity-90"
          >
            <AppleIcon />
            Download for Mac
          </Link>
          <Link
            href="/how-to-sync-apple-notes-to-notion"
            className="inline-flex items-center rounded-full border border-white/20 px-7 py-4 text-[16px] font-medium text-white transition hover:bg-white/10"
          >
            Read the setup guide
          </Link>
        </div>
      </div>
    </section>
  );
}
