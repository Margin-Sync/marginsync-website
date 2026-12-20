import { IconCheck, IconMinus, IconX } from "./Icons";

/**
 * The workarounds people have already tried, scored on the five things a
 * real sync needs. Each cell has to agree with the prose on /alternatives:
 * if a verdict changes there, change it here.
 *
 *   yes     - does it
 *   partial - only by hand, or only part of it
 *   no      - cannot
 */
type V = "yes" | "partial" | "no";

const cols = [
  "Notices edits",
  "Runs on its own",
  "Native Notion blocks",
  "Carries images",
  "Keeps folders",
];

const rows: { name: string; note: string; v?: V[] }[] = [
  {
    name: "Copy and paste",
    note: "Works once, then drifts.",
    v: ["no", "no", "partial", "partial", "no"],
  },
  {
    name: "Zapier, Make, IFTTT",
    note: "No Apple Notes trigger exists. Apple ships no API to build one on.",
  },
  {
    name: "Apple Shortcuts",
    note: "Can fetch a note when run. Can't diff it or build blocks.",
    v: ["no", "partial", "no", "no", "partial"],
  },
  {
    name: "Export to a folder",
    note: "A snapshot of HTML or PDF files.",
    v: ["no", "no", "no", "partial", "no"],
  },
  {
    name: "Margin",
    note: "Built for exactly this.",
    v: ["yes", "yes", "yes", "yes", "yes"],
  },
];

export function Compare() {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[46rem] border-collapse text-left">
        <thead>
          <tr className="border-b border-line">
            <th className="px-6 py-4 text-[12.5px] font-medium text-faint">Approach</th>
            {cols.map((c) => (
              <th key={c} className="px-3 py-4 text-center text-[12.5px] font-medium text-faint">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const us = r.name === "Margin";
            return (
              <tr
                key={r.name}
                className={`border-t border-line first:border-t-0 ${us ? "bg-accent-soft" : ""}`}
              >
                <td className="px-6 py-4 align-top">
                  <p className={`text-[14.5px] font-semibold ${us ? "text-paper" : "text-paper"}`}>
                    {r.name}
                  </p>
                  <p className="mt-0.5 max-w-[17rem] text-[13px] leading-snug text-muted">{r.note}</p>
                </td>
                {r.v ? (
                  r.v.map((v, i) => (
                    <td key={cols[i]} className="px-3 py-4 text-center align-middle">
                      <Mark v={v} />
                    </td>
                  ))
                ) : (
                  <td colSpan={cols.length} className="px-3 py-4 text-center align-middle">
                    <span className="pill bg-tile-grey text-muted">Can&apos;t connect to Apple Notes</span>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Mark({ v }: { v: V }) {
  if (v === "yes")
    return (
      <span className="tile h-7 w-7 bg-tile-green text-accent" aria-label="Yes">
        <IconCheck size={15} />
      </span>
    );
  if (v === "partial")
    return (
      <span className="tile h-7 w-7 bg-tile-grey text-muted" aria-label="Only by hand, or partly">
        <IconMinus size={15} />
      </span>
    );
  return (
    <span className="tile h-7 w-7 text-faint" aria-label="No">
      <IconX size={14} />
    </span>
  );
}
