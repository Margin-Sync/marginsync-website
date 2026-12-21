/**
 * Cover art for the articles: flat colour, ink line work, a little paper
 * grain. Each piece hints at its article rather than illustrating it:
 *
 *   sync     - loose note sheets, one thread, a tidy grid of blocks
 *   api      - a closed door with a keyhole, a plug lying in front of it
 *   compare  - keys hanging from an open lock: the gold one is in it, the rest just hang
 *
 * Fixed colours (not theme tokens): it's art, and it should look the same in
 * light and dark mode. Drawn on a 1600x720 canvas and cropped to fit.
 */
export type ArtKind = "sync" | "api" | "compare";

const INK = "#1d1c1a";
const CREAM = "#f6f1e7";
const SUN = "#f2c14e";

const BG: Record<ArtKind, string> = {
  sync: "#cddcc6",
  api: "#e8c1ad",
  compare: "#c4d4ea",
};

export function ArticleArt({ kind, id, className = "" }: { kind: ArtKind; id: string; className?: string }) {
  const grain = `grain-${id}`;
  return (
    <svg
      viewBox="0 0 1600 720"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      aria-hidden
    >
      <defs>
        <filter id={grain} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.09 0" />
        </filter>
      </defs>
      <rect width="1600" height="720" fill={BG[kind]} />
      {kind === "sync" && <Sync />}
      {kind === "api" && <Api />}
      {kind === "compare" && <Compare />}
      <rect width="1600" height="720" filter={`url(#${grain})`} />
    </svg>
  );
}

/* ── Sync: loose sheets, one thread, an ordered grid ───────────────────── */
function Sheet({ x, y, r, header = false }: { x: number; y: number; r: number; header?: boolean }) {
  return (
    <g transform={`rotate(${r} ${x + 110} ${y + 140})`}>
      <rect x={x} y={y} width="220" height="280" rx="18" fill={CREAM} stroke={INK} strokeWidth="4" />
      {header && <path d={`M${x + 2} ${y + 54} V${y + 18} a16 16 0 0 1 16 -16 h184 a16 16 0 0 1 16 16 V${y + 54} Z`} fill={SUN} />}
      {header && <path d={`M${x} ${y + 54} H${x + 220}`} stroke={INK} strokeWidth="4" />}
      {[96, 136, 176, 216].map((dy, i) => (
        <path key={dy} d={`M${x + 32} ${y + dy} H${x + 32 + [150, 120, 140, 90][i]}`} stroke={INK} strokeWidth="5" strokeLinecap="round" />
      ))}
    </g>
  );
}

function Sync() {
  const cells: { c: number; r: number; fill: string }[] = [];
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++)
      cells.push({ c, r, fill: (r * 3 + c) % 4 === 0 ? INK : r === 1 && c === 2 ? SUN : CREAM });
  return (
    <g>
      <circle className="art-drift" cx="1330" cy="150" r="74" fill={SUN} stroke={INK} strokeWidth="4" />
      <g className="art-float">
        <Sheet x={190} y={250} r={-14} />
        <Sheet x={300} y={210} r={-3} />
        <Sheet x={410} y={240} r={9} header />
      </g>
      <path
        d="M650 420 C 760 300, 860 560, 980 420 S 1110 300, 1150 400"
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="650" cy="420" r="9" fill={INK} />
      {cells.map(({ c, r, fill }) => (
        <rect
          key={`${c}-${r}`}
          x={1180 + c * 92}
          y={330 + r * 92}
          width="76"
          height="76"
          rx="14"
          fill={fill}
          stroke={INK}
          strokeWidth="4"
        />
      ))}
      {[
        [860, 250],
        [1060, 560],
        [140, 140],
      ].map(([x, y]) => (
        <path key={`${x}`} d={`M${x - 14} ${y}h28M${x} ${y - 14}v28`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      ))}
    </g>
  );
}

