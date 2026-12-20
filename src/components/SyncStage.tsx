import { Logo } from "./Logo";

/**
 * The hero's moving picture: notes leave Apple Notes, pass through Margin and
 * come out the other side as Notion pages. Pure CSS (see .stage-chip in
 * globals.css), so it costs no JavaScript and stops for reduced motion.
 *
 * The titles are the same sample notes the app's demo uses, so the hero and
 * the screenshots below it tell one story.
 */
const chips = ["Q3 planning", "Launch checklist", "Interview notes"];

export function SyncStage() {
  return (
    <div className="relative mx-auto w-full max-w-4xl select-none" aria-hidden>
      <div className="relative h-28 sm:h-36">
        {/* the track */}
        <div className="absolute left-[11%] right-[11%] top-1/2 h-px -translate-y-1/2 bg-[linear-gradient(90deg,transparent,var(--color-line-2)_12%,var(--color-line-2)_88%,transparent)]" />
        <div className="stage-beam absolute left-[11%] right-[11%] top-1/2 h-px -translate-y-1/2" />

        {/* notes in transit */}
        {chips.map((c, i) => (
          <span
            key={c}
            className="stage-chip absolute top-1/2 z-10"
            style={{ ["--d" as string]: `${i * (7 / 3)}s` } as React.CSSProperties}
          >
            <span className="stage-face stage-face-note">
              <span className="h-2 w-2 rounded-full bg-[#e8a317]" />
              <span className="hidden sm:inline">{c}</span>
            </span>
            <span className="stage-face stage-face-page">
              <span className="grid h-3.5 w-3.5 place-items-center rounded-[3px] bg-paper text-[8px] font-bold text-bg">
                N
              </span>
              <span className="hidden sm:inline">{c}</span>
            </span>
          </span>
        ))}

        {/* Apple Notes */}
        <Endpoint side="left" label="Apple Notes">
          <span className="flex h-full w-full flex-col overflow-hidden rounded-[22%] bg-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)]">
            <span className="h-[26%] bg-[linear-gradient(#ffd75e,#f6c343)]" />
            <span className="flex flex-1 flex-col justify-center gap-[9%] px-[16%]">
              <span className="h-[3px] rounded bg-[#d9d9de]" />
              <span className="h-[3px] rounded bg-[#d9d9de]" />
              <span className="h-[3px] w-2/3 rounded bg-[#d9d9de]" />
            </span>
          </span>
        </Endpoint>

        {/* Margin */}
        <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
          <div className="stage-core grid h-20 w-20 place-items-center rounded-[26px] border border-line-2 bg-card shadow-[0_18px_50px_-18px_rgba(0,0,0,0.45)] sm:h-24 sm:w-24">
            <Logo size={44} pulse />
          </div>
        </div>

        {/* Notion */}
        <Endpoint side="right" label="Notion">
          <span className="grid h-full w-full place-items-center rounded-[22%] border border-[#e6e6e6] bg-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)]">
            <span className="grid h-[58%] w-[58%] place-items-center rounded-[14%] border-[2.5px] border-[#111] text-[22px] font-black leading-none text-[#111] sm:text-[28px]">
              N
            </span>
          </span>
        </Endpoint>
      </div>
    </div>
  );
}

function Endpoint({
  side,
  label,
  children,
}: {
  side: "left" | "right";
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`absolute top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-2 ${
        side === "left" ? "left-0" : "right-0"
      }`}
    >
      <div className="h-16 w-16 sm:h-20 sm:w-20">{children}</div>
      <span className="absolute -bottom-7 whitespace-nowrap text-[12.5px] font-medium text-muted">
        {label}
      </span>
    </div>
  );
}
