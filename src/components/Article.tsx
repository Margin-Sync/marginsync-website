import Link from "next/link";
import { PageShell, CtaBand } from "./Page";
import { reveal } from "@/lib/reveal";

/**
 * Shell and prose styling for the written pages - the guides that exist to
 * answer the question someone typed into Google, rather than to pitch.
 *
 * Wider measure than the legal pages and a larger body size, because these are
 * meant to be read end to end rather than consulted. The closing CTA is part of
 * the shell so no guide can accidentally ship without a way out of it.
 */
export function Article({
  title,
  standfirst,
  children,
}: {
  title: string;
  standfirst: string;
  children: React.ReactNode;
}) {
  return (
    <PageShell>
      <header className="px-6 pb-14 pt-20 sm:pt-28">
        <div className="mx-auto max-w-3xl">
          <h1 className="display text-[2.6rem] leading-[1.04] text-paper sm:text-[3.8rem]">{title}</h1>
          <p className="mt-6 text-[1.12rem] leading-relaxed text-muted sm:text-[1.2rem]">{standfirst}</p>
        </div>
      </header>
      <article className="section-band px-6 pb-24 pt-14">
        <div className="mx-auto max-w-3xl space-y-14">{children}</div>
      </article>
      <CtaBand />
    </PageShell>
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
    <section id={id} {...reveal()} className={id ? "scroll-mt-24" : undefined}>
      <h2 className="display-sm text-[1.6rem] text-paper sm:text-[2rem]">
        {heading}
      </h2>
      <div className="mt-5 space-y-4 text-[16px] leading-[1.7] text-muted">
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
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-btn text-[13px] font-semibold text-btn-text">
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
    "font-medium text-paper underline decoration-line-2 underline-offset-4 hover:decoration-paper";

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
      ? "bg-tile-green text-accent"
      : works === "partly"
        ? "bg-tile-grey text-muted"
        : "bg-[rgba(196,49,75,0.09)] text-danger";

  return (
    /* Stacked rather than inline, so a short verdict and a long one look like
       the same component. Wrapping put the badge on its own line for two of
       six and beside the text for the rest. */
    <div className="card mt-5 px-5 py-4">
      <span className={`pill ${tone}`}>
        {label}
      </span>
      <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{children}</p>
    </div>
  );
}