/* ── API: a door with no handle, a plug with nowhere to go ─────────────── */
function Api() {
  return (
    <g>
      {/* moon */}
      <g className="art-drift">
        <circle cx="250" cy="150" r="64" fill={SUN} stroke={INK} strokeWidth="4" />
        <circle cx="282" cy="132" r="56" fill={BG.api} />
      </g>
      {/* floor */}
      <path d="M80 640 H1520" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      {/* door */}
      <path d="M640 640 V330 A180 180 0 0 1 1000 330 V640 Z" fill="#d79d84" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M690 640 V340 A130 130 0 0 1 950 340 V640" fill="none" stroke={INK} strokeWidth="3" opacity="0.5" />
      <circle cx="820" cy="470" r="20" fill={INK} />
      <path d="M810 480 L800 540 H840 L830 480 Z" fill={INK} />
      {/* plug and cord */}
      <g className="art-float">
        <rect x="380" y="520" width="130" height="86" rx="18" fill={CREAM} stroke={INK} strokeWidth="5" />
        <path d="M510 545 h40 M510 581 h40" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      </g>
      <path
        d="M380 563 C 300 563, 260 610, 300 636 C 340 660, 230 676, 170 640"
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M570 563 H620" stroke={INK} strokeWidth="4" strokeDasharray="4 12" strokeLinecap="round" />
      {/* stars */}
      {[
        [1180, 180],
        [1330, 300],
        [1440, 140],
        [470, 300],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 12} ${y}h24M${x} ${y - 12}v24`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      ))}
      {/* the question, floating by the door */}
      <g className="art-drift">
        <path
          d="M1110 340 h220 a30 30 0 0 1 30 30 v110 a30 30 0 0 1 -30 30 h-150 l-46 40 v-40 h-24 a30 30 0 0 1 -30 -30 v-110 a30 30 0 0 1 30 -30 z"
          fill={CREAM}
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path d="M1192 398 a28 28 0 1 1 40 25 c-10 5 -12 12 -12 22" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <circle cx="1220" cy="476" r="7" fill={INK} />
      </g>
    </g>
  );
}

/* ── Compare: a ring of keys that don't fit, one that opens the lock ─────── */

/** A key with its bow's hole at the origin, shaft pointing along +x. */
function Key({ fill, teeth = true }: { fill: string; teeth?: boolean }) {
  return (
    <g>
      <path d="M34 -10 H214 a6 6 0 0 1 6 6 V4 H34 Z" fill={fill} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      {teeth && (
        <path d="M168 4 V30 H184 V4 M194 4 V22 H208 V4" fill={fill} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      )}
      <circle cx="18" r="40" fill={fill} stroke={INK} strokeWidth="5" />
      <circle cx="0" r="12" fill={BG.compare} stroke={INK} strokeWidth="4" />
    </g>
  );
}

function Compare() {
  // Lock in the middle. The gold key is in the keyhole: we see its head, the
  // shaft is inside. A ring hangs from that head with the keys that didn't
  // fit dangling from it, the way keys hang from a front door.
  const head = { x: 800, y: 330 };            // centre of the gold key's head
  const hole = { x: 800, y: 340 };            // its hole: the ring passes through here
  const ring = { x: 800, y: 402, r: 62 };     // ring centre and radius (top touches `hole`)
  const angles = [64, 82, 100, 118];          // where the other keys hang on the ring
  return (
    <g>
      <circle className="art-drift" cx="1270" cy="160" r="54" fill={SUN} stroke={INK} strokeWidth="4" />

      {/* the lock, popped open */}
      <path d="M738 172 V112 a62 62 0 0 1 124 0 V134" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
      <rect x="676" y="170" width="248" height="196" rx="30" fill={CREAM} stroke={INK} strokeWidth="5" />
      <circle cx="800" cy="248" r="15" fill={INK} />

      {/* the gold key's neck and head, coming out of the keyhole */}
      <rect x="790" y="250" width="20" height="44" rx="4" fill={SUN} stroke={INK} strokeWidth="5" />
      <circle cx={head.x} cy={head.y} r="38" fill={SUN} stroke={INK} strokeWidth="5" />
      <circle cx={hole.x} cy={hole.y} r="11" fill={CREAM} stroke={INK} strokeWidth="4" />

      {/* the ring and the keys that didn't fit, swaying a little */}
      <g className="art-sway" style={{ transformOrigin: `${hole.x}px ${hole.y}px` }}>
        {angles.map((a, i) => {
          const rad = (a * Math.PI) / 180;
          const x = ring.x + ring.r * Math.cos(rad);
          const y = ring.y + ring.r * Math.sin(rad);
          return (
            <g key={a} transform={`translate(${x} ${y}) rotate(${a})`}>
              <Key fill={i === 2 ? "#a9bedb" : CREAM} />
            </g>
          );
        })}
        <circle cx={ring.x} cy={ring.y} r={ring.r} fill="none" stroke={INK} strokeWidth="8" />
      </g>

      {/* it clicked */}
      <g stroke={INK} strokeWidth="5" strokeLinecap="round">
        <path d="M884 92 l26 -22" />
        <path d="M896 132 h36" />
        <path d="M858 66 l10 -32" />
      </g>
      {[
        [400, 190],
        [1180, 560],
        [330, 560],
        [1420, 330],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 12} ${y}h24M${x} ${y - 12}v24`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      ))}
    </g>
  );
}
