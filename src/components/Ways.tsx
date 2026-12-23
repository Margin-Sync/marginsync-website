import Link from "next/link";
import { IconArrowRight, IconCheck } from "./Icons";
import { reveal } from "@/lib/reveal";

/**
 * "You've probably tried the other ways", told with pictures.
 *
 * Each card is one workaround people really try, a small drawing of why it
 * breaks, and the one-line reason. The reasons must agree with /alternatives.
 * Drawings use theme tokens (fill-card, stroke-line-2...) so they sit right
 * in light and dark without a second set.
 */
const ways = [
  {
    name: "Copy and paste",
    verdict: "Goes stale",
    why: "Fine once. After that, every edit has to be pasted again by hand.",
    art: <CopyPasteArt />,
  },
  {
    name: "Zapier, Make, IFTTT",
    verdict: "Nothing to connect to",
    why: "None of them list Apple Notes as a trigger, because Apple doesn't provide one.",
    art: <NoPlugArt />,
  },
  {
    name: "Apple Shortcuts",
    verdict: "Only when you tap",
    why: "Can grab a note when you run it, but can't watch for changes or create Notion blocks.",
    art: <TapArt />,
  },
  {
    name: "Export to files",
    verdict: "A pile of files",
    why: "One note at a time as Markdown (macOS Tahoe) or PDF, with no folders and no updates.",
    art: <FilesArt />,
  },
];

