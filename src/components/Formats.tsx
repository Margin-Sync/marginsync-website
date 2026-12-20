import Link from "next/link";
import { reveal } from "@/lib/reveal";

/**
 * What carries over, shown rather than listed: each tile renders the format
 * itself, the way it looks on the Notion page Margin builds.
 *
 * Keep this list inside what transform/markdownToNotion.ts actually emits,
 * and in step with /roadmap.
 */

const bar = "h-[5px] rounded-full bg-faint/35";

const formats: { name: string; demo: React.ReactNode }[] = [
  {
    name: "Headings",
    demo: (
      <div>
        <p className="text-[22px] font-bold leading-none text-paper">Big idea</p>
        <p className="mt-2 text-[13px] font-semibold text-muted">Smaller one</p>
      </div>
    ),
  },
  {
    name: "Bulleted lists",
    demo: (
      <div className="w-24 space-y-2">
        {[80, 60, 70].map((w) => (
          <div key={w} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-paper" />
            <span className={bar} style={{ width: `${w}%` }} />
          </div>
        ))}
      </div>
    ),
  },
  {
    name: "Numbered lists",
    demo: (
      <div className="w-24 space-y-1.5">
        {[80, 60, 70].map((w, i) => (
          <div key={w} className="flex items-center gap-2">
            <span className="w-3 text-[11px] font-semibold text-paper">{i + 1}.</span>
            <span className={bar} style={{ width: `${w}%` }} />
          </div>
        ))}
      </div>
    ),
  },
  {
    name: "Checklists",
    demo: (
      <div className="w-24 space-y-1.5">
        {[true, true, false].map((done, i) => (
          <div key={i} className="flex items-center gap-2">
            <span
              className={`grid h-3.5 w-3.5 place-items-center rounded-[3px] border ${
                done ? "border-[#2383e2] bg-[#2383e2]" : "border-line-2"
              }`}
            >
              {done && (
                <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12.5l4.2 4.2L19 7" />
                </svg>
              )}
            </span>
            <span className={`${bar} ${done ? "opacity-50" : ""}`} style={{ width: `${70 - i * 8}%` }} />
          </div>
        ))}
      </div>
    ),
  },
  {
    name: "Tables",
    demo: (
      <div className="grid w-28 grid-cols-3 overflow-hidden rounded-[4px] border border-line-2">
        {Array.from({ length: 9 }).map((_, i) => (
          <span
            key={i}
            className={`h-4 border-line-2 ${i % 3 ? "border-l" : ""} ${i > 2 ? "border-t" : "bg-surface-2"}`}
          />
        ))}
      </div>
    ),
  },
  {
    name: "Code blocks",
    demo: (
      <div className="rounded-md bg-surface-2 px-2.5 py-2 font-mono text-[10.5px] leading-relaxed text-paper">
        <span className="text-violet dark:text-[#b4a0ff]">const</span> sync = <span className="text-accent">true</span>
        <br />
        <span className="text-faint">{"// on its own"}</span>
      </div>
    ),
  },
  {
    name: "Quotes",
    demo: (
      <p className="border-l-[3px] border-paper pl-3 text-[14px] leading-snug text-paper">
        Less, but
        <br />
        better.
      </p>
    ),
  },
  {
    name: "Dividers",
    demo: (
      <div className="w-24 space-y-2.5">
        <span className={`block ${bar} w-4/5`} />
        <span className="block h-px w-full bg-line-2" />
        <span className={`block ${bar} w-3/5`} />
      </div>
    ),
  },
  { name: "Bold", demo: <p className="text-[24px] font-extrabold text-paper">Bold</p> },
  { name: "Italic", demo: <p className="text-[24px] italic text-paper">Italic</p> },
  { name: "Strikethrough", demo: <p className="text-[24px] text-paper line-through decoration-2">Done</p> },
  {
    name: "Underline",
    demo: <p className="text-[24px] text-paper underline decoration-2 underline-offset-4">Key</p>,
  },
  {
    name: "Inline code",
    demo: (
      <p className="text-[14px] text-paper">
        run{" "}
        <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12.5px] text-danger">sync()</code>
      </p>
    ),
  },
  {
    name: "Links",
    demo: (
      <p className="text-[15px] text-muted underline decoration-line-2 underline-offset-4">
        marginsync.app
      </p>
    ),
  },
  {
    name: "Images",
    demo: (
      <div className="relative h-14 w-24 overflow-hidden rounded-md bg-[linear-gradient(160deg,#cfe9ff,#9fd3b0)]">
        <span className="absolute right-3 top-2.5 h-3 w-3 rounded-full bg-[#ffe08a]" />
        <svg className="absolute inset-x-0 bottom-0" viewBox="0 0 96 30" aria-hidden>
          <path d="M0 30L26 8l16 13 14-10 40 19z" fill="#3f8f5a" />
          <path d="M0 30l20-12 22 12z" fill="#2f6f45" />
        </svg>
      </div>
    ),
  },
];

const notYet = [
  { t: "PDFs and other attachments", s: "Being built" },
  { t: "Intel Macs", s: "On the list" },
  { t: "Syncing while your Mac sleeps", s: "Not possible" },
  { t: "Notion back to Apple Notes", s: "Not planned" },
];

export function Formats({ showNotYet = true }: { showNotYet?: boolean }) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {formats.map((f, i) => (
          <div key={f.name} {...reveal(i % 5)} className="card lift group overflow-hidden hover:border-line-2">
            <div className="grid h-28 place-items-center bg-surface/60 px-4">{f.demo}</div>
            <p className="border-t border-line px-4 py-3 text-[13.5px] font-medium text-paper">{f.name}</p>
          </div>
        ))}
      </div>

      {showNotYet && (
      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-dashed border-line-2 px-6 py-5 lg:flex-row lg:items-center">
        <p className="shrink-0 text-[14px] font-semibold text-paper">Not yet</p>
        <ul className="flex flex-wrap gap-2">
          {notYet.map((n) => (
            <li key={n.t} className="pill border border-line bg-card py-1.5 text-muted">
              <span className="text-paper">{n.t}</span>
              <span className="text-faint">· {n.s}</span>
            </li>
          ))}
        </ul>
        <Link
          href="/roadmap"
          className="shrink-0 text-[13.5px] font-medium text-paper underline decoration-line-2 underline-offset-4 hover:decoration-paper lg:ml-auto"
        >
          See the roadmap
        </Link>
      </div>
      )}
    </div>
  );
}
