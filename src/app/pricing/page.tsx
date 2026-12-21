import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { PageShell, PageHero, DownloadButton } from "@/components/Page";
import { IconCheck } from "@/components/Icons";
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
  ...pageMeta({ title: "Pricing", description: "Margin is free while it is in beta. No subscription, no card, no trial clock.", path: "/pricing" }),
  robots: { index: false, follow: false },
};

const included = [
  "Unlimited notes and folders",
  `Automatic sync ${site.syncInterval}`,
  "Images inside your notes",
  "Deleted notes archived, never destroyed",
  "Issues page for anything that fails",
  "Automatic updates, signed by Apple",
];

export default function PricingPage() {
  return (
    <PageShell>
      <PageHero title="Free during the beta." body="Every feature, no card, no trial limit." />
      <section className="px-6 pb-28">
        <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-[1.1fr_0.9fr]">
          <div className="card p-8">
            <p className="text-[15px] font-semibold text-paper">Public beta</p>
            <p className="display mt-3 text-[4rem] leading-none text-paper">{site.price.beta}</p>
            <ul className="mt-8 space-y-3">
              {included.map((f) => (
                <li key={f} className="flex items-center gap-3 text-[14.5px] text-paper">
                  <span className="tile h-6 w-6 rounded-lg bg-tile-green text-accent">
                    <IconCheck size={14} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <DownloadButton />
            </div>
            <p className="mt-4 text-[13.5px] text-faint">{site.requirements}</p>
          </div>
          <div className="card p-8">
            <p className="text-[15px] font-semibold text-paper">After the beta</p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
              Margin may become paid once the beta ends. If it does, you&apos;ll hear
              from us first, with clear terms and time to decide. Nothing starts
              charging on its own, and pages you&apos;ve already synced stay in your
              Notion.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
