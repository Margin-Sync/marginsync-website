import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Margin is free during the beta, then a one-time purchase. No subscription.",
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
            Buy it once. It stays yours.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[1.02rem] leading-relaxed text-muted">
            Margin is a tool, not a tenancy. There is no subscription and no
            per-note limit.
          </p>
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
                className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-green px-7 py-3.5 text-[15px] font-medium text-ink transition hover:bg-green-hi"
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
              When Margin hits 1.0
            </p>
            <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
              Margin becomes a{" "}
              <span className="text-paper">
                one-time {site.price.full} purchase
              </span>
              . Everyone who used the beta gets a founding price of{" "}
              <span className="text-paper">{site.price.founding}</span>, and
              keeps every feature they already had.
            </p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
              No subscription, no seats, no usage tiers.
            </p>
          </div>
        </div>

        {/* Small print */}
        <div className="relative z-10 mx-auto mt-16 max-w-md space-y-5">
          {[
            {
              q: "Why is the beta free?",
              a: "Because it's still earning your trust. You're syncing real notes with it, and that feedback is worth more to us right now than the licence fee.",
            },
            {
              q: "Will my price go up later?",
              a: "Not for a version you've bought. A one-time purchase covers the release you bought and every update to it.",
            },
            {
              q: "How do I pay when the time comes?",
              a: "Through the app, on a checkout page hosted by Polar. We never handle your card details.",
            },
          ].map((i) => (
            <div key={i.q}>
              <p className="text-[14.5px] font-medium text-paper">{i.q}</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{i.a}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
