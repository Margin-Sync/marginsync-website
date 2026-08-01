import { permissions } from "@/lib/privacy";

/**
 * Beta testers consistently stalled at the macOS Automation prompt - Apple's
 * wording ("access to documents and data", "perform actions") reads like a
 * demand for the keys to the house. Showing the dialog here, before they meet
 * it, turns the scariest moment of the install into an expected one.
 */
export function PermissionExplainer() {
  return (
    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,26rem)_1fr]">
      <MacDialog />

      <div>
        <p className="text-[15px] font-medium text-paper">
          {permissions.asked.name}, the only thing Margin asks for
        </p>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
          {permissions.asked.why}
        </p>

        <p className="mt-6 text-[15px] font-medium text-paper">
          Why the wording is so alarming
        </p>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
          {permissions.asked.scary}
        </p>

        <div className="mt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            Never requested
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {permissions.notAsked.map((p) => (
              <span
                key={p}
                className="rounded-full border border-line px-3.5 py-1.5 text-[13px] text-muted"
              >
                <span className="mr-1.5 text-accent">✕</span>
                {p}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-8 text-[14px] leading-relaxed text-faint">
          You can withdraw it at any time in System Settings, under Privacy
          &amp; Security, then Automation. Margin stops being able to read
          anything the moment you do.
        </p>
      </div>
    </div>
  );
}

/** A facsimile of the real macOS prompt, not a screenshot - stays crisp anywhere. */
function MacDialog() {
  return (
    <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div className="mx-auto max-w-[19rem] rounded-2xl border border-line-2 bg-card p-6 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.7)]">
        <div className="flex justify-center">
          <GearHandIcon />
        </div>
        <p className="mt-4 text-center text-[13.5px] font-semibold leading-snug text-paper">
          &ldquo;Margin&rdquo; wants access to control &ldquo;Notes&rdquo;.
          Allowing control will provide access to documents and data in
          &ldquo;Notes&rdquo;, and to perform actions within that app.
        </p>
        <p className="mt-3 text-center text-[12.5px] leading-snug text-muted">
          {permissions.asked.prompt}
        </p>
        <div className="mt-5 flex gap-2.5">
          <span className="flex-1 rounded-md border border-line-2 py-1.5 text-center text-[12.5px] text-muted">
            Don&apos;t Allow
          </span>
          <span className="flex-1 rounded-md bg-accent-soft py-1.5 text-center text-[12.5px] font-medium text-accent">
            Allow
          </span>
        </div>
      </div>
      <p className="mt-5 text-center font-mono text-[11px] text-faint">
        You will see this once, on first run
      </p>
    </div>
  );
}

function GearHandIcon() {
  return (
    <span className="relative grid h-12 w-12 place-items-center rounded-xl bg-surface-2">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="text-muted"
      >
        <circle cx="12" cy="12" r="3.2" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.14.31.4.55.71.66" />
      </svg>
    </span>
  );
}
