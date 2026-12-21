import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { PageShell, PageHero, CtaBand } from "@/components/Page";
import { IconArrowRight } from "@/components/Icons";
import { articles, type ArticleEntry } from "@/lib/articles";
import { reveal } from "@/lib/reveal";
import { ArticleArt } from "@/components/ArticleArt";
import { JsonLd } from "@/components/JsonLd";
import { guidesSchema } from "@/lib/schema";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Apple Notes to Notion guides",
    shareTitle: "Guides | Margin",
    description:
      "Guides to getting Apple Notes into Notion: how to set up a sync, why Zapier can't do it, and every method compared.",
    path: "/guides",
  }),
};

export default function GuidesPage() {
  const [featured, ...rest] = articles;
  return (
    <PageShell>
      <JsonLd schema={guidesSchema(articles)} />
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
      <Cover art={a.art} featured={featured} />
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

/** The article's cover art, cropped to the card. */
function Cover({ art, featured }: { art: ArticleEntry["art"]; featured: boolean }) {
  return (
    <div className={`relative overflow-hidden ${featured ? "aspect-[20/9] lg:aspect-auto lg:min-h-[340px]" : "aspect-[20/9]"}`}>
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]">
        <ArticleArt kind={art} id={`card-${art}`} />
      </div>
    </div>
  );
}
