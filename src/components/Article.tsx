import Link from "next/link";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { DownloadCta } from "./DownloadCta";

/**
 * Shell and prose styling for the written pages - the guides that exist to
 * answer the question someone typed into Google, rather than to pitch.
 *
 * Wider measure than the legal pages and a larger body size, because these are
 * meant to be read end to end rather than consulted. The closing CTA is part of
 * the shell so no guide can accidentally ship without a way out of it.
 */
export function Article({
  eyebrow,
  title,
  standfirst,
  children,
}: {
  eyebrow: string;
  title: string;
  standfirst: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Nav />
      <main className="px-6 pb-28 pt-32">
        <article className="mx-auto max-w-3xl">
          <p className="eyebrow mb-6">{eyebrow}</p>
          <h1 className="display-sm text-[2.1rem] text-paper sm:text-[2.9rem]">
            {title}
          </h1>
          <p className="mt-6 text-[1.08rem] leading-relaxed text-muted">
            {standfirst}
          </p>
          <div className="mt-14 space-y-12">{children}</div>
        </article>

        <div className="mx-auto mt-20 max-w-3xl border-t border-line pt-14 text-center">
          <p className="mx-auto max-w-md text-[1.02rem] leading-relaxed text-muted">
            Margin is the Mac app that does this for you, on a schedule, from
            the menu bar. Free for the whole beta.
          </p>
          <div className="mt-8">
            <DownloadCta />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

/** A titled run of prose. `id` makes the heading linkable from elsewhere. */
export function Part({
  heading,
  id,
  children,
}: {
  heading: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={id ? "scroll-mt-24" : undefined}>
      <h2 className="display-sm text-[1.5rem] text-paper sm:text-[1.85rem]">
        {heading}
      </h2>
      <div className="mt-5 space-y-4 text-[15.5px] leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}

/** A numbered step. The guides are instructions; they should look like it. */
export function Step({
  n,
  heading,
  children,
}: {
  n: number;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-5">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-accent-line bg-accent-soft font-mono text-[12px] text-accent">
        {n}
      </span>
      <div>
        <p className="text-[15.5px] font-medium text-paper">{heading}</p>
        <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-muted">
          {children}
        </div>
      </div>
    </div>
  );
}

/** An inline link, styled once so the guides don't each invent their own. */
export function A({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const className =
    "text-accent underline decoration-accent-line underline-offset-4 transition hover:text-paper";

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/**
 * The verdict block that ends each method in the comparison. Deliberately
 * plain-spoken: the whole value of these pages is that they say a method
 * doesn't work when it doesn't, including where that costs a sale.
 */
export function Verdict({
  works,
  children,
}: {
  works: "no" | "partly" | "yes";
  children: React.ReactNode;
}) {
  const label =
    works === "yes" ? "Works" : works === "partly" ? "Partly" : "Doesn't work";
  const tone =
    works === "yes"
      ? "border-accent-line bg-accent-soft text-accent"
      : "border-line-2 text-faint";

  return (
    /* Stacked rather than inline, so a short verdict and a long one look like
       the same component. Wrapping put the badge on its own line for two of
       six and beside the text for the rest. */
    <div className="mt-5 rounded-lg border border-line bg-surface px-5 py-4">
      <span
        className={`inline-block rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] ${tone}`}
      >
        {label}
      </span>
      <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{children}</p>
    </div>
  );
}
