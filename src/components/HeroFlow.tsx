/**
 * The hero's moving bands: the idea of the product, without logos.
 *
 * Small note fragments drift in from the left looking like Apple Notes (warm
 * yellow), cross a soft green line in the centre, and drift out on the right
 * as Notion blocks, each tagged with the block type it became.
 *
 * Pure CSS (see .flow-* in globals.css): no JavaScript, works in Safari, and
 * stops for reduced motion. Decorative only, hidden from screen readers.
 */
type Kind = "todo" | "heading" | "bullet" | "table" | "image" | "code" | "quote" | "page";

type Chip = { text: string; kind: Kind; tag: string; lane: number; dur: number; delay: number };

// Two lanes per band; chips sharing a lane are half a lap apart so they never collide.
const top: Chip[] = [
  { text: "Call the bank", kind: "todo", tag: "to_do", lane: 30, dur: 26, delay: 0 },
  { text: "Budget", kind: "table", tag: "table", lane: 30, dur: 26, delay: 13 },
  { text: "Q3 planning", kind: "heading", tag: "heading_1", lane: 74, dur: 32, delay: 6 },
  { text: "Less, but better", kind: "quote", tag: "quote", lane: 74, dur: 32, delay: 22 },
];
const bottom: Chip[] = [
  { text: "launch-board.png", kind: "image", tag: "image", lane: 30, dur: 30, delay: 3 },
  { text: "Oat milk", kind: "bullet", tag: "bulleted_list", lane: 30, dur: 30, delay: 18 },
  { text: "sync()", kind: "code", tag: "code", lane: 74, dur: 24, delay: 9 },
  { text: "Interview notes", kind: "page", tag: "child_page", lane: 74, dur: 24, delay: 21 },
];

/** Bands sit above the headline and below the buttons, never over text. */
export function HeroFlow({ position }: { position: "top" | "bottom" }) {
  const chips = position === "top" ? top : bottom;
  return (
    <div
      aria-hidden
      className={`flow-stage pointer-events-none absolute left-1/2 h-28 w-screen -translate-x-1/2 overflow-hidden ${
        position === "top" ? "top-0" : "bottom-0"
      }`}
    >
      {/* The point where a note becomes a page. */}
      <div className="flow-gate absolute left-1/2 top-0 h-full w-px -translate-x-1/2" />
      {chips.map((c, i) => (
        <span
          key={c.text}
          className={`flow-chip absolute ${i % 2 ? "hidden sm:block" : ""}`}
          style={
            {
              top: `${c.lane}%`,
              "--dur": `${c.dur}s`,
              "--delay": `-${c.delay}s`,
            } as React.CSSProperties
          }
        >
          <span className="flow-face flow-note">
            <Glyph kind={c.kind} note />
            {c.text}
          </span>
          <span className="flow-face flow-page">
            <Glyph kind={c.kind} />
            {c.text}
            <span className="flow-tag">{c.tag}</span>
          </span>
        </span>
      ))}
    </div>
  );
}

function Glyph({ kind, note = false }: { kind: Kind; note?: boolean }) {
  const ink = note ? "#d39a12" : "currentColor";
  switch (kind) {
    case "todo":
      return note ? (
        <span className="h-3.5 w-3.5 rounded-full border-[1.5px]" style={{ borderColor: ink }} />
      ) : (
        <span className="grid h-3.5 w-3.5 place-items-center rounded-[3px] bg-[#2383e2]">
          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.2 4.2L19 7" />
          </svg>
        </span>
      );
    case "heading":
      return <span className="text-[11px] font-black" style={{ color: ink }}>H1</span>;
    case "bullet":
      return <span className="h-1.5 w-1.5 rounded-full" style={{ background: ink }} />;
    case "table":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="2">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 10h18M3 15h18M10 4v16" />
        </svg>
      );
    case "image":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="2">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M21 16l-5-5-8 8" />
        </svg>
      );
    case "code":
      return <span className="font-mono text-[11px] font-bold" style={{ color: ink }}>{"</>"}</span>;
    case "quote":
      return <span className="h-3.5 w-[3px] rounded-full" style={{ background: ink }} />;
    default:
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="2">
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M9 8h6M9 12h6" />
        </svg>
      );
  }
}
