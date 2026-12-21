import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { PageShell, PageHero, CtaBand } from "@/components/Page";
import { IconArrowRight } from "@/components/Icons";
import { articles, type ArticleEntry } from "@/lib/articles";
import { reveal } from "@/lib/reveal";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Guides",
    description:
      "Guides to getting Apple Notes into Notion: how to set up a sync, why Zapier can't do it, and every method compared.",
    path: "/guides",
  }),
};

export default function GuidesPage() {
  const [featured, ...rest] = articles;
  return (
    <PageShell>
      <PageHero
        title="Guides."
        body="How to get your Apple Notes into Notion, and why it's harder than it should be."
      />
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-6xl space-y-6">
          <ArticleCard a={featured} featured />
          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((a, i) => (
              <ArticleCard key={a.href} a={a} index={i + 1} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}

function ArticleCard({ a, featured = false, index = 0 }: { a: ArticleEntry; featured?: boolean; index?: number }) {
  return (
    <Link
      href={a.href}
      {...reveal(index)}
      className={`card lift group grid overflow-hidden hover:border-line-2 ${
        featured ? "lg:grid-cols-[1.25fr_1fr]" : ""
      }`}
    >
      <Cover shot={a.shot} featured={featured} />
      <div className={`flex flex-col p-6 sm:p-8 ${featured ? "lg:justify-center lg:p-10" : ""}`}>
        <span className="pill w-fit bg-tile-green text-accent">{a.kind}</span>
        <h2
          className={`display-sm mt-4 text-paper ${
            featured ? "text-[1.8rem] sm:text-[2.3rem]" : "text-[1.4rem] sm:text-[1.6rem]"
          }`}
        >
          {a.title}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{a.summary}</p>
        <p className="mt-6 flex items-center gap-2 text-[14px] font-medium text-paper">
          Read
          <span className="text-faint">· {a.readMinutes} min</span>
          <span className="ml-auto text-faint transition group-hover:translate-x-1 group-hover:text-paper">
            <IconArrowRight size={17} />
          </span>
        </p>
      </div>
    </Link>
  );
}

/** A smaller version of the article's cover banner. */
function Cover({ shot, featured }: { shot: ArticleEntry["shot"]; featured: boolean }) {
  return (
    <div className={`ink-band relative overflow-hidden ${featured ? "aspect-[16/9] lg:aspect-auto lg:min-h-[340px]" : "aspect-[16/9]"}`}>
      <div className="absolute left-1/2 top-[16%] w-[84%] -translate-x-1/2 transition-transform duration-500 group-hover:-translate-y-1">
        <div className="banner-window overflow-hidden rounded-[10px] border border-white/10 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.9)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/shots/${shot}-dark.png`} alt="" loading="lazy" className="block h-auto w-full" />
        </div>
      </div>
    </div>
  );
}
