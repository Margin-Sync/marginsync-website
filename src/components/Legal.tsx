import { PageShell } from "./Page";

/** Shared shell + prose styling for the legal pages. */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <PageShell>
      <header className="px-6 pb-12 pt-20 sm:pt-28">
        <div className="mx-auto max-w-2xl">
          <h1 className="display text-[2.6rem] leading-[1.04] text-paper sm:text-[3.6rem]">{title}</h1>
          <p className="mt-4 text-[14px] text-faint">Last updated {updated}</p>
        </div>
      </header>
      <article className="section-band px-6 pb-28 pt-12">
        <div className="mx-auto max-w-2xl space-y-10">{children}</div>
      </article>
    </PageShell>
  );
}

export function Section({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-[1.2rem] font-semibold text-paper">{heading}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-[1.7] text-muted">
        {children}
      </div>
    </section>
  );
}
