import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="ruled px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xs">
          <Logo size={28} />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Apple Notes, synced to Notion. Quietly, from your menu bar.
          </p>
          <p className="mt-4 text-[12.5px] text-faint">
            Made for macOS. Notarized by Apple.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
            {site.author.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] text-muted transition hover:text-paper"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-14 gap-y-8 sm:grid-cols-4">
          <FooterCol
            title="Product"
            items={[
              { href: "/features", label: "Features" },
              { href: "/download", label: "Download" },
              { href: "/roadmap", label: "Roadmap" },
              { href: "/faq", label: "FAQ" },
            ]}
          />
          {/* The written pages need a permanent link from every page on the
              site, or they're orphans that only the sitemap knows about. */}
          <FooterCol
            title="Guides"
            items={[
              { href: "/guides", label: "All guides" },
              {
                href: "/how-to-sync-apple-notes-to-notion",
                label: "Sync setup guide",
              },
              { href: "/alternatives", label: "Every method compared" },
              { href: "/apple-notes-api", label: "Apple Notes API" },
            ]}
          />
          <FooterCol
            title="Trust"
            items={[
              { href: "/security", label: "Privacy and security" },
              { href: "/privacy", label: "Privacy policy" },
              { href: "/terms", label: "Terms" },
            ]}
          />
          <FooterCol
            title="Contact"
            items={[
              { href: `mailto:${site.email}`, label: "Email" },
              { href: site.releasesUrl, label: "Releases", external: true },
            ]}
          />
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-line pt-6">
        <p className="text-[12.5px] text-faint">
          © {new Date().getFullYear()} Margin. Built by {site.author.name}.
        </p>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: { href: string; label: string; external?: boolean }[];
}) {
  return (
    <div>
      <p className="text-[13px] font-medium text-paper">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.href}>
            {i.external ? (
              <a
                href={i.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition hover:text-paper"
              >
                {i.label}
              </a>
            ) : (
              <Link
                href={i.href}
                className="text-sm text-muted transition hover:text-paper"
              >
                {i.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
