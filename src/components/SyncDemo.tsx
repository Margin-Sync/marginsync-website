"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Logo } from "./Logo";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** True when the visitor has asked for less motion - then the demo sits still. */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

/**
 * The hero demo: an Apple Note on the left, the same note assembling itself in
 * Notion on the right, with the menu-bar popover narrating the phases in
 * between. Built in DOM/CSS rather than video so it stays crisp and cheap.
 *
 * The phase names and counts mirror the real sync console (scan to folders to
 * notes to attachments) so the demo doesn't promise a flow the app doesn't run.
 */

const PHASES = [
  { label: "Watching Apple Notes", detail: "Next sync in 2:00", progress: 0, blocks: 0 },
  { label: "Scanning notes", detail: "412 notes found", progress: 18, blocks: 0 },
  { label: "Mirroring folders", detail: "9 folders", progress: 34, blocks: 1 },
  { label: "Syncing notes", detail: "2 of 4 changed", progress: 58, blocks: 3 },
  { label: "Uploading attachment", detail: "roadmap.png, 412 KB", progress: 82, blocks: 4 },
  { label: "Synced", detail: "Just now, 4 updated", progress: 100, blocks: 5 },
] as const;

const NOTE_BLOCKS = [
  { kind: "h", text: "Q3 planning" },
  { kind: "p", text: "Three bets for the quarter. Ship the sync engine first, everything else depends on it." },
  { kind: "todo", text: "Lock the attachment pipeline", done: true },
  { kind: "todo", text: "Beta invites, wave two", done: false },
  { kind: "img", text: "roadmap.png" },
] as const;

