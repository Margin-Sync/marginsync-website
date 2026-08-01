import { Nav } from "./Nav";
import { Footer } from "./Footer";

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
    <>
      <Nav />
      <main className="px-6 pb-28 pt-32">
        <article className="mx-auto max-w-2xl">
          <p className="eyebrow mb-5">Legal</p>
          <h1 className="font-serif text-[2.1rem] font-medium leading-tight tracking-[-0.02em] text-paper sm:text-[2.6rem]">
            {title}
          </h1>
          <p className="mt-4 font-mono text-[11px] text-faint">
            Last updated {updated}
          </p>
          <div className="mt-12 space-y-8">{children}</div>
        </article>
      </main>
      <Footer />
    </>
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
      <h2 className="text-[16px] font-medium text-paper">{heading}</h2>
      <div className="mt-3 space-y-3 text-[14.5px] leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}
