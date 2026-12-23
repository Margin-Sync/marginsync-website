/**
 * Cover art for the articles: flat colour, ink line work, a little paper
 * grain. Each piece hints at its article rather than illustrating it:
 *
 *   sync     - loose note sheets, one thread, a tidy grid of blocks
 *   api      - a closed door with a keyhole, a plug lying in front of it
 *   compare  - a shape-sorter: the star fits its hole, the other shapes don't
 *   export   - a note sent off once in an envelope, toward a mailbox
 *
 * Fixed colours (not theme tokens): it's art, and it should look the same in
 * light and dark mode. Drawn on a 1600x720 canvas and cropped to fit.
 */
export type ArtKind = "sync" | "api" | "compare" | "export";

const INK = "#1d1c1a";
const CREAM = "#f6f1e7";
const SUN = "#f2c14e";

const BG: Record<ArtKind, string> = {
  sync: "#cddcc6",
  api: "#e8c1ad",
  compare: "#c4d4ea",
  export: "#d6cde6",
};

export function ArticleArt({
  kind,
  id,
  className = "",
  width,
  height,
}: {
  kind: ArtKind;
  id: string;
  className?: string;
  /** Set for image renderers that need a fixed size (link-preview cards). */
  width?: number;
  height?: number;
}) {
  const grain = `grain-${id}`;
  return (
    <svg
      viewBox="0 0 1600 720"
      width={width}
      height={height}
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
      {kind === "export" && <Export />}
      <rect width="1600" height="720" filter={`url(#${grain})`} />
    </svg>
  );
}

/* ── Sync: loose sheets, one thread, an ordered grid ───────────────────── */
function Sheet({ x, y, r, header = false }: { x: number; y: number; r: number; header?: boolean }) {
  return (
    <g transform={`rotate(${r} ${x + 110} ${y + 140})`}>
      <rect x={x} y={y} width="220" height="280" rx="18" fill={CREAM} stroke={INK} strokeWidth="4" />
      {header ? (
        <path d={`M${x + 2} ${y + 54} V${y + 18} a16 16 0 0 1 16 -16 h184 a16 16 0 0 1 16 16 V${y + 54} Z`} fill={SUN} />
      ) : null}
      {header ? <path d={`M${x} ${y + 54} H${x + 220}`} stroke={INK} strokeWidth="4" /> : null}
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
      <circle className="art-drift" cx="1280" cy="160" r="70" fill={SUN} stroke={INK} strokeWidth="4" />
      <g className="art-float">
        <Sheet x={240} y={250} r={-14} />
        <Sheet x={350} y={210} r={-3} />
        <Sheet x={460} y={240} r={9} header />
      </g>
      <path
        d="M690 420 C 790 300, 870 560, 970 420 S 1070 300, 1090 400"
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="690" cy="420" r="9" fill={INK} />
      {cells.map(({ c, r, fill }) => (
        <rect
          key={`${c}-${r}`}
          x={1110 + c * 92}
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
        [880, 250],
        [1040, 580],
        [190, 150],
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

/* ── Compare: a shape-sorter. Only the star fits. ─────────────────────── */

/** A five-point star as a path, centred on (cx, cy). */
function star(cx: number, cy: number, outer: number, inner: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = ((i * 36 - 90) * Math.PI) / 180;
    const r = i % 2 === 0 ? outer : inner;
    pts.push(`${(cx + r * Math.cos(rad)).toFixed(1)} ${(cy + r * Math.sin(rad)).toFixed(1)}`);
  }
  return `M${pts.join(" L")} Z`;
}

function Compare() {
  const SHADE = "#9db3d4"; // the hole, a darker blue
  const FLOOR = 590;
  return (
    <g>
      <circle className="art-drift" cx="1290" cy="150" r="54" fill={SUN} stroke={INK} strokeWidth="4" />

      {/* floor */}
      <path d={`M120 ${FLOOR} H1480`} stroke={INK} strokeWidth="4" strokeLinecap="round" />

      {/* the board, with one star-shaped hole */}
      <rect x="610" y="250" width="380" height={FLOOR - 250} rx="26" fill={CREAM} stroke={INK} strokeWidth="5" />
      <path d={star(800, 400, 92, 40)} fill={SHADE} stroke={INK} strokeWidth="5" strokeLinejoin="round" />

      {/* the one that fits, settling into the hole */}
      <g className="art-settle">
        <path d={star(800, 400, 84, 36)} fill={SUN} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      </g>
      <g stroke={INK} strokeWidth="5" strokeLinecap="round">
        <path d="M800 262 v-34" />
        <path d="M740 276 l-20 -26" />
        <path d="M860 276 l20 -26" />
      </g>

      {/* the ones that don't, left on the floor */}
      <rect
        x="330"
        y={FLOOR - 110}
        width="110"
        height="110"
        rx="16"
        fill={CREAM}
        stroke={INK}
        strokeWidth="5"
        transform={`rotate(-8 385 ${FLOOR - 55})`}
      />
      <circle cx="510" cy={FLOOR - 52} r="52" fill={SHADE} stroke={INK} strokeWidth="5" />
      <path
        d={`M1110 ${FLOOR} L1180 ${FLOOR - 120} L1250 ${FLOOR} Z`}
        fill={CREAM}
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />

      {[
        [300, 200],
        [1120, 300],
        [470, 330],
        [1420, 420],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 12} ${y}h24M${x} ${y - 12}v24`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      ))}
    </g>
  );
}

/* ── Export: one note, sealed and sent once ────────────────────────────── */
function Export() {
  const SHADE = "#b6a9d0"; // a darker lilac
  const FLOOR = 600;
  return (
    <g>
      <circle className="art-drift" cx="1250" cy="150" r="50" fill={SUN} stroke={INK} strokeWidth="4" />
      <path d={`M140 ${FLOOR} H1460`} stroke={INK} strokeWidth="4" strokeLinecap="round" />

      {/* the note it came from */}
      <Sheet x={270} y={250} r={-6} header />

      {/* the trail: it went one way, once */}
      <path
        d="M520 400 C 600 330, 680 330, 760 360"
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="2 18"
      />

      {/* the envelope, in flight */}
      <g className="art-float">
        <g transform="rotate(-7 890 340)">
          <rect x="780" y="270" width="220" height="140" rx="14" fill={CREAM} stroke={INK} strokeWidth="5" />
          <path d="M786 278 L890 352 L994 278" fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
          <rect x="948" y="290" width="34" height="40" rx="4" fill={SUN} stroke={INK} strokeWidth="4" />
        </g>
      </g>

      {/* the mailbox it's headed for */}
      <rect x="1178" y="470" width="34" height={FLOOR - 470} fill={SHADE} stroke={INK} strokeWidth="5" />
      <path d="M1080 470 V410 a115 80 0 0 1 230 0 V470 Z" fill={SHADE} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M1110 470 V420 a85 58 0 0 1 170 0 V470" fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M1330 470 V360" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M1330 362 h52 v34 h-52 Z" fill={SUN} stroke={INK} strokeWidth="4" strokeLinejoin="round" />

      {[
        [250, 150],
        [640, 230],
        [1040, 200],
        [1430, 300],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 12} ${y}h24M${x} ${y - 12}v24`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      ))}
    </g>
  );
}
