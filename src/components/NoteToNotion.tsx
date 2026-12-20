import { IconImage } from "./Icons";

/**
 * One note, before and after.
 *
 * Left is the note as Apple Notes shows it; right is the page Margin builds
 * from it. Every right-hand row is tagged with the Notion block type it
 * becomes, so the claim "native blocks, not a flat export" is something a
 * reader can check line by line rather than take on trust.
 *
 * Block types here must stay inside what transform/markdownToNotion.ts
 * actually emits (see the Fidelity list and /limitations).
 */

const checklist = [
  { t: "Final pass on onboarding copy", done: true },
  { t: "Record the demo video", done: true },
  { t: "Email the beta list", done: false },
];

const table = [
  ["Channel", "Date", "Owner"],
  ["Beta email", "Dec 22", "Me"],
  ["YouTube", "Jan 6", "Me"],
];

export function NoteToNotion() {
  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
      {/* ── Apple Notes ─────────────────────────────────────────────── */}
      <figure className="card overflow-hidden">
        <figcaption className="flex items-center gap-2.5 border-b border-line px-5 py-3">
          <span className="tile h-6 w-6 bg-[#f6c343] text-[#5b3d00]">
            <NotesGlyph />
          </span>
          <span className="text-[13px] font-medium text-paper">Apple Notes</span>
          <span className="ml-auto text-[12px] text-faint">iCloud &gt; Projects</span>
        </figcaption>
        <div className="px-7 pb-8 pt-6 text-[14px] leading-relaxed text-paper">
          <p className="text-center text-[11.5px] text-faint">December 18, 2026 at 2:14 PM</p>
          <h3 className="mt-4 text-[1.45rem] font-bold leading-tight">Launch checklist</h3>
          <p className="mt-3 text-muted">
            Ship the beta to the email list <b className="text-paper">before</b> the
            holidays, then video in January.
          </p>
          <p className="mt-5 text-[1.05rem] font-bold">This week</p>
          <ul className="mt-2 space-y-1.5">
            {checklist.map((c) => (
              <li key={c.t} className="flex items-center gap-2.5">
                <span
                  className={`grid h-[17px] w-[17px] shrink-0 place-items-center rounded-full border ${
                    c.done ? "border-[#e8a317] bg-[#e8a317] text-white" : "border-line-2"
                  }`}
                >
                  {c.done && <SmallCheck />}
                </span>
                <span className={c.done ? "text-faint line-through" : ""}>{c.t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[1.05rem] font-bold">Channels</p>
          <NotesTable />
          <ImageBox name="launch-board.png" />
        </div>
      </figure>

      {/* ── The hand-off ────────────────────────────────────────────── */}
      <div className="flex items-center justify-center py-1 lg:px-1">
        <div className="flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-2 text-[12.5px] font-medium text-muted lg:flex-col lg:rounded-2xl lg:px-3 lg:py-4">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="rotate-90 text-accent lg:rotate-0"
            aria-hidden
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
          <span className="lg:[writing-mode:vertical-rl]">Margin</span>
        </div>
      </div>

      {/* ── Notion ──────────────────────────────────────────────────── */}
      <figure className="card overflow-hidden">
        <figcaption className="flex items-center gap-2.5 border-b border-line px-5 py-3">
          <span className="tile h-6 w-6 border border-line-2 bg-card text-[11px] font-bold text-paper">
            N
          </span>
          <span className="truncate text-[13px] text-muted">
            Apple Notes <span className="text-faint">/</span> iCloud{" "}
            <span className="text-faint">/</span> Projects{" "}
            <span className="text-faint">/</span>{" "}
            <span className="font-medium text-paper">Launch checklist</span>
          </span>
        </figcaption>
        <div className="px-7 pb-8 pt-7 text-[14px] leading-relaxed text-paper">
          <Row tag="page title">
            <h3 className="text-[1.6rem] font-bold leading-tight">Launch checklist</h3>
          </Row>
          <Row tag="paragraph">
            <p className="text-muted">
              Ship the beta to the email list <b className="text-paper">before</b> the
              holidays, then video in January.
            </p>
          </Row>
          <Row tag="heading">
            <p className="text-[1.15rem] font-semibold">This week</p>
          </Row>
          {checklist.map((c) => (
            <Row key={c.t} tag="to_do" compact>
              <span className="flex items-center gap-2.5">
                <span
                  className={`grid h-[15px] w-[15px] shrink-0 place-items-center rounded-[3px] border ${
                    c.done ? "border-[#2383e2] bg-[#2383e2] text-white" : "border-line-2"
                  }`}
                >
                  {c.done && <SmallCheck />}
                </span>
                <span className={c.done ? "text-faint line-through" : ""}>{c.t}</span>
              </span>
            </Row>
          ))}
          <Row tag="heading">
            <p className="text-[1.15rem] font-semibold">Channels</p>
          </Row>
          <Row tag="table">
            <NotesTable notion />
          </Row>
          <Row tag="image">
            <ImageBox name="launch-board.png" />
          </Row>
        </div>
      </figure>
    </div>
  );
}

function Row({
  tag,
  compact = false,
  children,
}: {
  tag: string;
  compact?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`group relative flex items-start gap-3 ${compact ? "mt-1.5" : "mt-3"}`}>
      <div className="min-w-0 flex-1">{children}</div>
      <span className="mt-[3px] hidden shrink-0 rounded-md bg-tile-blue px-1.5 py-0.5 font-mono text-[10.5px] text-blue sm:inline dark:text-[#8fb0ff]">
        {tag}
      </span>
    </div>
  );
}

function NotesTable({ notion = false }: { notion?: boolean }) {
  return (
    <div className={`overflow-hidden border border-line-2 ${notion ? "rounded-[4px]" : "mt-2 rounded-md"}`}>
      <table className="w-full text-left text-[12.5px]">
        <tbody>
          {table.map((r, i) => (
            <tr key={r[0]} className={i > 0 ? "border-t border-line-2" : ""}>
              {r.map((c, j) => (
                <td
                  key={c}
                  className={`px-2.5 py-1.5 ${j > 0 ? "border-l border-line-2" : ""} ${
                    i === 0 ? "font-semibold" + (notion ? " bg-surface" : "") : "text-muted"
                  }`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ImageBox({ name }: { name: string }) {
  return (
    <div className="mt-4 flex h-24 items-center justify-center gap-2 rounded-lg border border-line bg-surface text-[12.5px] text-faint">
      <IconImage size={16} />
      {name}
    </div>
  );
}

function SmallCheck() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12.5l4.2 4.2L19 7" />
    </svg>
  );
}

function NotesGlyph() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
      <path d="M7 8h10M7 12h10M7 16h6" />
    </svg>
  );
}
