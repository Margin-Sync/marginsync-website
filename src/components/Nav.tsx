import Link from "next/link";
import { Wordmark } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

/** Three, like every site that feels light. FAQ is reachable from the page. */
const links = [
  { href: "/#how", label: "How it works" },
  { href: "/how-to-sync-apple-notes-to-notion", label: "Guide" },
  { href: "/privacy", label: "Privacy" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/82 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="shrink-0" aria-label="Margin home">
          <Wordmark />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[13.5px] text-muted transition hover:text-paper"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/download"
            className="rounded-full bg-green px-4 py-2 text-[13.5px] font-semibold text-ink transition hover:bg-green-hi"
          >
            Download
          </Link>
        </div>
      </nav>
    </header>
  );
}
