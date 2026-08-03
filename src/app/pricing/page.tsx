import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

/**
 * Unlisted, not deleted.
 *
 * Nothing links here and it is out of the sitemap, so the page stays reachable
 * by URL without inviting the pricing conversation before there is a price to
 * discuss. `robots` keeps it out of search results too, since an unlinked page
 * can still be indexed from an old link or a crawler that guessed the path.
 *
 * To bring it back: restore the nav and footer entries, add it to sitemap.ts,
 * and drop the robots block below.
 */
export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Margin is free while it is in beta. No subscription, no card, no trial clock.",
  robots: { index: false, follow: false },
};

const included = [
  "Unlimited notes and folders",
  `Automatic sync ${site.syncInterval}`,
  "Images inside your notes",
  "Soft deletes, nothing destroyed",
  "Issues page for anything that fails",
  "Automatic updates, signed by Apple",
];

export default function PricingPage() {
  return (
    <>
      <Nav />
      <main className="aperture relative overflow-hidden px-6 pb-28 pt-32">
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-5">Pricing</p>
          <h1 className="font-serif text-[2.3rem] font-medium leading-tight tracking-[-0.02em] text-paper sm:text-[3rem]">
            Free while it&apos;s in beta.
          </h1>
          {/* No standfirst. The headline and the card both already say "free",
              and the line that sat here said it a third time while conceding
              the app had not yet earned a price, an apology on the page that
              is supposed to close. */}

        </div>

        {/* The card */}
        <div className="relative z-10 mx-auto mt-14 max-w-md">
          <div className="overflow-hidden rounded-2xl border border-accent-line bg-card">
            <div className="border-b border-line px-8 py-8 text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Public beta
              </p>
              <p className="mt-4 font-serif text-[3.4rem] font-medium leading-none text-paper">
                {site.price.beta}
              </p>
              <p className="mt-3 text-[14px] text-muted">
                Everything, while Margin is in beta.
              </p>
              <Link
                href="/download"
                className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-green px-7 py-3.5 text-[15px] font-semibold text-ink shadow-[0_18px_50px_-24px_rgba(99,212,111,0.85)] transition hover:bg-green-hi"
              >
                Download for Mac
              </Link>
              <p className="mt-4 font-mono text-[11px] text-faint">
                {site.requirements}
              </p>
            </div>

            <ul className="space-y-3 px-8 py-7">
              {included.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-[3px] text-accent">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span className="text-[14px] leading-relaxed text-muted">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What happens after the beta */}
          <div className="mt-6 rounded-2xl border border-line p-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
              After the beta
            </p>
            <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
              Margin may become a paid app once it leaves beta. If that happens
              you will hear it from us first, with the terms in plain language
              and enough notice to decide. Nothing will start charging quietly,
              and nothing you have already synced is taken away.
            </p>
          </div>
        </div>

      </main>
      <Footer />
    </>
  );
}