export function SyncDemo({ forceMotion = false }: { forceMotion?: boolean }) {
  const [step, setStep] = useState(0);
  const reduced = usePrefersReducedMotion();
  const shouldReduce = reduced && !forceMotion;

  useEffect(() => {
    if (shouldReduce) return;
    const id = setInterval(() => {
      setStep((s) => (s + 1) % (PHASES.length + 1)); // +1 = a beat on "Synced"
    }, 1700);
    return () => clearInterval(id);
  }, [shouldReduce]);

  // With reduced motion we show the finished state rather than animating to it.
  const phase = shouldReduce
    ? PHASES[PHASES.length - 1]
    : PHASES[Math.min(step, PHASES.length - 1)];
  const visibleBlocks = forceMotion ? NOTE_BLOCKS.length : phase.blocks;

  return (
    <div className={`relative mx-auto w-full max-w-5xl ${forceMotion ? "sync-demo-motion" : ""}`}>
      {/* Window frame */}
      <div className="overflow-hidden rounded-lg border border-line-2 bg-card shadow-[0_28px_90px_-34px_rgba(0,0,0,0.72)]">
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3">
          <span className="h-[11px] w-[11px] rounded-full bg-[#ff5f57]" />
          <span className="h-[11px] w-[11px] rounded-full bg-[#febc2e]" />
          <span className="h-[11px] w-[11px] rounded-full bg-[#28c840]" />
          <p className="ml-3 font-mono text-[11px] text-faint">Margin</p>
        </div>

        {/* Split */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr]">
          <SourcePane />

          {/* The bridge */}
          <div className="relative flex items-center justify-center border-line px-4 py-6 md:border-x md:px-6">
            <Bridge active={forceMotion || (!shouldReduce && step > 0 && step < PHASES.length)} />
          </div>

          <TargetPane visible={visibleBlocks} forceMotion={forceMotion} />
        </div>

        {/* Status bar: the menu-bar popover, flattened into the frame */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line bg-surface px-4 py-3">
          {forceMotion ? (
            <ForcedStatusTicker />
          ) : (
            <>
              <span className="flex items-center gap-2">
                <span
                  className={`status-dot ${
                    phase.progress === 100 || phase.progress === 0 ? "" : "sync-demo-status-active"
                  }`}
                  style={{
                    background: phase.progress === 100 ? "var(--color-green)" : "var(--color-green-hi)",
                  }}
                />
                <span className="text-[12.5px] font-medium text-paper">{phase.label}</span>
              </span>
              <span className="font-mono text-[11px] text-faint">{phase.detail}</span>
            </>
          )}

          <span className="ml-auto hidden h-1 w-32 overflow-hidden rounded-full bg-surface-2 sm:block">
            <span
              className={`block h-full rounded-full bg-green transition-[width] duration-700 ease-out ${
                forceMotion ? "sync-demo-progress-cycle" : ""
              }`}
              data-sync-demo-progress
              style={{ width: `${phase.progress}%` }}
            />
          </span>
        </div>
      </div>
    </div>
  );
}

function ForcedStatusTicker() {
  return (
    <span className="relative min-h-[1rem] min-w-[19rem]">
      {PHASES.map((phase, index) => (
        <span
          key={phase.label}
          className={`sync-demo-phase sync-demo-phase-${index} absolute inset-y-0 left-0 flex items-center gap-4`}
        >
          <span className="flex items-center gap-2">
            <span className="status-dot sync-demo-status-active bg-green-hi" />
            <span className="text-[12.5px] font-medium text-paper">{phase.label}</span>
          </span>
          <span className="font-mono text-[11px] text-faint">{phase.detail}</span>
        </span>
      ))}
    </span>
  );
}

/* ── Left: Apple Notes ────────────────────────────────────────────────────── */
function SourcePane() {
  return (
    <div className="p-5 sm:p-6">
      <PaneHeader
        icon={<NotesIcon />}
        title="Apple Notes"
        meta="Work / Planning"
      />
      <div className="mt-5 space-y-3">
        <p className="font-serif text-[17px] font-medium text-paper">Q3 planning</p>
        <p className="text-[13px] leading-relaxed text-muted">
          Three bets for the quarter. Ship the sync engine first, everything
          else depends on it.
        </p>
        <div className="space-y-2 pt-1">
          <SourceTodo done>Lock the attachment pipeline</SourceTodo>
          <SourceTodo>Beta invites, wave two</SourceTodo>
        </div>
        <div className="flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-2">
          <ImageIcon />
          <span className="font-mono text-[11px] text-faint">roadmap.png</span>
        </div>
      </div>
    </div>
  );
}

function SourceTodo({ children, done }: { children: React.ReactNode; done?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`grid h-[15px] w-[15px] shrink-0 place-items-center rounded-full border ${
          done ? "border-green bg-green" : "border-line-2"
        }`}
      >
        {done && (
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#14131a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        )}
      </span>
      <span className={`text-[13px] ${done ? "text-faint line-through" : "text-muted"}`}>
        {children}
      </span>
    </div>
  );
}

/* ── Right: Notion ────────────────────────────────────────────────────────── */
function TargetPane({ visible, forceMotion = false }: { visible: number; forceMotion?: boolean }) {
  return (
    <div className="border-t border-line p-5 sm:p-6 md:border-t-0">
      <PaneHeader icon={<NotionIcon />} title="Notion" meta="Apple Notes / Work" />
      <div className="mt-5 space-y-3">
        {NOTE_BLOCKS.map((b, i) => (
          <div
            key={b.text}
            className={`transition-all duration-500 ease-out ${
              forceMotion ? `sync-demo-forced-block sync-demo-block-${i}` : ""
            }`}
            data-sync-demo-block
            style={
              forceMotion
                ? undefined
                : {
                    opacity: i < visible ? 1 : 0,
                    transform: i < visible ? "none" : "translateY(8px)",
                  }
            }
          >
            <NotionBlock block={b} />
          </div>
        ))}
        {visible === 0 && (
          <p className="font-mono text-[11px] text-faint">Waiting for first sync…</p>
        )}
      </div>
    </div>
  );
}

function NotionBlock({ block }: { block: (typeof NOTE_BLOCKS)[number] }) {
  if (block.kind === "h")
    return <p className="font-serif text-[17px] font-medium text-paper">{block.text}</p>;
  if (block.kind === "p")
    return <p className="text-[13px] leading-relaxed text-muted">{block.text}</p>;
  if (block.kind === "img")
    return (
      <div className="flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-2">
        <ImageIcon />
        <span className="font-mono text-[11px] text-faint">{block.text}</span>
        <span className="ml-auto font-mono text-[10px] text-green">uploaded</span>
      </div>
    );
  return <SourceTodo done={"done" in block ? block.done : false}>{block.text}</SourceTodo>;
}

/* ── Shared bits ──────────────────────────────────────────────────────────── */
function PaneHeader({
  icon,
  title,
  meta,
}: {
  icon: React.ReactNode;
  title: string;
  meta: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      {icon}
      <span className="text-[12.5px] font-medium text-paper">{title}</span>
      <span className="truncate font-mono text-[10.5px] text-faint">{meta}</span>
    </div>
  );
}

function Bridge({ active }: { active: boolean }) {
  return (
    <div className="flex items-center gap-3 md:flex-col">
      <span className="h-px w-8 bg-line-2 md:h-8 md:w-px" />
      <span
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-2 bg-bg"
        style={{
          boxShadow: active ? "0 0 0 4px var(--color-accent-soft)" : "none",
          transition: "box-shadow 400ms ease-out",
        }}
      >
        <Logo size={19} pulse={active} />
      </span>
      <span className="h-px w-8 bg-line-2 md:h-8 md:w-px" />
    </div>
  );
}

function NotesIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="text-faint">
      <rect x="4" y="3" width="16" height="18" rx="2.5" />
      <path d="M4 8h16" strokeWidth="2.4" />
      <path d="M8 13h8M8 16.5h5" strokeLinecap="round" />
    </svg>
  );
}

function NotionIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="text-faint">
      <rect x="3.5" y="3" width="17" height="18" rx="2.5" />
      <path d="M8.5 16.5v-9l7 9v-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ImageIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-faint">
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <circle cx="8.5" cy="9.5" r="1.6" />
      <path d="m3.5 17 5-5 4.5 4.5 3-2.5 4.5 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
