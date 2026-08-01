import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { NotYet } from "@/components/NotYet";
import { DownloadCta } from "@/components/DownloadCta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "What Margin doesn't do yet",
  description:
    "The honest edges: what Margin doesn't sync yet, what it never will, and the reason for each.",
};

/**
 * Lifted off the homepage so the pitch stays clean, but kept one click away and
 * linked from both the homepage and the footer. An orphaned limitations page
 * would defeat the point of writing one.
 */
export default function LimitationsPage() {
  return (
    <>
      <Nav />
      <main className="px-6 pb-28 pt-32">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-3xl">
            <p className="eyebrow mb-6">What it doesn&apos;t do yet</p>
            <h1 className="display-sm text-[2.1rem] text-paper sm:text-[3rem]">
              The parts we&apos;d rather you heard from us.
            </h1>
            <p className="mt-6 text-[1.05rem] leading-relaxed text-muted">
              Every tool has edges. Here are Margin&apos;s, with the reason for
              each, so nothing about this is a surprise after you&apos;ve
              installed it.
            </p>
          </div>

          <div className="mt-14">
            <NotYet />
          </div>

          <div className="mt-14 rounded-2xl border border-line bg-surface p-8">
            <p className="text-[15px] font-medium text-paper">
              Something missing from this list?
            </p>
            <p className="mt-2.5 max-w-2xl text-[14.5px] leading-relaxed text-muted">
              If Margin doesn&apos;t handle something you expected it to, that
              belongs here. Tell us at{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-accent underline decoration-accent-line underline-offset-4 transition hover:text-paper"
              >
                {site.email}
              </a>{" "}
              and it gets added, whether or not it&apos;s something we can fix
              soon.
            </p>
          </div>

          <div className="mt-20 text-center">
            <p className="mx-auto max-w-md text-[1.02rem] leading-relaxed text-muted">
              Everything else on the{" "}
              <Link
                href="/"
                className="text-accent underline decoration-accent-line underline-offset-4 transition hover:text-paper"
              >
                homepage
              </Link>{" "}
              is what Margin does do, today.
            </p>
            <div className="mt-8">
              <DownloadCta />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
