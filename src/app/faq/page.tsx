import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { PageShell, PageHero, CtaBand } from "@/components/Page";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { faqPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { reveal } from "@/lib/reveal";

export const metadata: Metadata = {
  ...pageMeta({ title: "Apple Notes to Notion sync FAQ", shareTitle: "FAQ | Margin", description: "Answers to the questions people ask before installing Margin: privacy, editing in Notion, deletes, images, pricing and requirements.", path: "/faq" }),
};

/** The FAQ schema lives here because this is where the answers are visible. */
export default function FaqPage() {
  return (
    <PageShell>
      <JsonLd schema={faqPageSchema()} />
      <PageHero
        title="Frequently asked questions."
        body="Can't find your question here? Email us."
      >
        <a
          href={`mailto:${site.email}`}
          className="btn-secondary px-6 py-3 text-[15px]"
        >
          Email us
        </a>
      </PageHero>
      <section {...reveal()} className="px-6 pb-24">
        <Faq />
      </section>
      <CtaBand />
    </PageShell>
  );
}