export function Ways() {
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ways.map((w, i) => (
          <div key={w.name} {...reveal(i)} className="card lift flex flex-col overflow-hidden">
            <div className="grid h-40 place-items-center border-b border-line bg-surface">
              {w.art}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <span className="pill w-fit bg-[rgba(196,49,75,0.09)] text-danger">{w.verdict}</span>
              <p className="mt-3 text-[15.5px] font-semibold text-paper">{w.name}</p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{w.why}</p>
            </div>
          </div>
        ))}
      </div>

      {/* The answer */}
      <div {...reveal()} className="card mt-4 grid items-center gap-8 overflow-hidden p-7 sm:p-9 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="display-sm text-[1.7rem] text-paper sm:text-[2rem]">
            Margin reads notes straight from the Notes app on your Mac.
          </p>
          <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted">
            It checks for changes on a schedule and updates only the Notion pages
            that changed. No API or automation account needed.
          </p>
          <Link
            href="/alternatives"
            className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-paper underline decoration-line-2 underline-offset-4 hover:decoration-paper"
          >
            Compare every method <IconArrowRight size={14} />
          </Link>
        </div>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {[
            "Notices every edit",
            "Runs on its own",
            "Real Notion blocks",
            "Brings your images",
            "Keeps your folders",
            "Never writes to Notes",
          ].map((t) => (
            <li
              key={t}
              className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-[14px] font-medium text-paper"
            >
              <span className="tile h-6 w-6 rounded-lg bg-tile-green text-accent">
                <IconCheck size={14} />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ── Drawings ─────────────────────────────────────────────────────────── */

const svgProps = {
  width: 220,
  height: 128,
  viewBox: "0 0 220 128",
  fill: "none",
  "aria-hidden": true,
} as const;

function Page({ x, y, w = 70, h = 88, children }: { x: number; y: number; w?: number; h?: number; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" className="fill-card stroke-line-2" strokeWidth="1.2" />
      {children}
    </g>
  );
}

function Line({ x, y, w, cls = "fill-surface-2" }: { x: number; y: number; w: number; cls?: string }) {
  return <rect x={x} y={y} width={w} height="5" rx="2.5" className={cls} />;
}

function CopyPasteArt() {
  return (
    <svg {...svgProps}>
      <Page x={22} y={20}>
        <path d="M22.6 30a9.4 9.4 0 0 1 9.4-9.4h50a9.4 9.4 0 0 1 9.4 9.4v6.6H22.6z" className="fill-[#f6c343]" />
        <Line x={32} y={48} w={48} />
        <g className="wa wa-type">
          <Line x={32} y={60} w={40} cls="fill-green" />
        </g>
        <Line x={32} y={72} w={44} />
        <Line x={32} y={84} w={30} />
      </Page>
      <Page x={128} y={20}>
        <text x="138" y="38" className="fill-paper" fontSize="12" fontWeight="800">N</text>
        <Line x={138} y={48} w={48} />
        <g className="wa wa-stale-line">
          <Line x={138} y={60} w={40} cls="fill-[rgba(196,49,75,0.35)]" />
        </g>
        <Line x={138} y={72} w={44} />
        <Line x={138} y={84} w={30} />
      </Page>
      {/* stale marker: pops in after the edit, because nothing carries it over */}
      <g className="wa wa-pop">
        <circle cx="194" cy="62" r="9" className="fill-danger" />
        <path d="M190.5 58.5l7 7M197.5 58.5l-7 7" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* clipboard between, waiting to be used again */}
      <g className="wa wa-bob">
        <rect x="99" y="50" width="22" height="28" rx="5" className="fill-card stroke-line-2" strokeWidth="1.2" />
        <rect x="104" y="46" width="12" height="7" rx="2.5" className="fill-surface-2" />
        <path d="M104 64h12M104 70h8" className="stroke-faint" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function NoPlugArt() {
  return (
    <svg {...svgProps}>
      {/* automation node */}
      <rect x="14" y="36" width="56" height="56" rx="14" className="fill-card stroke-line-2" strokeWidth="1.2" />
      <path d="M45 48l-10 18h9.5l-3 13 11-19h-9.5l2-12z" className="fill-[#ff6a00]" />

      {/* cable and plug, reaching for a socket that isn't there */}
      <path d="M70 64h24" className="stroke-faint" strokeWidth="2.2" strokeLinecap="round" />
      <g className="wa wa-plug">
        <rect x="94" y="56" width="14" height="16" rx="3.5" className="fill-surface-2 stroke-line-2" strokeWidth="1.2" />
        <path d="M108 60.5h6M108 67.5h6" className="stroke-faint" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g className="wa wa-reject">
        <circle cx="131" cy="64" r="9" className="fill-danger" />
        <path d="M127.5 60.5l7 7M134.5 60.5l-7 7" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Apple Notes, the same tile size and shape as the automation node */}
      <rect x="150" y="36" width="56" height="56" rx="14" className="fill-card stroke-line-2" strokeWidth="1.2" />
      <path d="M150.6 50a13.4 13.4 0 0 1 13.4-13.4h28a13.4 13.4 0 0 1 13.4 13.4z" className="fill-[#f6c343]" />
      <Line x={160} y={59} w={36} />
      <Line x={160} y={69} w={28} />
      <Line x={160} y={79} w={32} />
      <text x="178" y="110" textAnchor="middle" className="fill-faint" fontSize="9.5" fontWeight="500">
        no Notes API
      </text>
    </svg>
  );
}

function TapArt() {
  return (
    <svg {...svgProps}>
      {/* ripple */}
      <circle cx="100" cy="54" r="38" className="stroke-line-2" strokeWidth="1.2" strokeDasharray="3 5" />
      <circle cx="100" cy="54" r="27" className="wa wa-ripple stroke-[#5b5bd6]" strokeWidth="2" />
      <g className="wa wa-press">
        <circle cx="100" cy="54" r="27" className="fill-card stroke-line-2" strokeWidth="1.2" />
        {/* play */}
        <path d="M94 43v22l18-11-18-11z" className="fill-[#5b5bd6]" />
      </g>
      {/* pointer hand */}
      <g className="wa wa-hand">
      <g transform="translate(110 58) scale(0.85)">
        <path
          d="M8 2c1.7 0 3 1.3 3 3v12l3-1.2c1.6-.6 3.3.4 3.6 2l.3 1.2 4.6-1.4c1.9-.6 3.8.8 3.8 2.8V30c0 6.6-5.4 12-12 12h-2c-4.3 0-8.1-2.6-9.7-6.6L.4 27.6c-.7-1.6.2-3.5 1.9-4l3.7-1V5c0-1.7 1.3-3 3-3z"
          className="fill-card stroke-paper"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>
      </g>
      <text x="110" y="120" textAnchor="middle" className="fill-faint" fontSize="9.5" fontWeight="500">runs only when you tap</text>
    </svg>
  );
}

function FilesArt() {
  const files = [
    { x: 26, y: 30, r: -14, t: ".html" },
    { x: 74, y: 22, r: 6, t: ".pdf" },
    { x: 122, y: 34, r: -4, t: ".html" },
    { x: 162, y: 24, r: 14, t: ".png" },
  ];
  return (
    <svg {...svgProps}>
      {files.map((f, i) => (
        <g key={i} className="wa wa-drop" style={{ animationDelay: `${i * 0.22}s` }}>
        <g transform={`rotate(${f.r} ${f.x + 18} ${f.y + 24})`}>
          <path
            d={`M${f.x} ${f.y + 6}a6 6 0 0 1 6-6h18l12 12v30a6 6 0 0 1-6 6H${f.x + 6}a6 6 0 0 1-6-6z`}
            className="fill-card stroke-line-2"
            strokeWidth="1.2"
          />
          <path d={`M${f.x + 24} ${f.y}v12h12`} className="stroke-line-2" strokeWidth="1.2" />
          <text x={f.x + 18} y={f.y + 36} textAnchor="middle" className="fill-faint" fontSize="8.5" fontWeight="600">
            {f.t}
          </text>
        </g>
        </g>
      ))}
      {/* flattened folder */}
      <path d="M58 96h104a6 6 0 0 1 6 6v6a4 4 0 0 1-4 4H56a4 4 0 0 1-4-4v-6a6 6 0 0 1 6-6z" className="fill-surface-2 stroke-line-2" strokeWidth="1.2" />
      <path d="M70 104h80" className="stroke-faint" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="2 4" />
    </svg>
  );
}
