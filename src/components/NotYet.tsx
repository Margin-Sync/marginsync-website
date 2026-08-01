/**
 * The limitations section.
 *
 * Sits immediately after the capability claims on purpose. A gap discovered
 * after install costs a refund and a bad word; a gap stated before install
 * costs nothing and makes every other claim on the page more credible.
 *
 * Each entry carries a reason and a status. A limitation with a reason reads as
 * a judgement call; the same limitation without one reads as neglect.
 */

const gaps = [
  {
    t: "PDFs and other file attachments",
    status: "Being built",
    tone: "soon" as const,
    d: "Images inside your notes sync today. PDFs, audio, sketches and scanned documents don't yet. Apple only puts images inside a note's content; everything else sits in a protected folder that can't be opened without Full Disk Access, a far broader permission than the one Margin asks for. It's coming, but not by quietly widening what Margin is able to read.",
  },
  {
    t: "Syncing while your Mac is asleep",
    status: "Not possible",
    tone: "never" as const,
    d: "Your notes are read on your Mac, so sync runs when your Mac is awake. Close the lid and it picks up where it left off next time. A note written on your iPhone reaches Notion once your Mac has seen it.",
  },
  {
    t: "Intel Macs",
    status: "On the list",
    tone: "soon" as const,
    d: "Only an Apple silicon build ships today. If you're on an Intel Mac, email us and you'll be first to hear when there's a build to try.",
  },
  {
    t: "Notion back to Apple Notes",
    status: "Not planned",
    tone: "never" as const,
    d: "Two-way sync means conflict resolution, and conflict resolution on notes you can't afford to lose is exactly where sync tools quietly corrupt data. One direction, read-only at the source, is a promise that can actually be kept.",
  },
];

export function NotYet() {
  return (
    <div className="space-y-px overflow-hidden rounded-2xl border border-line bg-line">
      {gaps.map((g) => (
        <div key={g.t} className="bg-bg p-7 sm:p-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-[16px] font-medium text-paper">{g.t}</p>
            <span
              className={`rounded-full border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] ${
                g.tone === "soon"
                  ? "border-accent-line text-accent"
                  : "border-line-2 text-faint"
              }`}
            >
              {g.status}
            </span>
          </div>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted">
            {g.d}
          </p>
        </div>
      ))}
    </div>
  );
}
