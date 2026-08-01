/**
 * The conversion centrepiece. Nearly everyone who lands here has already tried
 * two or three of these and given up, so naming them - and explaining exactly
 * why each one structurally cannot work - does more than any feature list.
 */

const attempts = [
  {
    what: "Copy and paste",
    verdict: "Works once",
    why: "Then you edit the note, and the Notion copy is quietly wrong forever. Multiply by four hundred notes.",
  },
  {
    what: "Zapier, Make, IFTTT",
    verdict: "No trigger exists",
    why: "None of them list Apple Notes as a trigger. They aren't being lazy. Apple ships no API for them to build one against.",
  },
  {
    what: "Apple Shortcuts",
    verdict: "Can't watch",
    why: "A shortcut can fetch a note when you run it. It can't notice a note changed, diff it, turn it into Notion blocks, or carry the images.",
  },
  {
    what: "Export to a folder",
    verdict: "Loses the structure",
    why: "You get a pile of HTML or PDF files. Folders flatten, formatting degrades, images detach, and it's a snapshot, dead the moment it lands.",
  },
  {
    what: "Notion Web Clipper",
    verdict: "Wrong tool",
    why: "It clips web pages. Apple Notes isn't a web page, and there's no URL to point it at.",
  },
];

export function Alternatives() {
  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-line">
        {attempts.map((a, i) => (
          <div
            key={a.what}
            className={`grid gap-x-8 gap-y-2 p-6 sm:grid-cols-[minmax(0,13rem)_minmax(0,9rem)_1fr] sm:p-7 ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <p className="text-[15px] font-medium text-paper">{a.what}</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
              {a.verdict}
            </p>
            <p className="text-[14px] leading-relaxed text-muted">{a.why}</p>
          </div>
        ))}

        {/* The resolution, given visual weight as the last row. */}
        <div className="grid gap-x-8 gap-y-2 border-t border-accent-line bg-accent-soft p-6 sm:grid-cols-[minmax(0,13rem)_minmax(0,9rem)_1fr] sm:p-7">
          <p className="text-[15px] font-medium text-paper">Margin</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
            Solved
          </p>
          <p className="text-[14px] leading-relaxed text-paper">
            Watches your notes, works out what changed, rebuilds it as real
            Notion blocks and carries the images across. Every two minutes,
            from your menu bar, without being asked.
          </p>
        </div>
      </div>
    </div>
  );
}
